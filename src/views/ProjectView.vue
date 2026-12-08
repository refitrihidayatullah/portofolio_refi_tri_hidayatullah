<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Github, ExternalLink, Folder, ArrowRight, Images, Lock  } from 'lucide-vue-next'
import { projects, getImage, getImages, hasDetail } from '../data/project'

// ====== Filter ======
const categories = ['All', ...new Set(projects.map((p) => p.category))]
const active = ref('All')

const filtered = computed(() =>
  active.value === 'All' ? projects : projects.filter((p) => p.category === active.value),
)
const countOf = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

// Jika gambar gagal dimuat, tandai agar placeholder tampil
const broken = ref({})
const cover = (p) => (broken.value[p.slug] ? null : getImage(p.images?.[0]))
const photoCount = (p) => getImages(p.images).length
</script>

<template>
  <main class="mx-auto w-full max-w-6xl px-4 py-10">

    <!-- Header -->
    <header class="max-w-2xl">
      <div class="mb-2 font-mono text-xs tracking-widest text-slate-500">// projects</div>
      <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
        Selected <span class="text-yellow-600 dark:text-yellow-400">work.</span>
      </h1>
      <p class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
        A few things I’ve built, from backend services to user interfaces. Each one focuses on clean structure and
        reliable behavior.
      </p>
    </header>

    <!-- Filter -->
    <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      <button
        v-for="c in categories"
        :key="c"
        type="button"
        :aria-pressed="active === c"
        class="rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 sm:text-sm"
        :class="
          active === c
            ? 'border-yellow-500 bg-yellow-400 text-slate-900 dark:border-yellow-400'
            : 'border-slate-300 bg-white/80 text-slate-700 hover:border-yellow-500 hover:text-yellow-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-yellow-400 dark:hover:text-yellow-400'
        "
        @click="active = c"
      >
        {{ c }} <span class="opacity-60">({{ countOf(c) }})</span>
      </button>
    </div>

    <!-- Grid -->
    <ul class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="p in filtered"
        :key="p.slug"
        class="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm backdrop-blur transition hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600"
        :class="p.featured && active === 'All' ? 'md:col-span-2 lg:col-span-2' : ''"
      >
        <!-- Thumbnail (klik → halaman detail bila ada) -->
        <component
          :is="hasDetail(p) ? RouterLink : 'div'"
          v-bind="hasDetail(p) ? { to: `/project/${p.slug}`, 'aria-label': `View case study: ${p.title}` } : {}"
          class="relative block aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-yellow-400 dark:border-slate-800"
        >
          <img
            v-if="cover(p)"
            :src="cover(p)"
            :alt="`Screenshot of ${p.title}`"
            loading="lazy"
            class="h-full w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.03]"
            @error="broken[p.slug] = true"
          />

          <!-- Placeholder bergaya terminal -->
          <div v-else class="flex h-full w-full flex-col justify-center gap-1 p-6 font-mono text-xs text-slate-400 sm:text-sm">
            <span><span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~/projects</span>$ ls</span>
            <span class="flex items-center gap-2 text-slate-200">
              <Folder class="h-4 w-4 text-yellow-400" aria-hidden="true" /> {{ p.title }}/
            </span>
            <span class="text-slate-500"># screenshot coming soon</span>
          </div>

          <span
            v-if="p.featured"
            class="absolute left-3 top-3 rounded-md bg-yellow-400 px-2 py-0.5 text-xs font-semibold text-slate-900"
          >
            Featured
          </span>

          <span
            v-if="photoCount(p) > 1"
            class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2 py-1 font-mono text-xs text-slate-100"
          >
            <Images class="h-3.5 w-3.5" aria-hidden="true" /> {{ photoCount(p) }}
          </span>
        </component>

        <!-- Isi -->
        <div class="flex flex-1 flex-col p-6">
          <div class="flex items-center justify-between gap-3 font-mono text-xs text-slate-500">
            <span>{{ p.category }}</span>
            <span>{{ p.year }}</span>
          </div>

          <h2 class="mt-2 text-lg font-bold text-slate-800 dark:text-slate-100">{{ p.title }}</h2>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{{ p.description }}</p>

          <ul class="mt-4 flex flex-wrap gap-1.5">
            <li
              v-for="t in p.tags"
              :key="t"
              class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {{ t }}
            </li>
          </ul>

          <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-sm font-medium dark:border-slate-800">
            <RouterLink
              v-if="hasDetail(p)"
              :to="`/project/${p.slug}`"
              class="inline-flex items-center gap-1.5 text-yellow-700 transition hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:text-yellow-400 dark:hover:text-yellow-300"
            >
              Detail Project <ArrowRight class="h-4 w-4" aria-hidden="true" />
              <span class="sr-only">for {{ p.title }}</span>
            </RouterLink>
            <a
              v-if="p.repo"
              :href="p.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-slate-700 transition hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:text-slate-300 dark:hover:text-yellow-400"
            >
              <Github class="h-4 w-4" aria-hidden="true" /> Source
              <span class="sr-only">code for {{ p.title }}</span>
            </a>
            <span
            v-else-if="p.isPrivate"
            class="inline-flex items-center gap-1.5 text-slate-500"
            title="Source code is private"
            >
            <Lock class="h-4 w-4" aria-hidden="true" /> Private
            </span>
            <a
              v-if="p.demo"
              :href="p.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-slate-700 transition hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:text-slate-300 dark:hover:text-yellow-400"
            >
              <ExternalLink class="h-4 w-4" aria-hidden="true" /> Live demo
              <span class="sr-only">of {{ p.title }}</span>
            </a>
          </div>
        </div>
      </li>
    </ul>

    <p v-if="!filtered.length" class="mt-10 font-mono text-sm text-slate-500">
      No projects in this category yet.
    </p>
  </main>
</template>