<script setup lang="ts">
import { computed, ref } from 'vue';
import ToolHeader from '../components/ToolHeader.vue';

const CONVERT_URL = 'https://word2md-online.onrender.com/api/v1/convert';
const MAX_BYTES = 100 * 1024 * 1024;
const ALLOWED_EXT = [
  '.docx',
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.bmp',
  '.tif',
  '.tiff',
  '.gif',
  '.mp3',
  '.wav',
  '.m4a',
  '.flac',
  '.ogg',
  '.aac',
  '.mp4',
  '.mov',
  '.mkv',
  '.webm',
  '.avi',
];

const fileInput = ref<HTMLInputElement | null>(null);
const file = ref<File | null>(null);
const dragging = ref(false);
const loading = ref(false);
const error = ref('');
const markdown = ref('');
const elapsedMs = ref<number | null>(null);
const copied = ref(false);
const format = ref('');
const warnings = ref<string[]>([]);

const stats = computed(() => {
  const text = markdown.value;
  if (!text) return { chars: 0, lines: 0, headings: 0, tables: 0 };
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

function acceptFile(next: File | null) {
  error.value = '';
  markdown.value = '';
  format.value = '';
  warnings.value = [];
  elapsedMs.value = null;
  if (!next) return;
  const lower = next.name.toLowerCase();
  if (!ALLOWED_EXT.some((ext) => lower.endsWith(ext))) {
    error.value = '不支持的文件类型：请选择 DOCX、PDF、图片、音频或视频。';
    file.value = null;
    return;
  }
  if (next.size > MAX_BYTES) {
    error.value = '文件大小不能超过 100 MB。';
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
  error.value = '';
  markdown.value = '';
  format.value = '';
  warnings.value = [];
  elapsedMs.value = null;
  const started = performance.now();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 180_000);
  try {
    const form = new FormData();
    form.append('file', file.value);
    const response = await fetch(CONVERT_URL, { method: 'POST', body: form, signal: controller.signal });
    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const payload = await response.json();
        if (payload?.detail) detail = String(payload.detail);
      } catch {
        /* keep the status text */
      }
      throw new Error(detail);
    }
    const payload = await response.json();
    markdown.value = payload.markdown || '';
    format.value = payload.format || '';
    warnings.value = payload.stats?.warnings || [];
    elapsedMs.value = Math.round(performance.now() - started);
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      error.value = '请求超过 180 秒仍未返回。转换服务可能正在冷启动，或音视频较长；请稍后重试，或使用本地安装包。';
    } else {
      error.value = `转换失败：${err instanceof Error ? err.message : String(err)}`;
    }
  } finally {
    window.clearTimeout(timer);
    loading.value = false;
  }
}

async function copyMarkdown() {
  try {
    await navigator.clipboard.writeText(markdown.value);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1600);
  } catch {
    error.value = '复制失败，请手动选择文本复制。';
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
  <div class="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
    <ToolHeader
      index="01"
      title="任意文件转 Markdown"
      subtitle="Any2MD"
      description="上传 DOCX、PDF、图片、音频或视频，转换为可继续处理的 Markdown。Word 保留结构，PDF/图片走文本层与 OCR，音频/视频用 Whisper 与抽帧 OCR。"
      repo="https://github.com/Herbariaa/any2md"
      :tags="['Python', 'FastAPI', 'PyMuPDF', 'RapidOCR', 'faster-whisper']"
    />

    <div class="grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
      <div class="space-y-6">
        <!-- Upload -->
        <section class="card p-6 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-bold tracking-tight text-slate-950">选择文件</h2>
              <p class="mt-1 text-sm text-slate-500">
                支持 DOCX / PDF / 图片 / 音频 / 视频，最大 100 MB。文件不会保存到本站。
              </p>
            </div>
            <a href="/samples/sample.docx" download class="btn btn-secondary btn-sm">下载示例 .docx</a>
          </div>

          <input
            ref="fileInput"
            type="file"
            accept=".docx,.pdf,.png,.jpg,.jpeg,.webp,.bmp,.tif,.tiff,.gif,.mp3,.wav,.m4a,.flac,.ogg,.aac,.mp4,.mov,.mkv,.webm,.avi"
            class="hidden"
            @change="onPick"
          />

          <div
            class="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition"
            :class="
              dragging
                ? 'border-indigo-400 bg-indigo-50/70'
                : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/40'
            "
            role="button"
            tabindex="0"
            @click="openPicker"
            @keydown.enter.prevent="openPicker"
            @keydown.space.prevent="openPicker"
            @dragover.prevent="dragging = true"
            @dragleave.prevent="dragging = false"
            @drop.prevent="onDrop"
          >
            <div
              class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-bold text-indigo-600 shadow-sm ring-1 ring-slate-200"
            >
              A
            </div>
            <p class="mt-4 text-sm font-semibold text-slate-800">
              {{ file ? file.name : '拖拽文件到这里，或点击选择文件' }}
            </p>
            <p class="mt-1 text-xs text-slate-500">
              {{ file ? `${formatSize(file.size)} · 点击可重新选择` : 'Word、PDF、图片、音频、视频都可以' }}
            </p>
          </div>

          <div
            v-if="error"
            class="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700"
          >
            {{ error }}
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" class="btn btn-primary" :disabled="!file || loading" @click="convert">
              {{ loading ? '正在转换…' : '转换为 Markdown' }}
            </button>
            <span v-if="loading" class="text-xs text-slate-500"
              >Render 免费实例可能正在冷启动；音频/视频首次运行需要下载模型，请稍候。</span
            >
            <span v-else-if="elapsedMs !== null" class="text-xs text-emerald-600"
              >转换完成，用时 {{ (elapsedMs / 1000).toFixed(2) }} 秒</span
            >
          </div>
        </section>

        <!-- Result -->
        <section v-if="markdown" class="card overflow-hidden">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div>
              <h2 class="text-base font-bold tracking-tight text-slate-950">转换结果</h2>
              <p class="mt-0.5 text-xs text-slate-500">
                <span v-if="format" class="mr-2 font-semibold uppercase text-indigo-600">{{ format }}</span>
                {{ stats.chars }} 字符 · {{ stats.lines }} 行 · {{ stats.headings }} 个标题 · {{ stats.tables }} 行表格
              </p>
              <p v-if="warnings.length" class="mt-1 text-xs leading-5 text-amber-600">{{ warnings.join('；') }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-secondary btn-sm" @click="copyMarkdown">
                {{ copied ? '已复制' : '复制 Markdown' }}
              </button>
              <button type="button" class="btn btn-primary btn-sm" @click="downloadMarkdown">下载 .md</button>
            </div>
          </div>
          <div class="scroll-thin max-h-[520px] overflow-auto bg-slate-50/60 p-5">
            <pre class="whitespace-pre-wrap break-words font-mono text-[13px] leading-7 text-slate-800">{{
              markdown
            }}</pre>
          </div>
        </section>
      </div>

      <!-- Side notes -->
      <aside class="space-y-5">
        <div class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">实现说明</h3>
          <ul class="mt-3 space-y-2.5 text-sm leading-6 text-slate-600">
            <li>
              · 后端是 Python + FastAPI，DOCX 用 python-docx 解析 OOXML；PDF 用 PyMuPDF 提取文本层，扫描页与图片用
              RapidOCR。
            </li>
            <li>
              · 音频用 faster-whisper 转写；视频用 ffmpeg 抽帧 OCR +
              音轨转写（在线实例未安装媒体引擎时，建议使用本地安装包）。
            </li>
            <li>· 服务部署在 Render 免费实例，闲置后会休眠，冷启动较慢属于正常现象。</li>
            <li>· 文件直接发送到 Any2MD 服务，不经过本站服务器；本地安装包让 OCR / 转写完全在用户设备上运行。</li>
          </ul>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              href="https://word2md-online.onrender.com"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >打开 Any2MD ↗</a
            >
            <a
              href="https://github.com/Herbariaa/any2md"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >查看源码 ↗</a
            >
            <a
              href="https://github.com/Herbariaa/any2md/releases/latest"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >本地安装包 ↗</a
            >
          </div>
        </div>

        <div class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">可以试什么</h3>
          <ol class="mt-3 space-y-2.5 text-sm leading-6 text-slate-600">
            <li><span class="font-semibold text-slate-800">1.</span> 点击「下载示例 .docx」，再把它上传回来。</li>
            <li>
              <span class="font-semibold text-slate-800">2.</span> 也可以上传 PDF 或图片，检查 OCR
              输出；音频/视频建议使用本地安装包。
            </li>
            <li>
              <span class="font-semibold text-slate-800">3.</span> 复制或下载 Markdown，用于文档检索、知识库或静态站点。
            </li>
          </ol>
        </div>
      </aside>
    </div>
  </div>
</template>
