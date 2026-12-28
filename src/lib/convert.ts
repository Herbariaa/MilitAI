import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { tr } from '../i18n';

export type ConvertFormat = 'docx' | 'pdf' | 'image';

export interface ConvertProgress {
  message: string;
  percent?: number;
}

export interface ConvertResult {
  markdown: string;
  format: ConvertFormat;
  warnings: string[];
}

export interface ConvertOptions {
  onProgress?: (progress: ConvertProgress) => void;
}

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.bmp', '.tif', '.tiff', '.gif'];

export function formatForFile(file: File): ConvertFormat {
  const name = file.name.toLowerCase();
  if (name.endsWith('.docx')) return 'docx';
  if (name.endsWith('.pdf')) return 'pdf';
  if (IMAGE_EXTENSIONS.some((extension) => name.endsWith(extension))) return 'image';
  throw new Error(
    tr(
      'The browser edition supports DOCX, PDF and images only. Use the local installer for audio / video.',
      '当前浏览器版只支持 DOCX、PDF 与图片；音频 / 视频请使用本地安装包。'
    )
  );
}

function cleanWarnings(messages: Array<{ message?: string }> | undefined): string[] {
  const unique = new Set<string>();
  for (const item of messages ?? []) {
    if (item.message) unique.add(item.message);
  }
  return [...unique].slice(0, 6);
}

async function convertDocx(file: File, onProgress?: ConvertOptions['onProgress']): Promise<ConvertResult> {
  onProgress?.({ message: tr('Reading DOCX structure…', '读取 DOCX 结构…') });
  const [mammothModule, turndownModule, gfmModule] = await Promise.all([
    import('mammoth'),
    import('turndown'),
    import('turndown-plugin-gfm'),
  ]);
  const mammoth = mammothModule.default;
  const TurndownService = turndownModule.default;
  const gfm = gfmModule.gfm;

  onProgress?.({ message: tr('Converting OOXML into structured HTML…', '把 OOXML 转成结构化 HTML…') });
  const result = await mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() });

  // Mammoth emits table header cells as <td>; promote the first row so the
  // GFM table rule can produce Markdown tables instead of raw HTML.
  const parsed = new DOMParser().parseFromString(result.value, 'text/html');
  for (const table of Array.from(parsed.querySelectorAll<HTMLTableElement>('table'))) {
    const firstRow = table.rows[0];
    if (!firstRow) continue;
    // Markdown tables are single-line: flatten paragraphs inside every cell.
    for (const cell of Array.from(table.querySelectorAll<HTMLTableCellElement>('td, th'))) {
      for (const paragraph of Array.from(cell.querySelectorAll('p'))) {
        paragraph.replaceWith(...Array.from(paragraph.childNodes));
      }
      for (const br of Array.from(cell.querySelectorAll('br'))) {
        br.replaceWith(' ');
      }
    }
    if (!table.tHead) {
      const head = parsed.createElement('thead');
      table.insertBefore(head, table.firstChild);
      head.appendChild(firstRow);
    }
    for (const cell of Array.from(firstRow.cells)) {
      if (cell.tagName === 'TD') {
        const headerCell = parsed.createElement('th');
        headerCell.innerHTML = cell.innerHTML;
        cell.replaceWith(headerCell);
      }
    }
  }

  onProgress?.({ message: tr('Serializing to Markdown…', '序列化为 Markdown…') });
  const service = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
    strongDelimiter: '**',
    linkStyle: 'inlined',
  });
  service.use(gfm);
  const markdown = service
    .turndown(parsed.body.innerHTML)
    .replace(/^(\s*[-*+])[ \t]{2,}/gm, '$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    format: 'docx',
    markdown:
      markdown || tr('> No body content could be extracted from this DOCX.', '> 没有从这份 DOCX 中提取到正文。'),
    warnings: cleanWarnings(result.messages),
  };
}

interface PdfTextItem {
  str: string;
  transform: number[];
  height: number;
}

interface PdfLine {
  y: number;
  height: number;
  parts: Array<{ x: number; text: string }>;
}

async function convertPdf(file: File, onProgress?: ConvertOptions['onProgress']): Promise<ConvertResult> {
  onProgress?.({ message: tr('Loading the PDF engine…', '加载 PDF 引擎…') });
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  const pdf = await loadingTask.promise;
  const pages: string[] = [];
  const emptyPages: number[] = [];

  try {
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      onProgress?.({
        message: tr(
          `Extracting the text layer of page ${pageNumber} / ${pdf.numPages}…`,
          `提取第 ${pageNumber} / ${pdf.numPages} 页文本层…`
        ),
        percent: Math.round((pageNumber / pdf.numPages) * 90),
      });
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const items: PdfTextItem[] = [];
      for (const item of content.items) {
        if ('str' in item && typeof item.str === 'string' && item.str.trim()) {
          items.push({ str: item.str, transform: item.transform, height: item.height || 10 });
        }
      }

      const lines: PdfLine[] = [];
      for (const item of items) {
        const y = item.transform[5] ?? 0;
        const x = item.transform[4] ?? 0;
        let line = lines.find((candidate) => Math.abs(candidate.y - y) <= Math.max(2, item.height * 0.22));
        if (!line) {
          line = { y, height: item.height, parts: [] };
          lines.push(line);
        }
        line.parts.push({ x, text: item.str });
      }
      lines.sort((a, b) => b.y - a.y);

      const output: string[] = [];
      let previous: PdfLine | null = null;
      for (const line of lines) {
        line.parts.sort((a, b) => a.x - b.x);
        const text = line.parts
          .map((part) => part.text)
          .join('')
          .replace(/[ \t]+/g, ' ')
          .trim();
        if (!text) continue;
        if (previous) {
          const gap = previous.y - line.y;
          if (gap > Math.max(previous.height, line.height) * 1.85) output.push('');
        }
        output.push(text);
        previous = line;
      }

      const pageText = output.join('\n').trim();
      if (pageText.length < 8) {
        emptyPages.push(pageNumber);
      }
      pages.push(
        `## Page ${pageNumber}\n\n${pageText || `_${tr('No extractable text detected', '未检测到可提取文本')}_`} `
      );
    }
  } finally {
    await loadingTask.destroy();
  }

  const warnings: string[] = [];
  if (emptyPages.length) {
    warnings.push(
      tr(
        `No text was extracted from page(s) ${emptyPages.join(', ')}; they may be scanned. Use the local Any2MD OCR pipeline for scanned PDFs.`,
        `第 ${emptyPages.join('、')} 页未提取到文本，可能是扫描页。扫描版 PDF 请使用本地 Any2MD 的 OCR 流程。`
      )
    );
  }
  onProgress?.({ message: tr('PDF text layer extracted', 'PDF 文本层提取完成'), percent: 100 });

  return {
    format: 'pdf',
    markdown: pages.join('\n\n---\n\n').trim(),
    warnings,
  };
}

async function convertImage(file: File, onProgress?: ConvertOptions['onProgress']): Promise<ConvertResult> {
  onProgress?.({
    message: tr(
      'Loading the OCR engine and Chinese model (the first run may download them)…',
      '加载 OCR 引擎与中文模型（首次可能需要下载）…'
    ),
  });
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker(['chi_sim', 'eng'], 1, {
    logger: (message: { status?: string; progress?: number }) => {
      if (message.status === 'recognizing text') {
        onProgress?.({
          message: tr('Recognizing image text…', '识别图片文字…'),
          percent: Math.round((message.progress ?? 0) * 100),
        });
      } else if (message.status) {
        onProgress?.({ message: `${tr('OCR', 'OCR')}: ${message.status}` });
      }
    },
  });

  try {
    const { data } = await worker.recognize(file);
    const markdown = data.text
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    onProgress?.({ message: tr('Image OCR complete', '图片 OCR 完成'), percent: 100 });
    return {
      format: 'image',
      markdown: markdown
        ? `<!-- OCR: Tesseract.js (chi_sim+eng) -->\n\n${markdown}`
        : tr('> No text was recognized.', '> 没有识别到文字。'),
      warnings: [
        tr(
          'Review OCR output manually — especially tables, formulas and small type.',
          'OCR 结果需要人工校对，尤其是表格、公式与小字号文本。'
        ),
      ],
    };
  } finally {
    await worker.terminate();
  }
}

export async function convertFile(file: File, options: ConvertOptions = {}): Promise<ConvertResult> {
  const format = formatForFile(file);
  if (format === 'docx') return convertDocx(file, options.onProgress);
  if (format === 'pdf') return convertPdf(file, options.onProgress);
  return convertImage(file, options.onProgress);
}
