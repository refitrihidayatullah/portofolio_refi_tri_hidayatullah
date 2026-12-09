
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  siteKey: {
    type: String,
    required: true,
  },
})

const emit = defineEmits([
  'success',
  'expired',
  'error',
])

const container = ref(null)

let widgetId = null

function loadScript() {
  return new Promise((resolve, reject) => {
    if (window.turnstile) {
      resolve()
      return
    }

    let script = document.querySelector(
      'script[data-turnstile-script]'
    )

    if (!script) {
      script = document.createElement('script')
      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.dataset.turnstileScript = 'true'

      document.head.appendChild(script)
    }

    script.addEventListener('load', resolve, { once: true })
    script.addEventListener('error', reject, { once: true })
  })
}

function renderWidget() {
  widgetId = window.turnstile.render(container.value, {
    sitekey: props.siteKey,
    theme: 'dark',
    action: 'contact',

    callback: (token) => {
      emit('success', token)
    },

    'expired-callback': () => {
      emit('expired')
    },

    'error-callback': () => {
      emit('error')
    },
  })
}

async function init() {
  try {
    if (!props.siteKey) {
      throw new Error('Turnstile site key missing')
    }

    await loadScript()

    if (container.value) {
      renderWidget()
    }
  } catch (error) {
    console.error('Turnstile error:', error)
    emit('error')
  }
}

function reset() {
  if (widgetId !== null && window.turnstile) {
    window.turnstile.reset(widgetId)
  }
}

onMounted(init)

onBeforeUnmount(() => {
  if (widgetId !== null && window.turnstile) {
    window.turnstile.remove(widgetId)
  }
})

defineExpose({ reset })
</script>

<template>
  <div ref="container"></div>
</template>
