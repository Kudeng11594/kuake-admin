<template>
  <div class="scroll-list-card">
    <div class="card-header">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path :d="icon" :fill="iconColor"/>
      </svg>
      <span>{{ title }}</span>
    </div>
    <div class="scroll-content">
      <div v-if="type === 'learning'" v-for="(item, index) in data" :key="'learn-' + index" class="list-item">
        <div class="item-avatar" :style="{ background: item.bgColor }">{{ item.avatar }}</div>
        <div class="item-content">
          <div class="item-name">{{ item.name }}</div>
          <div class="item-desc">{{ item.desc }}</div>
        </div>
        <div class="item-right">
          <span class="item-value">+{{ item.value }}</span>
          <span class="item-time">{{ item.time }}</span>
        </div>
      </div>
      <div v-else v-for="(item, index) in data" :key="'rank-' + index" class="ranking-item">
        <div :class="['rank-badge', 'rank-' + (index + 1)]">{{ index + 1 }}</div>
        <div class="item-avatar" :style="{ background: item.bgColor }">{{ item.avatar }}</div>
        <div class="item-name">{{ item.name }}</div>
        <span class="item-score">+{{ item.score }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  icon: { type: String, required: true },
  type: { type: String, default: 'learning' },
  iconColor: { type: String, default: '#f97316' },
  data: { type: Array, default: () => [] }
})
</script>

<style scoped>
.scroll-list-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.card-header svg {
  width: 24px;
  height: 24px;
}

.card-header span {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.scroll-content {
  max-height: 300px;
  overflow-y: auto;
}

.list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  transition: background 0.2s ease;
}

.list-item:last-child {
  border-bottom: none;
}

.list-item:hover {
  background: #f9fafb;
}

.item-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #7f1d1d;
}

.item-content {
  flex: 1;
}

.item-name {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 2px;
}

.item-desc {
  font-size: 12px;
  color: #6b7280;
}

.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.item-value {
  font-size: 14px;
  font-weight: 600;
  color: #22c55e;
}

.item-time {
  font-size: 11px;
  color: #9ca3af;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  transition: background 0.2s ease;
}

.ranking-item:last-child {
  border-bottom: none;
}

.ranking-item:hover {
  background: #f9fafb;
}

.rank-badge {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  background: #f3f4f6;
  color: #6b7280;
}

.rank-1 {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
}

.rank-2 {
  background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
  color: white;
}

.rank-3 {
  background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
  color: white;
}

.item-score {
  margin-left: auto;
  font-size: 14px;
  font-weight: 600;
  color: #f59e0b;
}
</style>
