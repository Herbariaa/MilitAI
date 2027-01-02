<script setup lang="ts">
defineProps<{
  slug: string;
}>();
</script>

<template>
  <svg
    class="project-cover-art-svg"
    viewBox="0 0 360 320"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- Any2MD: document sheet → markdown lines -->
    <g v-if="slug === 'any2md'">
      <rect x="150" y="55" width="88" height="118" rx="10" stroke-opacity="0.35" />
      <path d="M122 86 H194 L224 116 V225 H122 Z" fill="var(--accent-2)" fill-opacity="0.1" />
      <path d="M194 86 V116 H224" />
      <path d="M143 143 H192 M143 165 H180 M143 187 H200" stroke-opacity="0.7" />
      <path d="M236 156 H270" />
      <path d="M260 146 L270 156 L260 166" />
      <path d="M283 132 H321 M283 154 H306 M283 176 H321 M283 198 H297" stroke-opacity="0.8" />
      <circle cx="283" cy="132" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="283" cy="154" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="283" cy="176" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="283" cy="198" r="2.2" fill="currentColor" stroke="none" />
    </g>

    <!-- docrag: chunk cards → retrieval node → ranked results -->
    <g v-else-if="slug === 'docrag'">
      <g fill="var(--accent-2)" fill-opacity="0.12">
        <rect x="110" y="68" width="62" height="34" rx="9" />
        <rect x="110" y="143" width="62" height="34" rx="9" />
        <rect x="110" y="218" width="62" height="34" rx="9" />
      </g>
      <path
        d="M122 85 H158 M122 94 H145 M122 160 H152 M122 169 H140 M122 235 H156 M122 244 H146"
        stroke-opacity="0.6"
      />
      <path
        d="M172 85 C190 102 199 136 205 150 M172 160 H205 M172 235 C190 218 199 184 205 170"
        stroke-opacity="0.45"
      />
      <circle cx="218" cy="160" r="42" stroke-opacity="0.28" />
      <circle cx="218" cy="160" r="26" fill="var(--accent-2)" fill-opacity="0.16" />
      <path d="M208 160 L216 152 L228 160 L216 168 Z" fill="currentColor" stroke="none" opacity="0.75" />
      <path d="M218 134 C244 112 258 95 281 95 M218 186 C244 208 258 225 281 225" stroke-opacity="0.45" />
      <g fill="var(--accent-2)" fill-opacity="0.12">
        <rect x="282" y="82" width="40" height="26" rx="8" />
        <rect x="282" y="212" width="40" height="26" rx="8" />
      </g>
      <path d="M291 91 H313 M291 99 H304 M291 221 H311 M291 229 H301" stroke-opacity="0.65" />
    </g>

    <!-- invest-opt-engine: efficient frontier and tangent -->
    <g v-else-if="slug === 'invest-opt-engine'">
      <path d="M132 258 V72 M132 258 H326" stroke-opacity="0.35" />
      <path d="M132 72 l-4 7 M132 72 l4 7 M326 258 l-7 -4 M326 258 l-7 4" stroke-opacity="0.45" />
      <path d="M132 220 H310 M132 182 H310 M132 144 H310 M132 106 H310" stroke-opacity="0.12" stroke-width="1" />
      <path d="M148 240 C175 236 190 205 205 166 C222 120 250 98 304 90" />
      <path d="M170 200 L300 78" stroke-dasharray="4 7" stroke-opacity="0.45" />
      <path d="M205 166 V258" stroke-dasharray="3 6" stroke-opacity="0.3" />
      <circle cx="176" cy="222" r="4" fill="var(--accent-2)" fill-opacity="0.3" />
      <circle cx="244" cy="108" r="4" fill="var(--accent-2)" fill-opacity="0.3" />
      <circle cx="286" cy="92" r="3.5" fill="var(--accent-2)" fill-opacity="0.3" />
      <circle cx="205" cy="166" r="6" fill="var(--accent-2)" fill-opacity="0.4" />
      <circle cx="205" cy="166" r="2" fill="currentColor" stroke="none" />
    </g>

    <!-- agent-guard: shield, enforced gate and blocked path -->
    <g v-else-if="slug === 'agent-guard'">
      <path
        d="M214 56 L290 84 V164 C290 208 255 244 214 260 C173 244 138 208 138 164 V84 Z"
        fill="var(--accent-2)"
        fill-opacity="0.1"
      />
      <path d="M214 70 L276 93 V164 C276 199 248 229 214 244 C180 229 152 199 152 164 V93 Z" stroke-opacity="0.25" />
      <rect x="176" y="142" width="76" height="16" rx="8" fill="var(--accent-2)" fill-opacity="0.28" />
      <path d="M192 176 L207 191 L238 157" stroke-width="2.2" />
      <path d="M104 116 H138 M104 205 H138" stroke-opacity="0.45" />
      <g fill="var(--accent-2)" fill-opacity="0.16">
        <circle cx="104" cy="116" r="7" />
        <circle cx="104" cy="205" r="7" />
      </g>
      <path d="M290 185 H310 M310 174 V196" stroke-opacity="0.55" stroke-dasharray="4 5" />
      <path d="M310 185 H326" stroke-opacity="0.35" stroke-dasharray="2 7" />
      <circle cx="326" cy="185" r="3" fill="currentColor" stroke="none" opacity="0.4" />
    </g>

    <!-- ai-prod-bench: measured bars and latency curve -->
    <g v-else-if="slug === 'ai-prod-bench'">
      <rect
        x="118"
        y="72"
        width="200"
        height="176"
        rx="14"
        fill="var(--accent-2)"
        fill-opacity="0.05"
        stroke-opacity="0.3"
      />
      <path d="M136 110 H300 M136 142 H300 M136 174 H300 M136 206 H300" stroke-opacity="0.12" stroke-width="1" />
      <g fill="var(--accent-2)">
        <rect x="152" y="186" width="16" height="38" rx="4" fill-opacity="0.18" />
        <rect x="180" y="164" width="16" height="60" rx="4" fill-opacity="0.22" />
        <rect x="208" y="138" width="16" height="86" rx="4" fill-opacity="0.26" />
        <rect x="236" y="108" width="16" height="116" rx="4" fill-opacity="0.42" />
      </g>
      <path d="M146 214 L170 196 L198 180 L226 158 L264 124 L296 112" />
      <circle cx="170" cy="196" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="198" cy="180" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="226" cy="158" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="264" cy="124" r="3.5" fill="currentColor" stroke="none" />
      <path d="M291 107 L301 109 L295 117" />
    </g>

    <!-- militai-gateway: tools converge on one governed gate -->
    <g v-else-if="slug === 'militai-gateway'">
      <rect x="190" y="118" width="84" height="84" rx="20" fill="var(--accent-2)" fill-opacity="0.12" />
      <circle cx="232" cy="160" r="17" fill="var(--accent-2)" fill-opacity="0.22" />
      <path d="M232 147 V173 M219 160 H245" stroke-opacity="0.35" />
      <g fill="var(--accent-2)" fill-opacity="0.16">
        <circle cx="110" cy="86" r="9" />
        <circle cx="110" cy="160" r="9" />
        <circle cx="110" cy="234" r="9" />
      </g>
      <g fill="currentColor" stroke="none" opacity="0.55">
        <circle cx="110" cy="86" r="2" />
        <circle cx="110" cy="160" r="2" />
        <circle cx="110" cy="234" r="2" />
      </g>
      <path
        d="M119 90 C150 104 168 130 190 142 M119 160 H190 M119 230 C150 216 168 190 190 178"
        stroke-opacity="0.45"
      />
      <path d="M274 160 H310" />
      <path d="M300 150 L310 160 L300 170" />
      <path d="M288 190 H318 M296 198 V182 M306 198 V182 M316 198 V182" stroke-opacity="0.35" />
    </g>

    <!-- finetune-lab: layered network with a highlighted adapter loop -->
    <g v-else-if="slug === 'finetune-lab'">
      <path
        d="M130 110 L200 88 M130 110 L200 160 M130 110 L200 232 M130 160 L200 88 M130 160 L200 160 M130 160 L200 232 M130 210 L200 88 M130 210 L200 160 M130 210 L200 232 M200 88 L270 110 M200 88 L270 160 M200 88 L270 210 M200 160 L270 110 M200 160 L270 160 M200 160 L270 210 M200 232 L270 110 M200 232 L270 160 M200 232 L270 210"
        stroke-opacity="0.2"
      />
      <path d="M200 160 H270" stroke="var(--accent-2)" stroke-opacity="0.22" stroke-width="8" />
      <g fill="var(--accent-2)" fill-opacity="0.14">
        <circle cx="130" cy="110" r="9" />
        <circle cx="130" cy="160" r="9" />
        <circle cx="130" cy="210" r="9" />
        <circle cx="200" cy="88" r="9" />
        <circle cx="200" cy="232" r="9" />
        <circle cx="270" cy="110" r="9" />
        <circle cx="270" cy="210" r="9" />
      </g>
      <circle cx="200" cy="160" r="10" fill="var(--accent-2)" fill-opacity="0.42" />
      <circle cx="270" cy="160" r="10" fill="var(--accent-2)" fill-opacity="0.42" />
      <path d="M296 94 C332 128 332 192 296 226" stroke-opacity="0.45" />
      <path d="M296 226 L289 218 M296 226 L303 218" stroke-opacity="0.45" />
    </g>

    <!-- herbariaa-blog: open pages and a leaf sprig -->
    <g v-else-if="slug === 'herbariaa-blog'">
      <path d="M122 100 Q150 88 180 104 V236 Q150 220 122 232 Z" fill="var(--accent-2)" fill-opacity="0.1" />
      <path d="M180 104 Q210 88 238 100 V232 Q210 220 180 236 Z" fill="var(--accent-2)" fill-opacity="0.06" />
      <path d="M180 104 V236" stroke-opacity="0.4" />
      <path
        d="M138 126 Q154 120 166 128 M138 148 Q154 142 166 150 M138 170 Q154 164 166 172 M138 192 Q154 186 166 194"
        stroke-opacity="0.55"
      />
      <path d="M194 128 Q208 122 222 128 M194 150 Q208 144 222 150 M194 172 Q208 166 222 172" stroke-opacity="0.55" />
      <path d="M278 230 C282 190 286 140 292 96" stroke-opacity="0.5" />
      <path d="M292 96 C314 96 326 112 328 134 C306 136 294 122 292 96 Z" fill="var(--accent-2)" fill-opacity="0.14" />
      <path
        d="M284 148 C304 148 316 162 318 184 C298 186 286 172 284 148 Z"
        fill="var(--accent-2)"
        fill-opacity="0.1"
      />
    </g>

    <!-- Fallback for any project without a dedicated motif. -->
    <g v-else>
      <circle cx="218" cy="160" r="98" stroke-opacity="0.25" />
      <circle cx="250" cy="160" r="66" stroke-opacity="0.2" stroke-dasharray="4 7" />
    </g>
  </svg>
</template>
