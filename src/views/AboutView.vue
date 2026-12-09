<script setup>
import { Terminal} from 'lucide-vue-next'
import { ref, nextTick, onMounted, onUnmounted } from 'vue'

const input = ref('')
const bodyEl = ref(null)
const inputEl = ref(null)
const cmdHistory = []
const words = ['_Visitor','_Recruiter','_Developer'] 
const displayedText = ref('')
let historyIdx = 0


let wordIndex = 0
let charIndex = 0
let isDeleting = false
let timeoutId = null


const lines = ref([
  { cmd: 'help', out: ["Type a command below. Try 'help'."] },
])

const commands = {
  help: () => ['Available: help, whoami, skills, contact, clear'],
  whoami: () => ['Refi Tri Hidayatullah — Fullstack Software Engineer'],
  skills: () => skillGroups.map(g => `${g.category}: ${g.skills.join(', ')}`),
  contact: () => ['email : refitrihidayatullah19@gmail.com', 'github: github.com/refi-tri-hidayatullah'],
}

function run() {
  const raw = input.value.trim()
  if (!raw) return
  const key = raw.toLowerCase()

  if (key === 'clear') {
    lines.value = []
  } else {
    const fn = commands[key]
    lines.value.push({
      cmd: raw,
      out: fn ? fn() : [`command not found: ${raw}. Type 'help'.`],
    })
  }

  cmdHistory.push(raw)
  historyIdx = cmdHistory.length
  input.value = ''
  nextTick(() => { bodyEl.value.scrollTop = bodyEl.value.scrollHeight })
}

function recall(dir) {
  historyIdx = Math.min(Math.max(historyIdx + dir, 0), cmdHistory.length)
  input.value = cmdHistory[historyIdx] ?? ''
}

const skillGroups = [
  { category: 'FRONTEND', skills: ['Vue.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'] },
  { category: 'BACKEND', skills: ['Laravel', 'PHP', 'Node.js', 'Golang', 'REST API'] },
  { category: 'DATABASE & TOOLS', skills: ['MySQL', 'PostgreSQL', 'Git', 'Linux', 'Docker','Github|Gitlab'] }
]

const typeEffect = ()=>{
    const currentWord = words[wordIndex]
    if (isDeleting) {
      // Proses menghapus huruf
      displayedText.value = currentWord.substring(0, charIndex - 1)
      charIndex--
    } else {
      // Proses mengetik huruf
      displayedText.value = currentWord.substring(0, charIndex + 1)
      charIndex++
    }

    // Kecepatan ketik vs kecepatan hapus (hapus biasanya lebih cepat)
    let speed = isDeleting ? 75 : 150

    if (!isDeleting && charIndex === currentWord.length) {
      // Jika kata sudah selesai diketik, jeda 2 detik sebelum mulai menghapus
      speed = 2000
      isDeleting = true
    } else if (isDeleting && charIndex === 0) {
      // Jika kata sudah habis terhapus, pindah ke kata berikutnya & jeda 0.5 detik
      isDeleting = false
      wordIndex = (wordIndex + 1) % words.length
      speed = 500
    }

    timeoutId = setTimeout(typeEffect, speed)
}

  onMounted(() => {
    typeEffect()
  })

  // Bersihkan timer jika komponen ditutup agar tidak terjadi memory leak
  onUnmounted(() => {
    clearTimeout(timeoutId)
  })
</script>

<template>
  <!-- <main class="flex min-h-[calc(100vh-7rem)] w-full items-center justify-center py-6"> -->
    <main class="flex min-h-[calc(100svh-7rem)] w-full items-center justify-center px-4 py-6">
    
    <!-- Grid Utama: 1 kolom di HP, 12 kolom di layar >= lg agar proporsi kiri (5 kolom) & kanan (7 kolom) sangat pas -->
    <div class="grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      
      <!-- SISI KIRI (5 Kolom): TANPA KOTAK — Nama Besar, Role Fullstack, & Kotak-Kotak Skill Set -->
      <!-- <div class="flex flex-col justify-center space-y-6 lg:col-span-5"> -->
        <div class="flex min-w-0 flex-col justify-center space-y-6 lg:col-span-5">
        

        <!-- 1. Nama  -->
        <div>
          <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Refi Tri <br />
            <span class="text-yellow-600 dark:text-yellow-400">Hidayatullah</span>
          </h1>

          <!-- 2. Penjelasan Pekerjaan (Fullstack) -->
          <p class="mt-3 text-base font-semibold text-slate-700 sm:text-lg dark:text-slate-300">
            Software Engineer
          </p>
          <p class="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            I build modern web applications with a focus on clean architecture,
            intuitive interfaces, and reliable backend systems.
          </p>
          <div class="flex gap-3 pt-2">
            <a href="/project" class="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-yellow-400 dark:text-slate-900 dark:hover:bg-yellow-300">
              View Projects
            </a>
            <a href="/contact" class="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-500 dark:border-slate-700 dark:text-slate-200">
              Contact
            </a>
          </div>
        </div>

        <!-- 3. Kotak-Kotak Skill Set di Bawahnya -->
        <div class="pt-2">
        <div class="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
          // tech_stack
        </div>
           <div class="space-y-4">
      <div v-for="group in skillGroups" :key="group.category">
        <!-- Judul Kategori -->
        <h3 class="mb-2 text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-400">
          {{ group.category }}
        </h3>

        <!-- Daftar Badge Skills -->
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(skill, i) in group.skills"
            :key="skill"
            class="skill-badge cursor-default rounded-lg border border-slate-300 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-yellow-500 hover:text-yellow-600 sm:text-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-yellow-400 dark:hover:text-yellow-400"
            :style="{ animationDelay: `${i * 60}ms` }"
          >
            {{ skill }}
          </span>
        </div>
      </div>
      </div>
        </div>

      </div>

      <!-- SISI KANAN (7 Kolom): Kotak Sambutan & Jendela Terminal -->
      <!-- <div class="flex flex-col gap-6 lg:col-span-7"> -->
        <div class="flex min-w-0 flex-col gap-6 lg:col-span-7">
        
        <!-- KOTAK KANAN ATAS: Selamat Datang -->
        <div class="rounded-2xl border border-slate-200 bg-white/80 p-7 shadow-sm backdrop-blur transition hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600">
          <div class="mb-1.5 text-xs font-medium uppercase tracking-widest text-slate-400">
            // SYSTEM_GREETING
          </div>
          <h2 class="text-xl font-bold text-slate-800 sm:text-2xl dark:text-slate-100">
            Hello 
            <span class="text-yellow-600 dark:text-yellow-400">
              {{ displayedText }}<span class="animate-pulse font-normal text-slate-800 dark:text-slate-100">|</span>
            </span>.
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
           Use <kbd class="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs dark:border-slate-700 dark:bg-slate-800">←</kbd> <kbd class="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs dark:border-slate-700 dark:bg-slate-800">→</kbd> and <kbd class="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 text-xs dark:border-slate-700 dark:bg-slate-800">Enter</kbd> on the navbar to switch pages, or try the terminal below.
          </p>
        </div>

        <!-- KOTAK KANAN BAWAH: Jendela Terminal -->
        <div class="flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-slate-900 text-slate-200 shadow-md dark:border-slate-800 dark:bg-slate-950">
          
          <!-- Title Bar Window Terminal -->
          <div class="flex items-center justify-between border-b border-slate-800 bg-slate-800/80 px-5 py-3">
            <div class="flex items-center gap-2">
              <span class="h-3 w-3 rounded-full bg-rose-500"></span>
              <span class="h-3 w-3 rounded-full bg-amber-400"></span>
              <span class="h-3 w-3 rounded-full bg-emerald-500"></span>
            </div>
            <div class="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
              <Terminal class="h-3.5 w-3.5" />
              <span>bash — root@refi:~</span>
            </div>
            <div class="hidden w-10 sm:block"></div>
          </div>

          <!-- Isi / Body Terminal -->
          <div
              ref="bodyEl"
              class="max-h-72 flex-1 space-y-3 overflow-y-auto p-4 font-mono text-base sm:p-6 sm:text-sm"
              @click="inputEl.focus()"
            >
              <div v-for="(l, i) in lines" :key="i">
                <div>
                  <span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~</span>$
                  <span class="text-slate-100">{{ l.cmd }}</span>
                </div>
                <div v-for="(o, j) in l.out" :key="j" class="whitespace-pre-wrap break-words pl-3 text-slate-300">{{ o }}</div>
              </div>

              <label class="flex items-center gap-2">
                <span class="shrink-0">
                  <span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~</span>$
                </span>
                <input
                  ref="inputEl"
                  v-model="input"
                  type="text"
                  autocomplete="off"
                  spellcheck="false"
                  aria-label="Terminal command input"
                  class="min-w-0 w-full bg-transparent text-base text-slate-100 caret-yellow-400 outline-none sm:text-sm"
                  @keydown.stop
                  @keydown.enter="run"
                  @keydown.up.prevent="recall(-1)"
                  @keydown.down.prevent="recall(1)"
                />
              </label>
            </div>

        </div>

      </div>

    </div>
  </main>
</template>
<style scoped>
.skill-badge {
  opacity: 0;
  animation: fadeUp 0.4s ease-out forwards;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .skill-badge { animation: none; opacity: 1; }
}
</style>
