/**
 * Browser port of the docrag retrieval pipeline (docrag/ Python package).
 * Kept dependency-free so the demo runs fully client-side on the static site.
 */
export interface RagDocument {
  doc_id: string;
  title: string;
  text: string;
}

export interface Chunk {
  chunk_id: string;
  doc_id: string;
  title: string;
  heading_path: string;
  text: string;
  ordinal: number;
}

export interface SearchHit {
  chunk: Chunk;
  score: number;
  rerankScore?: number;
  bm25?: number;
  vector?: number;
}

export interface AnswerResult {
  answer: string;
  mode: 'extractive' | 'no-answer';
  hits: SearchHit[];
}

export type RetrievalMode = 'bm25' | 'vector' | 'hybrid';

const CJK = '\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff';
const WORD_RE = new RegExp(`([${CJK}]+)|([a-z0-9]+(?:[._-][a-z0-9]+)*)`, 'g');
const STOP_ZH = new Set([
  '的', '了', '是', '在', '和', '与', '及', '对', '为', '中', '可', '以',
  '或', '等', '将', '按', '其', '之', '有', '并', '被', '由', '于', '从',
  '到', '把', '也', '都', '就', '而', '这', '那', '个', '们',
]);
const STOP_EN = new Set([
  'a', 'an', 'the', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'is',
  'are', 'be', 'by', 'with', 'as', 'at', 'from', 'that', 'this', 'it',
]);

export function normalizeText(text: string): string {
  return (text || '').normalize('NFKC').toLowerCase().replace(/[ \t\r\f\v]+/g, ' ');
}

export function tokenize(text: string): string[] {
  const norm = normalizeText(text);
  const tokens: string[] = [];
  WORD_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = WORD_RE.exec(norm)) !== null) {
    const cjk = match[1];
    const ascii = match[2];
    if (cjk) {
      if (cjk.length === 1) {
        if (!STOP_ZH.has(cjk)) tokens.push(cjk);
        continue;
      }
      for (let i = 0; i < cjk.length - 1; i++) {
        const bigram = cjk.slice(i, i + 2);
        if (!STOP_ZH.has(bigram)) tokens.push(bigram);
      }
    } else if (ascii && !STOP_EN.has(ascii)) {
      tokens.push(ascii);
    }
  }
  return tokens;
}

export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[。！？!?；;])|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function bigrams(tokens: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < tokens.length - 1; i++) out.push(`${tokens[i]}|${tokens[i + 1]}`);
  return out;
}

// ---------------------------------------------------------------- chunking
interface Section {
  headingPath: string[];
  bodyLines: string[];
}

const HEADING_RE = /^(#{1,6})\s+(.+?)\s*#*\s*$/;

function parseSections(text: string): Section[] {
  const sections: Section[] = [];
  const stack: Array<[number, string]> = [];
  let current: Section = { headingPath: [], bodyLines: [] };
  for (const line of text.split(/\r?\n/)) {
    const match = HEADING_RE.exec(line);
    if (!match) {
      current.bodyLines.push(line);
      continue;
    }
    const level = match[1].length;
    const heading = match[2].trim();
    while (stack.length && stack[stack.length - 1][0] >= level) stack.pop();
    stack.push([level, heading]);
    if (current.bodyLines.some((l) => l.trim())) sections.push(current);
    current = { headingPath: stack.map(([, h]) => h), bodyLines: [] };
  }
  if (current.bodyLines.some((l) => l.trim())) sections.push(current);
  return sections;
}

function hardSplit(text: string, maxChars: number, overlap: number): string[] {
  const step = Math.max(1, maxChars - overlap);
  const out: string[] = [];
  for (let i = 0; i < text.length; i += step) out.push(text.slice(i, i + maxChars));
  return out;
}

function windowText(text: string, maxChars: number, overlap: number): string[] {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed ? [trimmed] : [];
  const units = splitSentences(trimmed);
  if (!units.length) return hardSplit(trimmed, maxChars, overlap);
  const windows: string[] = [];
  let current: string[] = [];
  let currentLen = 0;
  let lastUnits: string[] = [];

  for (const unit of units) {
    if (unit.length > maxChars) {
      if (current.length) {
        windows.push(current.join('').trim());
        lastUnits = [...current];
        current = [];
        currentLen = 0;
      }
      for (const piece of hardSplit(unit, maxChars, overlap)) {
        windows.push(piece);
        lastUnits = [piece];
      }
      continue;
    }
    if (currentLen + unit.length > maxChars && current.length) {
      windows.push(current.join('').trim());
      lastUnits = [...current];
      const tail: string[] = [];
      let tailLen = 0;
      for (let i = lastUnits.length - 1; i >= 0; i--) {
        const prev = lastUnits[i];
        if (tailLen + prev.length > overlap) break;
        tail.unshift(prev);
        tailLen += prev.length;
      }
      current = tail;
      currentLen = tailLen;
    }
    current.push(unit);
    currentLen += unit.length;
  }
  if (current.length) windows.push(current.join('').trim());
  return windows;
}

export interface ChunkOptions {
  maxChars?: number;
  overlap?: number;
  minChars?: number;
}

export function chunkDocument(doc: RagDocument, options: ChunkOptions = {}): Chunk[] {
  const { maxChars = 420, overlap = 60, minChars = 20 } = options;
  const sections = parseSections(doc.text);
  const chunks: Chunk[] = [];
  let ordinal = 0;
  for (const section of sections) {
    const body = section.bodyLines.join('\n').trim();
    if (!body) continue;
    let headingPath = section.headingPath.join(' > ');
    if (section.headingPath.length && section.headingPath[0] === doc.title) {
      headingPath = section.headingPath.slice(1).join(' > ');
    }
    const previous = chunks[chunks.length - 1];
    if (
      body.length < minChars &&
      previous &&
      previous.doc_id === doc.doc_id &&
      previous.heading_path === headingPath
    ) {
      const merged = `${previous.text}\n${body}`.trim();
      if (merged.length <= maxChars) {
        chunks[chunks.length - 1] = { ...previous, text: merged };
        continue;
      }
    }
    for (const window of windowText(body, maxChars, overlap)) {
      chunks.push({
        chunk_id: `${doc.doc_id}#${String(ordinal).padStart(3, '0')}`,
        doc_id: doc.doc_id,
        title: doc.title,
        heading_path: headingPath,
        text: window,
        ordinal,
      });
      ordinal += 1;
    }
  }
  return chunks;
}

export function chunkDocuments(docs: RagDocument[], options: ChunkOptions = {}): Chunk[] {
  return docs.flatMap((doc) => chunkDocument(doc, options));
}

// --------------------------------------------------------------------- crc32
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

const encoder = new TextEncoder();

export function crc32(text: string): number {
  const bytes = encoder.encode(text);
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// ---------------------------------------------------------------- embedder
export class HashingEmbedder {
  readonly dim: number;
  readonly seed: number;
  private idf = new Map<string, number>();
  private defaultIdf = 1;
  private fitted = false;

  constructor(dim = 2048, seed = 17) {
    this.dim = dim;
    this.seed = seed;
  }

  fit(texts: string[]): this {
    const df = new Map<string, number>();
    for (const text of texts) {
      for (const token of new Set(tokenize(text))) df.set(token, (df.get(token) ?? 0) + 1);
    }
    const n = Math.max(1, texts.length);
    this.idf = new Map();
    for (const [token, count] of df) this.idf.set(token, Math.log((1 + n) / (1 + count)) + 1);
    this.defaultIdf = Math.log(1 + n) + 1;
    this.fitted = true;
    return this;
  }

  private bucket(token: string): [number, number] {
    const index = crc32(`${this.seed}:${token}`) % this.dim;
    const sign = crc32(`sign:${this.seed}:${token}`) & 1 ? 1 : -1;
    return [index, sign];
  }

  embed(texts: string[]): Float64Array[] {
    if (!this.fitted) throw new Error('HashingEmbedder.fit() must be called before embed()');
    return texts.map((text) => {
      const vec = new Float64Array(this.dim);
      const counts = new Map<string, number>();
      for (const token of tokenize(text)) counts.set(token, (counts.get(token) ?? 0) + 1);
      for (const [token, tf] of counts) {
        const [index, sign] = this.bucket(token);
        vec[index] += sign * (1 + Math.log(tf)) * (this.idf.get(token) ?? this.defaultIdf);
      }
      let norm = 0;
      for (let i = 0; i < vec.length; i++) norm += vec[i] * vec[i];
      norm = Math.sqrt(norm) || 1;
      for (let i = 0; i < vec.length; i++) vec[i] /= norm;
      return vec;
    });
  }

  embedQuery(query: string): Float64Array {
    return this.embed([query])[0];
  }
}

// --------------------------------------------------------------------- BM25
export class BM25Index {
  private k1 = 1.5;
  private b = 0.75;
  private docFreqs: Array<Map<string, number>> = [];
  private docLens: number[] = [];
  private idf = new Map<string, number>();
  private avgdl = 0;

  fit(tokenizedDocs: string[][]): this {
    this.docFreqs = [];
    this.docLens = [];
    const df = new Map<string, number>();
    for (const tokens of tokenizedDocs) {
      const freqs = new Map<string, number>();
      for (const token of tokens) freqs.set(token, (freqs.get(token) ?? 0) + 1);
      this.docFreqs.push(freqs);
      this.docLens.push(tokens.length);
      for (const token of freqs.keys()) df.set(token, (df.get(token) ?? 0) + 1);
    }
    const n = tokenizedDocs.length;
    this.avgdl = n ? this.docLens.reduce((a, b) => a + b, 0) / n : 0;
    this.idf = new Map();
    for (const [token, count] of df) {
      this.idf.set(token, Math.log((n - count + 0.5) / (count + 0.5) + 1));
    }
    return this;
  }

  search(query: string, topK: number): Array<[number, number]> {
    const scores = new Float64Array(this.docFreqs.length);
    const queryTokens = tokenize(query);
    if (!this.docFreqs.length || !queryTokens.length || this.avgdl === 0) return [];
    for (const term of new Set(queryTokens)) {
      const idf = this.idf.get(term);
      if (idf === undefined) continue;
      for (let i = 0; i < this.docFreqs.length; i++) {
        const tf = this.docFreqs[i].get(term) ?? 0;
        if (!tf) continue;
        const norm = 1 - this.b + (this.b * this.docLens[i]) / this.avgdl;
        scores[i] += (idf * tf * (this.k1 + 1)) / (tf + this.k1 * norm);
      }
    }
    return Array.from(scores)
      .map((score, index) => [index, score] as [number, number])
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1] || a[0] - b[0])
      .slice(0, topK);
  }
}

// ------------------------------------------------------------------- rerank
export class LexicalReranker {
  private weights = {
    term_coverage: 0.42,
    bigram_coverage: 0.28,
    heading_coverage: 0.18,
    exact_phrase: 0.12,
  };

  score(query: string, hit: SearchHit): number {
    const qTokens = tokenize(query);
    if (!qTokens.length) return 0;
    const qSet = new Set(qTokens);
    const qBigrams = new Set(bigrams(qTokens));
    const haystack = normalizeText(`${hit.chunk.title} ${hit.chunk.heading_path} ${hit.chunk.text}`);
    const hTokens = tokenize(haystack);
    const hSet = new Set(hTokens);
    const hBigrams = new Set(bigrams(hTokens));
    const headingSet = new Set(tokenize(`${hit.chunk.title} ${hit.chunk.heading_path}`));
    const intersection = (a: Set<string>, b: Set<string>) => {
      let n = 0;
      for (const x of a) if (b.has(x)) n += 1;
      return n;
    };
    const termCoverage = intersection(qSet, hSet) / qSet.size;
    const bigramCoverage = qBigrams.size ? intersection(qBigrams, hBigrams) / qBigrams.size : termCoverage;
    const headingCoverage = intersection(qSet, headingSet) / qSet.size;
    const compactQuery = normalizeText(query).replace(/\s+/g, '');
    const compactHaystack = haystack.replace(/\s+/g, '');
    const exactPhrase = compactQuery && compactHaystack.includes(compactQuery) ? 1 : 0;
    return (
      this.weights.term_coverage * termCoverage +
      this.weights.bigram_coverage * bigramCoverage +
      this.weights.heading_coverage * headingCoverage +
      this.weights.exact_phrase * exactPhrase
    );
  }

  rerank(query: string, hits: SearchHit[], topK: number): SearchHit[] {
    return hits
      .map((hit) => ({ ...hit, rerankScore: this.score(query, hit) }))
      .sort((a, b) => (b.rerankScore ?? 0) - (a.rerankScore ?? 0) || b.score - a.score)
      .slice(0, topK);
  }
}

// ---------------------------------------------------------------- retriever
export interface SearchOptions {
  topK?: number;
  mode?: RetrievalMode;
  rerank?: boolean;
  candidateK?: number;
}

export class HybridRetriever {
  readonly chunks: Chunk[];
  private readonly bm25: BM25Index;
  private readonly embedder: HashingEmbedder;
  private readonly matrix: Float64Array[];
  private readonly reranker = new LexicalReranker();
  private readonly rrfK = 60;

  constructor(chunks: Chunk[], embedder?: HashingEmbedder) {
    this.chunks = chunks;
    const indexed = chunks.map((c) =>
      c.heading_path ? `${c.title} ${c.heading_path} ${c.text}` : `${c.title} ${c.text}`,
    );
    this.bm25 = new BM25Index().fit(indexed.map(tokenize));
    this.embedder = (embedder ?? new HashingEmbedder()).fit(indexed);
    this.matrix = this.embedder.embed(indexed);
  }

  private toHits(ranked: Array<[number, number]>, channel: 'bm25' | 'vector'): SearchHit[] {
    return ranked.map(([index, score]) => ({
      chunk: this.chunks[index],
      score,
      [channel]: score,
    }));
  }

  search(query: string, options: SearchOptions = {}): SearchHit[] {
    const { topK = 5, mode = 'hybrid', rerank = true } = options;
    if (topK <= 0 || !this.chunks.length) return [];
    const depth = Math.max(topK, options.candidateK ?? topK * 5);
    if (mode === 'bm25') return this.toHits(this.bm25.search(query, topK), 'bm25');
    if (mode === 'vector') return this.toHits(this.vectorSearch(query, topK), 'vector');

    const lexical = this.bm25.search(query, depth);
    const dense = this.vectorSearch(query, depth);
    const fused = new Map<number, number>();
    const channelScores = new Map<number, { bm25?: number; vector?: number }>();
    const add = (channel: 'bm25' | 'vector', ranked: Array<[number, number]>) => {
      ranked.forEach(([index, raw], rankIndex) => {
        const rank = rankIndex + 1;
        fused.set(index, (fused.get(index) ?? 0) + 1 / (this.rrfK + rank));
        const entry = channelScores.get(index) ?? {};
        entry[channel] = raw;
        channelScores.set(index, entry);
      });
    };
    add('bm25', lexical);
    add('vector', dense);
    const ordered = [...fused.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const candidates: SearchHit[] = ordered.slice(0, Math.max(topK, depth)).map(([index, score]) => ({
      chunk: this.chunks[index],
      score,
      ...channelScores.get(index),
    }));
    return rerank ? this.reranker.rerank(query, candidates, topK) : candidates.slice(0, topK);
  }

  private vectorSearch(query: string, topK: number): Array<[number, number]> {
    const q = this.embedder.embedQuery(query);
    const scores = this.matrix.map((row) => {
      let dot = 0;
      for (let i = 0; i < row.length; i++) dot += row[i] * q[i];
      return dot;
    });
    return scores
      .map((score, index) => [index, score] as [number, number])
      .filter(([, score]) => score > 0)
      .sort((a, b) => b[1] - a[1] || a[0] - b[0])
      .slice(0, topK);
  }
}

// ----------------------------------------------------------------- pipeline
export class RagPipeline {
  retriever: HybridRetriever | null = null;
  readonly topK: number;

  constructor(topK = 5) {
    this.topK = topK;
  }

  index(documents: RagDocument[]): number {
    const chunks = chunkDocuments(documents);
    this.retriever = new HybridRetriever(chunks);
    return chunks.length;
  }

  get chunks(): Chunk[] {
    return this.retriever?.chunks ?? [];
  }

  search(query: string, options: SearchOptions = {}): SearchHit[] {
    if (!this.retriever) throw new Error('RagPipeline.index() must be called before searching');
    return this.retriever.search(query, { topK: this.topK, ...options });
  }

  answer(query: string, options: SearchOptions = {}): AnswerResult {
    const hits = this.search(query, options);
    if (!hits.length) {
      return { answer: '当前知识库中没有检索到相关资料，无法回答该问题。', mode: 'no-answer', hits: [] };
    }
    const qTokens = new Set(tokenize(query));
    let best: { score: number; rank: number; sentence: string } | null = null;
    const top = hits.slice(0, 3);
    for (let hitIndex = 0; hitIndex < top.length; hitIndex++) {
      const rank = hitIndex + 1;
      for (const sentence of splitSentences(top[hitIndex].chunk.text)) {
        const tokens = new Set(tokenize(sentence));
        let overlapCount = 0;
        for (const token of qTokens) if (tokens.has(token)) overlapCount += 1;
        const overlap = overlapCount / Math.max(1, qTokens.size);
        const exact = normalizeText(sentence).includes(normalizeText(query).trim()) ? 1 : 0;
        const score = overlap + 0.25 * exact;
        if (best === null || score > best.score) best = { score, rank, sentence };
      }
    }
    const answer = best ? `根据资料：${best.sentence} [${best.rank}]` : '';
    return { answer, mode: 'extractive', hits };
  }
}

// ---------------------------------------------------------------- evaluation
export interface EvalQuery {
  query: string;
  relevant: Array<{ doc_id: string; section?: string }>;
}

export interface RetrievalEval {
  key: string;
  queries: number;
  recall1: number;
  recall3: number;
  recall5: number;
  mrr: number;
  avgLatencyMs: number;
}

export function hitIsRelevant(hit: SearchHit, sample: EvalQuery): boolean {
  return sample.relevant.some((label) => {
    if (hit.chunk.doc_id !== label.doc_id) return false;
    const section = label.section ?? '';
    return !section || hit.chunk.heading_path.includes(section);
  });
}

export function evaluateRetrieval(
  pipeline: RagPipeline,
  samples: EvalQuery[],
  mode: RetrievalMode,
  rerank: boolean,
): RetrievalEval {
  const key = `${mode}${rerank ? '+rerank' : ''}`;
  let r1 = 0;
  let r3 = 0;
  let r5 = 0;
  let rr = 0;
  let totalMs = 0;
  for (const sample of samples) {
    const started = performance.now();
    const hits = pipeline.search(sample.query, { topK: 5, mode, rerank });
    totalMs += performance.now() - started;
    const first = hits.findIndex((hit) => hitIsRelevant(hit, sample));
    if (first === 0) r1 += 1;
    if (first >= 0 && first < 3) r3 += 1;
    if (first >= 0 && first < 5) r5 += 1;
    if (first >= 0) rr += 1 / (first + 1);
  }
  const n = Math.max(1, samples.length);
  return {
    key,
    queries: samples.length,
    recall1: r1 / n,
    recall3: r3 / n,
    recall5: r5 / n,
    mrr: rr / n,
    avgLatencyMs: totalMs / n,
  };
}
