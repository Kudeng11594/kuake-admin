<template>
  <div class="org-info-card">
    <div class="org-icon">
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="8" fill="#f97316"/>
        <rect x="12" y="12" width="10" height="10" rx="2" fill="white"/>
        <rect x="26" y="12" width="10" height="10" rx="2" fill="white"/>
        <rect x="12" y="26" width="10" height="10" rx="2" fill="white"/>
        <rect x="26" y="26" width="10" height="10" rx="2" fill="white"/>
      </svg>
    </div>
    <div class="org-main">
      <h2 class="org-name">北京朝阳识字馆</h2>
      <p class="org-detail">北京朝阳识字馆</p>
      <p class="org-meta">编号: BJ-001 | 合作周期: 2024.01 - 2025.01</p>
    </div>
    <div class="org-side">
      <div class="info-item">
        <span class="info-label">归属总部</span>
        <span class="info-value">夸克识字馆鸿蒙总部</span>
      </div>
      <div class="info-item">
        <span class="info-label">专属业务员</span>
        <span class="info-value">赵业务</span>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.org-info-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(251, 191, 36, 0.15);
}

.org-icon {
  width: 64px;
  height: 64px;
}

.org-icon svg {
  width: 100%;
  height: 100%;
}

.org-main {
  flex: 1;
}

.org-name {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.org-detail {
  font-size: 14px;
  color: #4b5563;
  margin: 0 0 4px 0;
}

.org-meta {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

.org-side {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 4px;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

@media (max-width: 768px) {
  .org-info-card {
    flex-direction: column;
    text-align: center;
  }
  .org-side {
    flex-direction: row;
    margin-top: 12px;
    gap: 24px;
  }
}
</style>
