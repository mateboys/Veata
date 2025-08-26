<!-- 2025-08-26 -->
<template>
  <button class="ve-button" :class="[`ve-button--${type}`, { 'is-plain': plain }]" :disabled="disabled" @click="onClick">
    <slot />
  </button>
</template>

<script setup>
import { defineOptions, defineProps, defineEmits } from 'vue'

defineOptions({ name: 've-button' })

const props = defineProps({
  type: { type: String, default: 'primary' },
  plain: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})

const emit = defineEmits(['click'])

function onClick(event) {
  if (props.disabled) return
  emit('click', event)
}
</script>

<style scoped>
.ve-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}
.ve-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.ve-button--primary {
  color: #fff;
  background: #3b82f6;
}
.ve-button--primary:hover:not(:disabled) {
  background: #2563eb;
}
.ve-button--success {
  color: #fff;
  background: #10b981;
}
.ve-button--success:hover:not(:disabled) {
  background: #059669;
}
.ve-button--danger {
  color: #fff;
  background: #ef4444;
}
.ve-button--danger:hover:not(:disabled) {
  background: #dc2626;
}
.is-plain {
  background: #fff;
  border-color: currentColor;
}
</style>


