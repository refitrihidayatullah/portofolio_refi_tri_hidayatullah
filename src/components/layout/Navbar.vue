<script setup>
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { Sun, Moon, } from 'lucide-vue-next'
import { menus } from '../../config/menu'

const router = useRouter()
const route = useRoute()
// State untuk melacak status mode gelap
const isDark = ref(false)
const selectedIndex = ref(0)

// 2. AMBIL array 'items' dari objek pertama (atau gunakan menus.flatMap(m => m.items) jika grupnya banyak)
const navItems = menus[0]?.items || []
// Total item yang bisa digeser = jumlah menu halaman + 1 tombol tema
const totalItems = navItems.length + 1
const themeBtnIndex = navItems.length // Indeks terakhir (4) adalah tombol tema


// Sinkronkan posisi sorotan keyboard jika user berpindah halaman lewat klik mouse
watch(
  () => route.path,
  (newPath) => {
    const idx = navItems.findIndex((m) => m.to === newPath)
    if (idx !== -1) selectedIndex.value = idx
  },
  { immediate: true }
)

// Fungsi navigasi keyboard (Panah Kiri, Panah Kanan, Enter)
const handleKeydown = (e) => {
  if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return

  if (e.key === 'ArrowRight') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % totalItems
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + totalItems) % totalItems
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (selectedIndex.value === themeBtnIndex) {
      // Jika sorotan sedang di tombol Sun/Moon, jalankan fungsi ubah tema
      toggleTheme()
    } else {
      // Jika sorotan di menu halaman, pindah rute
      router.push(navItems[selectedIndex.value].to)
    }
  }
}

// Fungsi saat tombol diklik
const toggleTheme = () => {
  isDark.value = !isDark.value
  
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Cek tema tersimpan saat komponen pertama kali dimuat
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  // Jika sebelumnya tersimpan 'dark', atau belum pernah diatur tapi perangkat pakai dark mode
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }

  // Aktifkan pendengar tombol keyboard saat komponen muncul
  window.addEventListener('keydown', handleKeydown)
})

// Wajib bersihkan listener saat komponen dihancurkan agar tidak bocor memori
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
    <div class="flex w-full items-center justify-center p-4 sm:justify-end sm:p-4 sm:px-6">
    <nav v-for="menu in menus" :key="menu.title" class="flex w-fit max-w-full items-center gap-3 overflow-x-auto rounded-full border border-slate-200 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur sm:gap-6 sm:px-6 sm:py-3 dark:border-slate-800 dark:bg-slate-900/80">
        <RouterLink
            v-for="(item, index) in menu.items"
            :key="item.label"
            :to="item.to"
            @mouseenter="selectedIndex = index"
            exact-active-class="bg-slate-100/90 inset-shadow-sm !text-yellow-600 dark:bg-slate-800/90 dark:!text-yellow-400"
            :class="[
            'shrink-0 rounded-md border px-2 py-1 text-sm font-medium transition',
            selectedIndex === index
                ? 'border-slate-600 text-yellow-600 dark:border-slate-300 dark:text-yellow-400'
                : 'border-transparent text-slate-600 dark:text-slate-300'
            ]"
        >
            {{ item.label }}
        </RouterLink>
        <!-- Garis pemisah tipis antara menu dan tombol tema -->
        <div class="h-4 w-px bg-slate-200 dark:bg-slate-700"></div>

        <!-- Tombol Toggle Sun / Moon -->
            <button
                @click="toggleTheme"
                @mouseenter="selectedIndex = themeBtnIndex"
                type="button"
                aria-label="Ubah Tema"
                :class="[
                    'flex shrink-0 items-center justify-center rounded-full border p-1.5 transition cursor-pointer active:scale-95 active:inset-shadow-sm',
                    selectedIndex === themeBtnIndex
                    ? 'border-slate-600 bg-slate-100/90 inset-shadow-sm text-yellow-600 dark:border-slate-300 dark:bg-slate-800/90 dark:text-yellow-400'
                    : 'border-transparent text-slate-600 hover:border-slate-600 hover:text-yellow-600 dark:text-slate-300 dark:hover:border-slate-300 dark:hover:text-yellow-400'
                ]"
                >
                <Sun v-if="isDark" class="h-4 w-4" />
                <Moon v-else class="h-4 w-4" />
            </button>
        </nav>
  </div>
</template>
