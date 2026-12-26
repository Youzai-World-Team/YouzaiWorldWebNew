<script setup lang="ts">
import {onMounted, onBeforeUnmount, ref, watch} from 'vue'
import {fetchMinecraftStatus, type McStatus} from '~/composables/useServerStatus'

const props = withDefaults(
    defineProps<{
      server: string
      port?: number
    }>(),
    {port: 25703},
)

const state = ref<'loading' | 'online' | 'offline' | 'unknown'>('loading')
const data = ref<McStatus | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
let disposed = false
let refreshing = false

async function loadStatus() {
  if (disposed || refreshing) return
  refreshing = true
  try {
    const result = await fetchMinecraftStatus(props.server, props.port)
    if (disposed) return
    data.value = result
    state.value = result.status === 'outage' ? 'offline' : result.online ? 'online' : 'unknown'
  } finally {
    refreshing = false
    if (!disposed) {
      if (timer) clearTimeout(timer)
      timer = setTimeout(loadStatus, 60_000)
    }
  }
}
onMounted(() => {
  void loadStatus()
  document.addEventListener('visibilitychange', onVisibilityChange)
})
function onVisibilityChange() { if (!document.hidden) void loadStatus() }
onBeforeUnmount(() => {
  disposed = true
  if (timer) clearTimeout(timer)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
watch(() => [props.server, props.port], () => { if (!disposed) void loadStatus() })
</script>

<template>
  <div class="server-status" :class="state === 'loading' ? 'inloading' : state">
    <div class="server-status-content" :title="data?.error">
      <div class="server-status-details">
        <div class="server-status-title">
          <span class="status-indicator" :class="state === 'loading' ? 'inloading' : state"/>
          <template v-if="state === 'loading'">{{ server }} - 正在获取...</template>
          <template v-else-if="state === 'online'">
            {{ server }} - {{ data?.stale ? '最近在线' : '在线' }}玩家数量: {{ data?.players?.online ?? 0 }}/{{ data?.players?.max ?? 0 }}
          </template>
          <template v-else-if="state === 'offline'">{{ server }} - 离线</template>
          <template v-else>{{ server }} - 状态未知</template>
        </div>
      </div>
    </div>
  </div>
</template>
