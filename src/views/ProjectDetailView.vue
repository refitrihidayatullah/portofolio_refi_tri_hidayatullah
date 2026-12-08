<script setup>
import { ref, computed, watch, nextTick, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Github, ExternalLink, Folder, X, Maximize2,Lock 
} from 'lucide-vue-next'
import { projects, findProject, getImages, hasDetail } from '../data/project'

const route = useRoute()
const project = computed(() => findProject(route.params.slug))
const images = computed(() => getImages(project.value?.images))

// ====== Galeri ======
const index = ref(0)
const current = computed(() => images.value[index.value] ?? null)
const step = (d) => {
  const n = images.value.length
  if (n) index.value = (index.value + d + n) % n
}
watch(() => route.params.slug, () => {
  index.value = 0
  lightbox.value = false
})

// ====== Lightbox ======
const lightbox = ref(false)
const closeBtn = ref(null)
let lastFocused = null

function openLightbox() {
  lastFocused = document.activeElement
  lightbox.value = true
}
function closeLightbox() {
  lightbox.value = false
}
function onLightboxKey(e) {
  e.stopPropagation() // cegah tombol ← → navbar ikut bereaksi
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') step(-1)
  else if (e.key === 'ArrowRight') step(1)
}
watch(lightbox, async (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
  if (val) {
    await nextTick()
    closeBtn.value?.focus()
  } else {
    lastFocused?.focus?.()
  }
})
onUnmounted(() => {
  document.body.style.overflow = ''
})

// ====== Prev / Next (hanya project yang punya detail) ======
const withDetail = projects.filter(hasDetail)
const pos = computed(() => withDetail.findIndex((p) => p.slug === project.value?.slug))
const prev = computed(() => (withDetail.length > 1 && pos.value >= 0 ? withDetail[(pos.value - 1 + withDetail.length) % withDetail.length] : null))
const next = computed(() => (withDetail.length > 1 && pos.value >= 0 ? withDetail[(pos.value + 1) % withDetail.length] : null))
</script>

<template>
  <main class="mx-auto w-full max-w-6xl px-4 py-10">

    <!-- Tidak ditemukan -->
    <div v-if="!project" class="py-20 font-mono">
      <p class="text-sm text-slate-500">// 404</p>
      <h1 class="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Project not found.</h1>
      <RouterLink to="/project" class="mt-6 inline-flex items-center gap-2 text-sm text-yellow-700 hover:text-yellow-600 dark:text-yellow-400">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" /> Back to projects
      </RouterLink>
    </div>

    <template v-else>
      <!-- Kembali -->
      <RouterLink
        to="/project"
        class="inline-flex items-center gap-2 font-mono text-sm text-slate-600 transition hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:text-slate-400 dark:hover:text-yellow-400"
      >
        <ArrowLeft class="h-4 w-4" aria-hidden="true" /> cd ../projects
      </RouterLink>

      <!-- Header -->
      <header class="mt-6 max-w-3xl">
        <div class="flex items-center gap-3 font-mono text-xs text-slate-500">
          <span>{{ project.category }}</span>
          <span aria-hidden="true">/</span>
          <span>{{ project.year }}</span>
        </div>
        <h1 class="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {{ project.title }}
        </h1>
        <p class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{{ project.description }}</p>
      </header>

      <!-- Galeri -->
      <section class="mt-8" aria-label="Project screenshots">
        <div class="group relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-300 bg-slate-900 shadow-xl shadow-slate-900/10 dark:border-slate-800">
          <button
            v-if="current"
            type="button"
            class="block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-yellow-400"
            :aria-label="`Enlarge screenshot ${index + 1} of ${images.length}`"
            @click="openLightbox"
          >
            <img :src="current" :alt="`${project.title} screenshot ${index + 1}`" class="h-full w-full object-cover object-top" />
            <span class="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2 py-1 font-mono text-xs text-slate-100 opacity-0 transition group-hover:opacity-100" aria-hidden="true">
              <Maximize2 class="h-3.5 w-3.5" /> Enlarge
            </span>
          </button>

          <div v-else class="flex h-full w-full flex-col justify-center gap-1 p-8 font-mono text-sm text-slate-400">
            <span><span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~/projects</span>$ ls</span>
            <span class="flex items-center gap-2 text-slate-200">
              <Folder class="h-4 w-4 text-yellow-400" aria-hidden="true" /> {{ project.title }}/
            </span>
            <span class="text-slate-500"># screenshots coming soon</span>
          </div>

          <template v-if="images.length > 1">
            <button
              type="button"
              class="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
              aria-label="Previous screenshot"
              @click="step(-1)"
            >
              <ChevronLeft class="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
              aria-label="Next screenshot"
              @click="step(1)"
            >
              <ChevronRight class="h-5 w-5" aria-hidden="true" />
            </button>
            <span class="absolute left-3 top-3 rounded-md bg-slate-900/80 px-2 py-0.5 font-mono text-xs text-slate-100">
              {{ index + 1 }} / {{ images.length }}
            </span>
          </template>
        </div>

        <!-- Thumbnail strip -->
        <ul v-if="images.length > 1" class="mt-3 flex gap-3 overflow-x-auto pb-1">
          <li v-for="(src, i) in images" :key="src" class="shrink-0">
            <button
              type="button"
              class="block h-16 w-28 overflow-hidden rounded-lg border-2 bg-slate-900 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 sm:h-20 sm:w-36"
              :class="i === index ? 'border-yellow-500 dark:border-yellow-400' : 'border-transparent opacity-60 hover:opacity-100'"
              :aria-label="`Show screenshot ${i + 1}`"
              :aria-current="i === index"
              @click="index = i"
            >
              <img :src="src" alt="" class="h-full w-full object-cover object-top" />
            </button>
          </li>
        </ul>
      </section>

      <!-- Konten + sidebar -->
      <div class="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

        <!-- Deskripsi -->
        <div class="min-w-0 space-y-10 lg:col-span-8">
          <section v-for="d in project.details" :key="d.heading">
            <h2 class="mb-3 font-mono text-sm tracking-widest text-slate-500">// {{ d.heading.toLowerCase() }}</h2>
            <p v-if="d.text" class="text-base leading-relaxed text-slate-700 dark:text-slate-300">{{ d.text }}</p>
            <ul
              v-if="d.points"
              class="list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 marker:text-yellow-500 dark:text-slate-300"
            >
              <li v-for="pt in d.points" :key="pt">{{ pt }}</li>
            </ul>
          </section>
        </div>

        <!-- Sidebar -->
        <aside class="min-w-0 lg:col-span-4">
          <div class="space-y-6 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur lg:sticky lg:top-6 dark:border-slate-800 dark:bg-slate-900/80">
            <div v-if="project.role">
              <div class="font-mono text-xs text-slate-500">Role</div>
              <p class="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">{{ project.role }}</p>
            </div>

            <div>
              <div class="font-mono text-xs text-slate-500">Tech stack</div>
              <ul class="mt-2 flex flex-wrap gap-1.5">
                <li
                  v-for="t in project.tags"
                  :key="t"
                  class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {{ t }}
                </li>
              </ul>
            </div>

            <div v-if="project.demo || project.repo || project.isPrivate" class="flex flex-col gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
              <a
                v-if="project.demo"
                :href="project.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 dark:bg-yellow-400 dark:text-slate-900 dark:hover:bg-yellow-300"
              >
                <ExternalLink class="h-4 w-4" aria-hidden="true" /> Live demo
              </a>
              <a
                v-if="project.repo"
                :href="project.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
              >
                <Github class="h-4 w-4" aria-hidden="true" /> Source code
              </a>
              <p
                v-if="project.isPrivate"
                class="inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 px-5 py-2.5 text-sm text-slate-500 dark:border-slate-700"
              >
                <Lock class="h-4 w-4" aria-hidden="true" /> Source code is private
              </p>
            </div>
          </div>
        </aside>
      </div>

      <!-- Prev / Next -->
      <nav v-if="prev && next" class="mt-16 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800" aria-label="Other case studies">
        <RouterLink
          :to="`/project/${prev.slug}`"
          class="group rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500"><ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" /> Previous</span>
          <span class="mt-1 block text-sm font-bold text-slate-800 group-hover:text-yellow-600 dark:text-slate-100 dark:group-hover:text-yellow-400">{{ prev.title }}</span>
        </RouterLink>
        <RouterLink
          :to="`/project/${next.slug}`"
          class="group rounded-2xl border border-slate-200 bg-white/80 p-5 text-right transition hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600"
        >
          <span class="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">Next <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" /></span>
          <span class="mt-1 block text-sm font-bold text-slate-800 group-hover:text-yellow-600 dark:text-slate-100 dark:group-hover:text-yellow-400">{{ next.title }}</span>
        </RouterLink>
      </nav>
    </template>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="lightbox && current"
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          :aria-label="`${project.title} screenshot ${index + 1} of ${images.length}`"
          @click.self="closeLightbox"
          @keydown="onLightboxKey"
        >
          <figure class="relative max-h-full max-w-6xl">
            <img :src="current" :alt="`${project.title} screenshot ${index + 1}`" class="max-h-[80svh] w-auto max-w-full rounded-xl border border-slate-700 shadow-2xl" />

            <button
              ref="closeBtn"
              type="button"
              class="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-slate-900 shadow-lg transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:-right-3 sm:-top-3"
              aria-label="Close preview"
              @click="closeLightbox"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>

            <template v-if="images.length > 1">
              <button type="button" class="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400" aria-label="Previous screenshot" @click="step(-1)">
                <ChevronLeft class="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" class="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-900/70 text-white hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400" aria-label="Next screenshot" @click="step(1)">
                <ChevronRight class="h-5 w-5" aria-hidden="true" />
              </button>
            </template>

            <figcaption class="mt-3 text-center font-mono text-xs text-slate-300">
              {{ project.title }} · {{ index + 1 }} / {{ images.length }}
            </figcaption>
          </figure>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>