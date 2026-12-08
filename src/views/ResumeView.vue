<script setup>
import { ref, watch, nextTick, onUnmounted } from 'vue'
import { Download, MapPin, Mail, Github, Linkedin, Eye, ExternalLink, X } from 'lucide-vue-next'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const CV_URL = `${import.meta.env.BASE_URL}cv_refi_tri_hidayatullah.pdf`

const profile = {
  name: 'Refi Tri Hidayatullah',
  role: 'Software Engineer',
  location: 'Jember, Indonesia',
  email: 'refitrihidayatullah19@gmail.com',
  github: { label: 'github.com/refi-tri-hidayatullah', href: 'https://github.com/refitrihidayatullah' },
  linkedin: { label: 'linkedin.com/in/refi-tri-hidayatullah', href: 'https://www.linkedin.com/in/refi-tri-hidayatullah-98b4861b3' },
  summary:
    'Fullstack engineer with a focus on clean architecture and reliable backend systems. I build web applications from database design to user interface, using Laravel, Vue.js, Golang and Node.js.',
}

const experience = [
  {
    role: 'Fullstack Developer',
    company: 'Diskominfo Kab.Mojokerto',
    period: '2025 — Present',
    location: 'Mojokerto, ID',
    points: [
      'Built and maintained internal web applications using Laravel and Vue.js.',
      'Designed REST APIs and database schemas that serve multiple modules.',
      'Improved page load and query performance through indexing and caching.',
      'Developed responsive user interfaces with Vue.js and Tailwind CSS.',
    ],
    stack: ['Laravel', 'Vue.js','Golang', 'MySQL', 'Docker'],
  },
  {
    role: 'Junior Web Developer',
    company: 'CV NATUSI',
    period: '2024 — 2025',
    location: 'Mojokerto, ID',
    points: [
      'Developed and maintained an outpatient EMR system with integrated BPJS modules and automated reporting',
      'Conducted user requirements analysis for an Emergency Department (IGD) system and designed, implemented, and maintained the application based on functional specifications',
    ],
    stack: ['Laravel', 'Codeigniter', 'Jquery'],
  },
  {
    role: 'Staff IT',
    company: 'BUMNU Grosir Jember',
    period: '2022 — 2023',
    location: 'Mojokerto, ID',
    points: [
      'Performed hardware and software maintenance to ensure system reliability and performance.',
      'Provided technical support and troubleshooting assistance to employees',
    ],
    stack: ['Hardware', 'Software', 'Jaringan'],
  },
]

const education = [
  {
    degree: 'Bachelor of Computer Science',
    school: 'Politeknik Negeri Jember',
    period: '2017 — 2021',
    note: 'Focus on software engineering and databases.',
  },
]

const certifications = [
  { name: 'Fundamental of Assistant Web Developer - DEX - Jawa Timur Digital Talent Academy', issuer: 'Issuer', year: 2026,file: 'certificates/Sertifikat_REFI_TRI_HIDAYATULLAH_Fundamental-of-Assistant-Web-Developer-DEX-Jawa-Timur.pdf',preview: 'certificates/Sertifikat_REFI_TRI_HIDAYATULLAH_Fundamental-of-Assistant-Web-Developer-DEX-Jawa-Timur.png'  },
  { name: 'Intermediate Assistant Web Developer - DEX - Jawa Timur Digital Talent Academy', issuer: 'Issuer', year: 2026,file: 'certificates/Sertifikat_REFI_TRI_HIDAYATULLAH_Intermediate-Assistant-Web-Developer-DEX-Jawa-Timur.pdf', preview: 'certificates/Sertifikat_REFI_TRI_HIDAYATULLAH_Intermediate-Assistant-Web-Developer-DEX-Jawa-Timur.png' },
  { name: 'Memulai Pemrograman dengan Dart - Dicoding', issuer: 'Issuer', year: 2026,file: 'certificates/sertifikat_course_dart.pdf', preview: 'certificates/sertifikat_course_dart.png' },
]

const skillGroups = [
  { category: 'Frontend', skills: ['Vue.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', skills: ['Laravel', 'PHP', 'Node.js', 'REST API'] },
  { category: 'Database & Tools', skills: ['MySQL', 'PostgreSQL', 'Git', 'Linux', 'Docker'] },
]

  // ====== Preview sertifikat ======
  const cert = ref(null)
  const previewFailed = ref(false)
  const closeBtn = ref(null)
  let lastFocused = null

  function openCert(c) {
    lastFocused = document.activeElement
    previewFailed.value = false
    cert.value = c
  }
  function closeCert() {
    cert.value = null
  }
  function onDialogKey(e) {
    e.stopPropagation() // cegah tombol ← → Enter navbar ikut bereaksi
    if (e.key === 'Escape') closeCert()
  }

  watch(cert, async (val) => {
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
</script>

<template>
  <main class="mx-auto w-full max-w-4xl px-4 py-10">

    <!-- Header -->
    <header class="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div class="min-w-0">
        <div class="mb-2 font-mono text-xs tracking-widest text-slate-500">// resume</div>
        <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {{ profile.name }}
        </h1>
        <p class="mt-2 text-base font-semibold text-yellow-600 sm:text-lg dark:text-yellow-400">
          {{ profile.role }}
        </p>

        <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          <li class="inline-flex items-center gap-1.5">
            <MapPin class="h-4 w-4" aria-hidden="true" /> {{ profile.location }}
          </li>
          <li>
            <a :href="`mailto:${profile.email}`" class="inline-flex items-center gap-1.5 transition hover:text-yellow-600 dark:hover:text-yellow-400">
              <Mail class="h-4 w-4" aria-hidden="true" /> {{ profile.email }}
            </a>
          </li>
          <li>
            <a :href="profile.github.href" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 transition hover:text-yellow-600 dark:hover:text-yellow-400">
              <Github class="h-4 w-4" aria-hidden="true" /> {{ profile.github.label }}
            </a>
          </li>
          <li>
            <a :href="profile.linkedin.href" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 transition hover:text-yellow-600 dark:hover:text-yellow-400">
              <Linkedin class="h-4 w-4" aria-hidden="true" /> {{ profile.linkedin.label }}
            </a>
          </li>
        </ul>
      </div>

      <div class="flex shrink-0 flex-wrap gap-3">
        <a
          :href="CV_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
        >
          <Eye class="h-4 w-4" aria-hidden="true" />
          View CV
        </a>
        <a
          :href="CV_URL"
          download="cv_refi_tri_hidayatullah.pdf"
          class="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 dark:bg-yellow-400 dark:text-slate-900 dark:hover:bg-yellow-300"
        >
          <Download class="h-4 w-4" aria-hidden="true" />
          Download CV
        </a>
      </div>
    </header>

    <!-- Summary -->
    <p class="mt-8 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
      {{ profile.summary }}
    </p>

    <!-- Experience -->
    <section class="mt-14" aria-labelledby="exp-title">
      <h2 id="exp-title" class="mb-6 font-mono text-sm tracking-widest text-slate-500">// experience</h2>

      <ol class="relative ml-2 space-y-8 border-l border-slate-300 dark:border-slate-700">
        <li v-for="job in experience" :key="job.company + job.period" class="relative pl-8">
          <span
            class="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-yellow-500 bg-white dark:border-yellow-400 dark:bg-slate-950"
            aria-hidden="true"
          ></span>

          <div class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600">
            <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">{{ job.role }}</h3>
              <span class="font-mono text-xs text-slate-500">{{ job.period }}</span>
            </div>
            <p class="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              {{ job.company }} <span class="text-slate-400 dark:text-slate-600">/</span> {{ job.location }}
            </p>

            <ul class="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 marker:text-yellow-500 dark:text-slate-400">
              <li v-for="p in job.points" :key="p">{{ p }}</li>
            </ul>

            <ul class="mt-4 flex flex-wrap gap-1.5">
              <li
                v-for="s in job.stack"
                :key="s"
                class="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {{ s }}
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </section>

    <!-- Education + Certifications -->
    <div class="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
      <section aria-labelledby="edu-title">
        <h2 id="edu-title" class="mb-4 font-mono text-sm tracking-widest text-slate-500">// education</h2>
        <ul class="space-y-4">
          <li
            v-for="e in education"
            :key="e.school"
            class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
          >
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-100">{{ e.degree }}</h3>
            <p class="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{{ e.school }}</p>
            <p class="mt-1 font-mono text-xs text-slate-500">{{ e.period }}</p>
            <p v-if="e.note" class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{{ e.note }}</p>
          </li>
        </ul>
      </section>

      <section v-if="certifications.length" aria-labelledby="cert-title">
        <h2 id="cert-title" class="mb-4 font-mono text-sm tracking-widest text-slate-500">// certifications</h2>
        <ul class="space-y-4">
          <li
            v-for="c in certifications"
            :key="c.name"
            class="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
          >
            <h3 class="text-base font-bold text-slate-800 dark:text-slate-100">{{ c.name }}</h3>
            <p class="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{{ c.issuer }}</p>
            <p class="mt-1 font-mono text-xs text-slate-500">{{ c.year }}</p>
            <div v-if="c.file" class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 transition hover:border-yellow-500 hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-yellow-400 dark:hover:text-yellow-400"
                @click="openCert(c)"
              >
                <Eye class="h-4 w-4" aria-hidden="true" /> Preview
                <span class="sr-only">{{ c.name }}</span>
              </button>
              <a
                :href="asset(c.file)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-slate-600 transition hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:text-slate-400 dark:hover:text-yellow-400"
              >
                <ExternalLink class="h-4 w-4" aria-hidden="true" /> PDF
                <span class="sr-only">of {{ c.name }}</span>
              </a>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <!-- Skills ringkas -->
    <section class="mt-14" aria-labelledby="skill-title">
      <h2 id="skill-title" class="mb-4 font-mono text-sm tracking-widest text-slate-500">// skills</h2>
      <dl class="space-y-3">
        <div v-for="g in skillGroups" :key="g.category" class="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <dt class="w-40 shrink-0 text-sm font-semibold text-slate-700 dark:text-slate-300">{{ g.category }}</dt>
          <dd class="text-sm text-slate-600 dark:text-slate-400">{{ g.skills.join(', ') }}</dd>
        </div>
      </dl>
    </section>


    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="cert"
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          :aria-label="`${cert.name} certificate`"
          @click.self="closeCert"
          @keydown="onDialogKey"
        >
          <div class="relative flex max-h-full w-full max-w-4xl flex-col">
            <button
              ref="closeBtn"
              type="button"
              class="absolute -right-2 -top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-slate-900 shadow-lg transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:-right-3 sm:-top-3"
              aria-label="Close preview"
              @click="closeCert"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>

            <div class="overflow-auto rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
              <img
                v-if="cert.preview && !previewFailed"
                :src="asset(cert.preview)"
                :alt="`${cert.name} certificate`"
                class="mx-auto block max-h-[75svh] w-auto max-w-full"
                @error="previewFailed = true"
              />
              <template v-else>
                <iframe
                  :src="`${asset(cert.file)}#toolbar=0&view=FitH`"
                  :title="`${cert.name} certificate`"
                  class="hidden h-[75svh] w-full bg-white sm:block"
                ></iframe>
                <p class="p-8 text-center text-sm text-slate-300 sm:hidden">
                  Preview isn’t available on this device. Use “Open PDF” below.
                </p>
              </template>
            </div>

            <div class="mt-3 flex items-center justify-between gap-3">
              <p class="min-w-0 truncate font-mono text-xs text-slate-300">{{ cert.name }} · {{ cert.issuer }}</p>
              <a
                :href="asset(cert.file)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-yellow-400 px-3 py-1.5 text-sm font-medium text-slate-900 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ExternalLink class="h-4 w-4" aria-hidden="true" /> Open PDF
              </a>
            </div>
          </div>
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