<script setup>
import { ref, reactive, computed } from 'vue'
import { Terminal, Mail, Github, Linkedin, MapPin, Copy, Check, Send } from 'lucide-vue-next'
import TurnstileWidget from '@/components/TurnstileWidget.vue'

// const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyW-ASM3S7lg1F_IH2CvQxTK-nYLk-EqI4g4dPMvk23c6m8eg4jNBxCH_8-J641GS69/exec'
// ====== GANTI DATA INI ======
const EMAIL = 'refitrihidayatullah19@gmail.com'
const channels = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, copy: true },
  { label: 'GitHub', value: 'github.com/refi-tri-hidayatullah', href: 'https://github.com/refitrihidayatullah', icon: Github },
  { label: 'LinkedIn', value: 'linkedin.com/in/refi-tri-hidayatullah', href: 'https://www.linkedin.com/in/refi-tri-hidayatullah-98b4861b3', icon: Linkedin },
  { label: 'Location', value: 'Jember, Indonesia (UTC+7)', icon: MapPin },
]

// ====== Salin email ======
const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    /* clipboard tidak tersedia */
  }
}

// ====== Form ======
const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const status = ref('idle') // idle | sending | sent | error
const MAX = 600
const remaining = computed(() => MAX - form.message.length)
const turnstileToken = ref('')
const turnstileRef = ref(null)
const website = ref('')
const formError = ref('')
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY

function validate() {
  errors.name = form.name.trim() ? '' : 'Name is required.'
  errors.email = /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Enter a valid email address.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Message must be at least 10 characters.'
  return !errors.name && !errors.email && !errors.message
}

function onTurnstileSuccess(token) {
  turnstileToken.value = token
  formError.value = ''
}

function onTurnstileExpired() {
  turnstileToken.value = ''
}

function onTurnstileError() {
  turnstileToken.value = ''
  formError.value = 'Verification unavailable. Please retry.'
}


async function submit() {
  if (!validate()) return

  if (!turnstileToken.value) {
    status.value = 'error'
    formError.value = 'Please complete verification.'
    return
  }

  status.value = 'sending'
  formError.value = ''

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        turnstileToken: turnstileToken.value,
        website: website.value,
      }),
    })

    const result = await response.json()

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Failed to send.')
    }

    status.value = 'sent'

    form.name = ''
    form.email = ''
    form.message = ''

    website.value = ''
    turnstileToken.value = ''

    turnstileRef.value?.reset()

  } catch (error) {
    console.error('Contact form error:', error)

    formError.value = error.message ||
      'Unable to send message. Please try again.'

    status.value = 'error'

    // Token hanya dapat digunakan sekali.
    // Buat token baru untuk percobaan berikutnya.
    turnstileToken.value = ''
    turnstileRef.value?.reset()
  }
}



const inputBase =
  'w-full rounded-lg border bg-slate-800/60 px-3.5 py-2.5 font-mono text-base text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 sm:text-sm'
</script>

<template>
  <main class="flex min-h-[calc(100svh-7rem)] w-full items-center justify-center px-4 py-6">
    <div class="grid w-full max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">

      <!-- KIRI: Intro + kanal kontak -->
      <div class="min-w-0 space-y-8 lg:col-span-5">
        <div>
          <div class="mb-2 font-mono text-xs tracking-widest text-slate-500">// contact</div>
          <h1 class="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Let’s build <br />
            <span class="text-yellow-600 dark:text-yellow-400">something solid.</span>
          </h1>
          <p class="mt-4 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Have a project, a role, or a question? Send a message and I’ll reply within one to two business days.
          </p>
        </div>

        <!-- Daftar kanal -->
        <ul class="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white/80 shadow-sm backdrop-blur dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/80">
          <li v-for="c in channels" :key="c.label" class="flex items-center gap-4 px-5 py-4">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <component :is="c.icon" class="h-4 w-4" aria-hidden="true" />
            </span>

            <div class="min-w-0 flex-1">
              <div class="text-xs text-slate-500">{{ c.label }}</div>
              <a
                v-if="c.href"
                :href="c.href"
                :target="c.href.startsWith('http') ? '_blank' : undefined"
                rel="noopener noreferrer"
                class="block truncate text-sm font-medium text-slate-800 transition hover:text-yellow-600 dark:text-slate-100 dark:hover:text-yellow-400"
              >
                {{ c.value }}
              </a>
              <span v-else class="block truncate text-sm font-medium text-slate-800 dark:text-slate-100">{{ c.value }}</span>
            </div>

            <button
              v-if="c.copy"
              type="button"
              class="shrink-0 rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 dark:hover:bg-slate-800 dark:hover:text-white"
              :aria-label="copied ? 'Email copied' : 'Copy email address'"
              @click="copyEmail"
            >
              <Check v-if="copied" class="h-4 w-4 text-emerald-500" />
              <Copy v-else class="h-4 w-4" />
            </button>
          </li>
        </ul>
      </div>

      <!-- KANAN: Form bergaya terminal -->
      <div class="min-w-0 lg:col-span-7">
        <div class="overflow-hidden rounded-2xl border border-slate-300 bg-slate-900 text-slate-200 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950">

          <!-- Title bar -->
          <div class="flex items-center justify-between border-b border-slate-800 bg-slate-800/80 px-5 py-3">
            <div class="flex items-center gap-2" aria-hidden="true">
              <span class="h-3 w-3 rounded-full bg-rose-500"></span>
              <span class="h-3 w-3 rounded-full bg-amber-400"></span>
              <span class="h-3 w-3 rounded-full bg-emerald-500"></span>
            </div>
            <div class="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
              <Terminal class="h-3.5 w-3.5" />
              <span>bash — ./send-message.sh</span>
            </div>
            <div class="hidden w-10 sm:block"></div>
          </div>

          <!-- Sukses -->
          <div v-if="status === 'sent'" class="space-y-4 p-6 font-mono text-sm sm:p-8" role="status">
            <div>
              <span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~</span>$
              <span class="text-slate-100">./send-message.sh</span>
            </div>
            <div class="pl-3 text-emerald-400">[OK] Message sent.</div>
            <div class="pl-3 text-slate-400">Thanks for reaching out. I’ll get back to you soon.</div>
            <button
              type="button"
              class="ml-3 rounded-lg border border-slate-700 px-4 py-2 text-slate-200 transition hover:border-yellow-400 hover:text-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400"
              @click="status = 'idle'"
            >
              Send another message
            </button>
          </div>

          <!-- Form -->
          <form v-else class="space-y-5 p-6 sm:p-8" novalidate @submit.prevent="submit">
            <p class="font-mono text-sm text-slate-400">
              <span class="text-emerald-400">root@refi</span>:<span class="text-sky-400">~</span>$
              <span class="text-slate-100">./send-message.sh</span>
            </p>

            <!-- Name -->
            <div>
              <label for="name" class="mb-1.5 block font-mono text-xs text-slate-400">--name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="Your name"
                :class="[inputBase, errors.name ? 'border-rose-500' : 'border-slate-700']"
                :aria-invalid="!!errors.name"
                aria-describedby="name-err"
                @keydown.stop
              />
              <p id="name-err" class="mt-1 min-h-[1rem] font-mono text-xs text-rose-400">{{ errors.name }}</p>
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="mb-1.5 block font-mono text-xs text-slate-400">--email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="you@example.com"
                :class="[inputBase, errors.email ? 'border-rose-500' : 'border-slate-700']"
                :aria-invalid="!!errors.email"
                aria-describedby="email-err"
                @keydown.stop
              />
              <p id="email-err" class="mt-1 min-h-[1rem] font-mono text-xs text-rose-400">{{ errors.email }}</p>
            </div>

            <!-- Message -->
            <div>
              <div class="mb-1.5 flex items-center justify-between font-mono text-xs text-slate-400">
                <label for="message">--message</label>
                <span :class="remaining < 0 ? 'text-rose-400' : ''">{{ remaining }}</span>
              </div>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                :maxlength="MAX"
                placeholder="Tell me about your project or idea..."
                :class="[inputBase, 'resize-none', errors.message ? 'border-rose-500' : 'border-slate-700']"
                :aria-invalid="!!errors.message"
                aria-describedby="message-err"
                @keydown.stop
              ></textarea>
              <p id="message-err" class="mt-1 min-h-[1rem] font-mono text-xs text-rose-400">{{ errors.message }}</p>
            </div>

            <!-- Aksi -->
            <div class="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p
                v-if="status === 'error'"
                class="font-mono text-xs text-rose-400"
                role="alert"
              >
                {{ formError || 'Failed to send. Try again.' }}
              </p>
              <span v-else class="hidden font-mono text-xs text-slate-500 sm:block">Your details are only used to reply.</span>
              <!-- Honeypot -->
                <div
                  class="absolute -left-[9999px]"
                  aria-hidden="true"
                >
                  <label for="website">Website</label>

                  <input
                    id="website"
                    v-model="website"
                    type="text"
                    name="website"
                    tabindex="-1"
                    autocomplete="off"
                  />
                </div>

                <!-- Cloudflare Turnstile -->
                <div class="py-2">
                  <TurnstileWidget
                    ref="turnstileRef"
                    :site-key="turnstileSiteKey"
                    @success="onTurnstileSuccess"
                    @expired="onTurnstileExpired"
                    @error="onTurnstileError"
                  />
                </div>
              <button
                type="submit"
                :disabled="status === 'sending'"
                class="inline-flex items-center justify-center gap-2 rounded-lg bg-yellow-400 px-6 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send class="h-4 w-4" aria-hidden="true" />
                {{ status === 'sending' ? 'Sending...' : 'Send message' }}
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </main>
</template>