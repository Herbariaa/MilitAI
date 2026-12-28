<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import ProjectCard from './ProjectCard.vue';
import type { Project } from '../data/projects';
import { tr } from '../i18n';

const props = defineProps<{
  projects: Project[];
}>();

type CarouselScrollBehavior = 'auto' | 'smooth';

const viewport = ref<HTMLDivElement | null>(null);
const activeIndex = ref(0);
let scrollFrame = 0;
let resizeObserver: ResizeObserver | null = null;

function slides(): HTMLElement[] {
  return Array.from(viewport.value?.querySelectorAll<HTMLElement>('.project-slide') ?? []);
}

function centerOn(index: number, behavior: CarouselScrollBehavior = 'smooth') {
  const element = viewport.value;
  const slide = slides()[index];
  if (!element || !slide) return;
  const left = slide.offsetLeft - (element.clientWidth - slide.clientWidth) / 2;
  element.scrollTo({ left, behavior });
  activeIndex.value = index;
}

function goTo(index: number, behavior: CarouselScrollBehavior = 'smooth') {
  if (!props.projects.length) return;
  const next = (index + props.projects.length) % props.projects.length;
  centerOn(next, behavior);
}

function previous() {
  goTo(activeIndex.value - 1);
}

function next() {
  goTo(activeIndex.value + 1);
}

function updateActiveFromScroll() {
  if (!viewport.value) return;
  const element = viewport.value;
  const center = element.scrollLeft + element.clientWidth / 2;
  let nearest = 0;
  let nearestDistance = Number.POSITIVE_INFINITY;
  slides().forEach((slide, index) => {
    const distance = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center);
    if (distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  });
  activeIndex.value = nearest;
}

function onScroll() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    updateActiveFromScroll();
  });
}

// Mouse drag only — touch swipes and trackpads use native scroll-snap.
let dragging = false;
let dragged = false;
let startX = 0;
let startScroll = 0;
let suppressClickUntil = 0;

function onPointerDown(event: PointerEvent) {
  if (event.pointerType === 'touch' || event.button !== 0 || !viewport.value) return;
  dragging = true;
  dragged = false;
  startX = event.clientX;
  startScroll = viewport.value.scrollLeft;
}

function onPointerMove(event: PointerEvent) {
  if (!dragging || !viewport.value) return;
  const dx = event.clientX - startX;
  if (!dragged && Math.abs(dx) > 5) {
    dragged = true;
    viewport.value.setPointerCapture(event.pointerId);
    viewport.value.classList.add('is-dragging');
  }
  if (dragged) viewport.value.scrollLeft = startScroll - dx;
}

function endDrag(event: PointerEvent) {
  if (!dragging || !viewport.value) return;
  dragging = false;
  viewport.value.classList.remove('is-dragging');
  if (viewport.value.hasPointerCapture(event.pointerId)) viewport.value.releasePointerCapture(event.pointerId);
  if (dragged) {
    suppressClickUntil = Date.now() + 180;
    updateActiveFromScroll();
  }
}

function onClickCapture(event: MouseEvent) {
  if (Date.now() < suppressClickUntil) {
    event.preventDefault();
    event.stopPropagation();
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    previous();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    next();
  }
}

watch(
  () => props.projects.length,
  async () => {
    activeIndex.value = 0;
    await nextTick();
    centerOn(0, 'auto');
  },
  { flush: 'post' }
);

onMounted(async () => {
  await nextTick();
  centerOn(0, 'auto');
  if (viewport.value) {
    resizeObserver = new ResizeObserver(() => centerOn(activeIndex.value, 'auto'));
    resizeObserver.observe(viewport.value);
  }
});

onBeforeUnmount(() => {
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
  resizeObserver?.disconnect();
});
</script>

<template>
  <div class="carousel-wrap relative" @click.capture="onClickCapture">
    <div
      ref="viewport"
      class="carousel-viewport"
      :style="{ '--slide-w': 'clamp(18.5rem, 84vw, 35rem)' }"
      role="region"
      aria-roledescription="carousel"
      :aria-label="tr('Project matrix', '项目矩阵')"
      tabindex="0"
      @scroll.passive="onScroll"
      @keydown="onKeydown"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @dragstart.prevent
    >
      <div class="carousel-track">
        <div
          v-for="(project, index) in projects"
          :key="project.slug"
          class="project-slide"
          :class="{ 'is-active': index === activeIndex }"
          role="group"
          aria-roledescription="slide"
          :aria-label="`${index + 1} / ${projects.length}: ${project.name}`"
        >
          <ProjectCard :project="project" />
        </div>
      </div>
    </div>

    <div class="mx-auto mt-1 flex w-full max-w-6xl items-center justify-between gap-4 px-5 sm:mt-2">
      <div class="flex items-center gap-2" :aria-label="tr('Choose a project', '选择项目')">
        <button
          v-for="(project, index) in projects"
          :key="project.slug"
          type="button"
          class="carousel-dot"
          :class="{ 'is-active': index === activeIndex }"
          :aria-label="`${tr('Switch to', '切换到')} ${project.name}`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="goTo(index)"
        ></button>
      </div>
      <div class="flex items-center gap-3">
        <span class="font-mono text-[10px] tracking-[0.18em] text-slate-500">
          {{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}
        </span>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="carousel-btn"
            :aria-label="tr('Previous project', '上一个项目')"
            @click="previous"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button type="button" class="carousel-btn" :aria-label="tr('Next project', '下一个项目')" @click="next">
            <svg
              viewBox="0 0 24 24"
              class="h-4 w-4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
