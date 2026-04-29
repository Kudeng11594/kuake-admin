<template>
  <div :class="['stat-card', 'card-' + color]">
    <div class="card-header">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path :d="icon" :fill="iconColor"/>
      </svg>
      <span>{{ title }}</span>
    </div>
    <div class="card-value">{{ value }}<span>{{ unit }}</span></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  unit: { type: String, default: '' },
  icon: { type: String, required: true },
  color: { type: String, default: 'blue' }
})

const iconColor = computed(() => {
  const colors = {
    blue: '#3b82f6',
    green: '#22c55e',
    purple: '#a855f7',
    gold: '#f59e0b'
  }
  return colors[props.color] || colors.blue
})
</script>

<style scoped>
.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.card-blue {
  border-top: 4px solid #3b82f6;
}

.card-green {
  border-top: 4px solid #22c55e;
}

.card-purple {
  border-top: 4px solid #a855f7;
}

.card-gold {
  border-top: 4px solid #f59e0b;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.card-header svg {
  width: 20px;
  height: 20px;
}

.card-header span {
  font-size: 13px;
  color: #6b7280;
}

.card-value {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
}

.card-value span {
  font-size: 16px;
  font-weight: 400;
  color: #6b7280;
  margin-left: 4px;
}
</style>
