<template>
  <div class="demo-block">
    <div class="demo-block__source">
      <slot />
    </div>
    <div class="demo-block__meta">
      <div class="demo-block__bar">
        <span class="demo-block__title">{{ title }}</span>
        <p class="demo-block__desc">{{ desc }}</p>
        <button class="demo-block__toggle" @click="showCode = !showCode">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
          </svg>
          {{ showCode ? '隐藏代码' : '显示代码' }}
        </button>
      </div>
      <transition name="demo-code-slide">
        <div v-if="showCode" class="demo-block__code">
          <pre><code><slot name="code" /></code></pre>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
})

const showCode = ref(false)
</script>

<style>
.demo-block {
  border: 1px solid var(--my-border);
  border-radius: 8px;
  margin-bottom: 28px;
  overflow: hidden;
  background: var(--my-bg);
}

.demo-block__source {
  padding: 28px;
}

.demo-block__meta {
  border-top: 1px solid var(--my-border-light);
  background: var(--my-bg-soft);
}

.demo-block__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  flex-wrap: wrap;
}

.demo-block__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--my-text);
  white-space: nowrap;
  flex-shrink: 0;
}

.demo-block__desc {
  flex: 1;
  min-width: 200px;
  font-size: 13px;
  color: var(--my-text-muted);
  margin: 0;
  line-height: 1.5;
}

.demo-block__toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  border: none;
  background: transparent;
  font-size: 12px;
  font-family: inherit;
  color: var(--my-text-soft);
  cursor: pointer;
  padding: 4px 10px;
  border-radius: 5px;
  transition: color 0.15s, background-color 0.15s;
}
.demo-block__toggle:hover {
  color: var(--my-primary);
  background: var(--my-primary-light);
}

.demo-block__code {
  overflow: hidden;
}

.demo-block__code pre {
  background: var(--my-code-bg);
  color: var(--my-code-text);
  padding: 18px 20px;
  margin: 0 20px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-family: Menlo, Monaco, 'Courier New', monospace;
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
}

.demo-block__code code {
  white-space: pre-wrap;
  word-break: break-word;
  font-family: inherit;
}

.demo-code-slide-enter-active { transition: all 0.25s ease; }
.demo-code-slide-leave-active { transition: all 0.2s ease; }
.demo-code-slide-enter-from { opacity: 0; max-height: 0; }
.demo-code-slide-enter-to { opacity: 1; max-height: 600px; }
.demo-code-slide-leave-from { opacity: 1; max-height: 600px; }
.demo-code-slide-leave-to { opacity: 0; max-height: 0; }
</style>
