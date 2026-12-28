<script setup lang="ts">
import { computed, ref } from 'vue';
import { tr } from '../i18n';
import { convertFile, type ConvertFormat, type ConvertProgress } from '../lib/convert';

const ALLOWED_EXT = ['.docx', '.pdf', '.png', '.jpg', '.jpeg', '.webp', '.bmp', '.tif', '.tiff', '.gif'];
const MAX_BYTES = 100 * 1024 * 1024;

const fileInput = ref<HTMLInputElement | null>(null);
const file = ref<File | null>(null);
const dragging = ref(false);
const loading = ref(false);
const error = ref('');
const markdown = ref('');
const format = ref<ConvertFormat | ''>('');
const warnings = ref<string[]>([]);
const elapsedMs = ref<number | null>(null);
const copied = ref(false);
const progress = ref<ConvertProgress | null>(null);

const formatLabels: Record<ConvertFormat, string> = {
  docx: 'DOCX → Markdown',
  pdf: 'PDF → Markdown',
  image: 'IMAGE OCR → Markdown',
};

const stats = computed(() => {
  const text = markdown.value;
  const lines = text.split(/\r?\n/);
  return {
    chars: text.length,
    lines: lines.length,
    headings: lines.filter((line) => /^#{1,6}\s/.test(line)).length,
    tables: lines.filter((line) => line.trim().startsWith('|')).length,
  };
});

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function resetResult() {
  markdown.value = '';
  format.value = '';
  warnings.value = [];
  elapsedMs.value = null;
  error.value = '';
  progress.value = null;
}

function acceptFile(next: File | null) {
  resetResult();
  if (!next) return;
  const lower = next.name.toLowerCase();
  if (!ALLOWED_EXT.some((extension) => lower.endsWith(extension))) {
    error.value = tr(
      'The online edition supports DOCX, PDF and images. Use the local installer for audio and video.',
      '在线版支持 DOCX、PDF、图片；音频 / 视频请使用本地安装包。'
    );
    file.value = null;
    return;
  }
  if (next.size > MAX_BYTES) {
    error.value = tr('The file must be under 100 MB.', '文件大小不能超过 100 MB。');
    file.value = null;
    return;
  }
  file.value = next;
}

function onPick(event: Event) {
  const input = event.target as HTMLInputElement;
  acceptFile(input.files?.[0] ?? null);
  input.value = '';
}

function onDrop(event: DragEvent) {
  dragging.value = false;
  acceptFile(event.dataTransfer?.files?.[0] ?? null);
}

function openPicker() {
  fileInput.value?.click();
}

async function convert() {
  if (!file.value || loading.value) return;
  loading.value = true;
  resetResult();
  const started = performance.now();
  try {
    const result = await convertFile(file.value, {
      onProgress: (next) => {
        progress.value = next;
      },
    });
    markdown.value = result.markdown;
    format.value = result.format;
    warnings.value = result.warnings;
    elapsedMs.value = Math.round(performance.now() - started);
  } catch (err) {
    error.value = `${tr('Conversion failed:', '转换失败：')}${err instanceof Error ? err.message : String(err)}`;
  } finally {
    loading.value = false;
  }
}

async function copyMarkdown() {
  try {
    await navigator.clipboard.writeText(markdown.value);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1600);
  } catch {
    error.value = tr('Copy failed. Select the text and copy it manually.', '复制失败，请手动选择文本复制。');
  }
}

function downloadMarkdown() {
  if (!markdown.value) return;
  const blob = new Blob([markdown.value], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = (file.value?.name ?? 'converted').replace(/\.[^.]+$/, '.md');
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div class="tool-shell grid gap-6 lg:grid-cols-[1.32fr_0.68fr]">
    <div class="space-y-6">
      <section class="card p-6 sm:p-7">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="font-mono text-[10px] tracking-[0.16em] text-cyan-200/70">BROWSER-NATIVE CONVERSION</p>
            <h2 class="mt-2 text-lg font-bold tracking-[-0.02em] text-white">
              {{ tr('Turn files into Markdown', '把文件变成 Markdown') }}
            </h2>
            <p class="mt-1 text-sm leading-6 text-slate-400">
              {{
                tr(
                  'DOCX / PDF / images, up to 100 MB. Files are processed only in this browser and never sent to a MilitAI server.',
                  'DOCX / PDF / 图片，最大 100 MB。文件只在本机浏览器内处理，不经过 MilitAI 服务器。'
                )
              }}
            </p>
          </div>
          <a href="/samples/sample.docx" download class="btn btn-secondary btn-sm">{{
            tr('Download sample .docx', '下载示例 .docx')
          }}</a>
        </div>

        <input
          ref="fileInput"
          type="file"
          accept=".docx,.pdf,.png,.jpg,.jpeg,.webp,.bmp,.tif,.tiff,.gif"
          class="hidden"
          @change="onPick"
        />

        <div
          class="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition"
          :class="
            dragging
              ? 'border-cyan-300/70 bg-cyan-300/10'
              : 'border-slate-700/60 bg-slate-950/30 hover:border-cyan-300/40 hover:bg-cyan-300/5'
          "
          role="button"
          tabindex="0"
          :aria-label="tr('Choose a DOCX, PDF or image file', '选择 DOCX、PDF 或图片文件')"
          @click="openPicker"
          @keydown.enter.prevent="openPicker"
          @keydown.space.prevent="openPicker"
          @dragover.prevent="dragging = true"
          @dragleave.prevent="dragging = false"
          @drop.prevent="onDrop"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 font-mono text-xl font-bold text-cyan-200 ring-1 ring-cyan-300/30"
          >
            A2M
          </div>
          <p class="mt-4 text-sm font-semibold text-slate-200">
            {{ file ? file.name : tr('Drop a file here, or click to choose one', '拖拽文件到这里，或点击选择文件') }}
          </p>
          <p class="mt-1 text-xs text-slate-500">
            {{
              file
                ? `${formatSize(file.size)} · ${tr('click to replace', '点击可重新选择')}`
                : tr('DOCX · PDF (text layer) · image OCR', 'DOCX · PDF（文本层）· 图片 OCR')
            }}
          </p>
        </div>

        <div
          v-if="error"
          class="mt-4 rounded-xl border border-rose-300/25 bg-rose-300/10 px-4 py-3 text-sm leading-6 text-rose-100"
        >
          {{ error }}
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" class="btn btn-primary" :disabled="!file || loading" @click="convert">
            {{ loading ? tr('Converting…', '正在转换…') : tr('Convert to Markdown', '转换为 Markdown') }}
          </button>
          <span v-if="progress" class="text-xs text-slate-500" aria-live="polite">{{ progress.message }}</span>
          <span v-else-if="elapsedMs !== null" class="text-xs text-emerald-200">
            {{
              tr(`Converted in ${(elapsedMs / 1000).toFixed(2)}s`, `转换完成，用时 ${(elapsedMs / 1000).toFixed(2)} 秒`)
            }}
          </span>
        </div>
        <div
          v-if="loading && progress?.percent !== undefined"
          class="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800"
          aria-hidden="true"
        >
          <div
            class="h-full rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400 transition-all"
            :style="{ width: `${progress.percent}%` }"
          ></div>
        </div>
      </section>

      <section v-if="markdown" class="card overflow-hidden" aria-live="polite">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 px-6 py-4">
          <div>
            <h2 class="text-base font-bold tracking-[-0.02em] text-white">{{ tr('Conversion result', '转换结果') }}</h2>
            <p class="mt-0.5 text-xs text-slate-500">
              <span class="mr-2 font-mono font-semibold text-cyan-200">{{ format ? formatLabels[format] : '' }}</span>
              {{ stats.chars }} {{ tr('chars', '字符') }} · {{ stats.lines }} {{ tr('lines', '行') }} ·
              {{ stats.headings }} {{ tr('headings', '个标题') }} · {{ stats.tables }} {{ tr('table rows', '行表格') }}
            </p>
            <p v-if="warnings.length" class="mt-1 text-xs leading-5 text-amber-200">
              {{ warnings.join(tr('; ', '；')) }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-secondary btn-sm" @click="copyMarkdown">
              {{ copied ? tr('Copied', '已复制') : tr('Copy Markdown', '复制 Markdown') }}
            </button>
            <button type="button" class="btn btn-primary btn-sm" @click="downloadMarkdown">
              {{ tr('Download .md', '下载 .md') }}
            </button>
          </div>
        </div>
        <div class="scroll-thin max-h-[540px] overflow-auto bg-slate-950/40 p-5">
          <pre class="whitespace-pre-wrap break-words font-mono text-[12px] leading-7 text-slate-300">{{
            markdown
          }}</pre>
        </div>
      </section>
    </div>

    <aside class="space-y-5">
      <div class="card p-6">
        <p class="font-mono text-[10px] tracking-[0.16em] text-slate-500">ONLINE CAPABILITY</p>
        <h3 class="mt-2 text-base font-bold tracking-[-0.02em] text-white">{{ tr('What runs online', '在线能力') }}</h3>
        <ul class="mt-4 space-y-3 text-sm leading-6 text-slate-400">
          <li class="flex gap-2">
            <span class="text-cyan-300">✓</span
            ><span
              ><span class="text-slate-200">DOCX</span>:
              {{ tr('headings, paragraphs, lists, tables and links', '标题、段落、列表、表格与链接') }}</span
            >
          </li>
          <li class="flex gap-2">
            <span class="text-cyan-300">✓</span
            ><span
              ><span class="text-slate-200">PDF</span>:
              {{
                tr('text layer; scanned pages are pointed to local OCR', '提取文本层；扫描页会提示改用本地 OCR')
              }}</span
            >
          </li>
          <li class="flex gap-2">
            <span class="text-cyan-300">✓</span
            ><span
              ><span class="text-slate-200">{{ tr('Images', '图片') }}</span
              >: {{ tr('Tesseract.js OCR (chi_sim + eng)', 'Tesseract.js OCR（chi_sim + eng）') }}</span
            >
          </li>
          <li class="flex gap-2">
            <span class="text-slate-600">—</span
            ><span
              ><span class="text-slate-300">{{ tr('Audio / video', '音频 / 视频') }}</span
              >:
              {{
                tr(
                  'use the local installer for Whisper transcription and frame OCR',
                  '完整 Whisper + 抽帧转写请用本地安装包'
                )
              }}</span
            >
          </li>
        </ul>
        <div class="mt-5 flex flex-wrap gap-2">
          <a
            href="https://github.com/Herbariaa/any2md/releases/latest"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm"
            >{{ tr('Local installer', '本地安装包') }} ↗</a
          >
          <a href="https://github.com/Herbariaa/any2md" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"
            >{{ tr('Full Python edition', 'Python 完整版') }} ↗</a
          >
        </div>
      </div>

      <div class="card p-6">
        <p class="font-mono text-[10px] tracking-[0.16em] text-slate-500">
          {{ tr('PRIVACY / BY DESIGN', 'PRIVACY / 隐私') }}
        </p>
        <h3 class="mt-2 text-base font-bold tracking-[-0.02em] text-white">
          {{ tr('Files never leave your device', '文件没有离开你的设备') }}
        </h3>
        <p class="mt-3 text-sm leading-7 text-slate-400">
          {{
            tr(
              'This page calls no backend. DOCX is parsed locally, PDF text is extracted in the browser, and images run OCR on your device. Image OCR downloads its model once; your file is never uploaded.',
              '这一页不调用后端接口。DOCX 在本地解析 OOXML，PDF 在浏览器内提取文本层，图片在本地运行 OCR。首次使用图片 OCR 会从 CDN 下载识别模型，这不会上传文件。'
            )
          }}
        </p>
      </div>

      <div class="card p-6">
        <p class="font-mono text-[10px] tracking-[0.16em] text-slate-500">{{ tr('TRY THIS', '可以试什么') }}</p>
        <ol class="mt-3 space-y-3 text-sm leading-6 text-slate-400">
          <li>
            <span class="mr-2 font-mono text-cyan-200">01</span
            >{{ tr('Download the sample .docx, then upload it back.', '下载示例 `.docx`，再上传回来。') }}
          </li>
          <li>
            <span class="mr-2 font-mono text-cyan-200">02</span
            >{{
              tr(
                'Try a PDF with a text layer and inspect the page breaks.',
                '试试一份有文本层的 PDF，看页与页之间的分隔。'
              )
            }}
          </li>
          <li>
            <span class="mr-2 font-mono text-cyan-200">03</span
            >{{
              tr('Upload an image with text and watch the OCR progress.', '上传带文字的图片，观察 OCR 进度与结果。')
            }}
          </li>
        </ol>
      </div>
    </aside>
  </div>
</template>
