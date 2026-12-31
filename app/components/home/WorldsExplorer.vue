<script setup lang="ts">
import { ref, computed } from 'vue'
import { worlds } from '~/utils/home'
import type { WorldInfo } from '~/types'

const activeId = ref<WorldInfo['id']>('survival')
const fadeOut = ref(false)
let isAnimating = false

const active = computed(() => worlds.find((w) => w.id === activeId.value)!)

function isDisabled(w: WorldInfo) {
  return w.id === activeId.value
}

function switchWorld(w: WorldInfo) {
  if (isDisabled(w) || isAnimating) return
  isAnimating = true
  fadeOut.value = true
  window.setTimeout(() => {
    activeId.value = w.id
    fadeOut.value = false
    window.setTimeout(() => {
      isAnimating = false
    }, 300)
  }, 200)
}
</script>

<template>
  <section id="worlds" class="worlds-section">
    <div class="container">
      <h2>可游玩的世界</h2>
      <br><br>
      <div class="worlds-wrapper">
        <div class="world-main-card" :class="{ 'fade-out': fadeOut }">
          <div
            class="world-main-image"
            :style="active.mainImage ? { backgroundImage: `url('${active.mainImage}')` } : {}"
          />
          <div class="world-main-content">
            <h3>{{ active.title }}</h3>
            <div class="world-main-desc">
              <p>{{ active.desc }}</p>
            </div>
            <ul class="world-main-features">
              <li v-for="(f, i) in active.features" :key="i">{{ f }}</li>
            </ul>
          </div>
        </div>

        <div class="world-side-list">
          <div
            v-for="w in worlds"
            :key="w.id"
            class="world-side-item"
            :class="{ active: w.id === activeId, disabled: isDisabled(w) }"
            :data-world="w.id"
            @click="switchWorld(w)"
          >
            <div class="world-side-bg" :style="{ backgroundImage: `url('${w.sideImage}')` }" />
            <div class="world-side-text">
              <h4>{{ w.title }}</h4>
              <p v-if="w.subtitle">{{ w.subtitle }}</p>
            </div>
          </div>
        </div>
      </div>
      <br><br>
      <p class="ranking-note">在游戏中按 <kbd>Shift</kbd> + <kbd>F</kbd>，打开「切换世界」查看当前可进入的世界。</p>
    </div>
  </section>
</template>
