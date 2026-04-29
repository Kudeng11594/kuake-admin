<template>
  <div class="overview-page">
    <div class="page-header">
      <h1 class="page-title">机构管理后台</h1>
      <span class="update-time">更新时间: 2024/4/24 08:10:27</span>
    </div>

    <OrgInfoCard />

    <div class="middle-section">
      <div class="stat-row top-row">
        <StatCard
          title="体验卡库存"
          :value="100"
          unit="张"
          icon="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
          color="blue"
        />
        <StatCard
          title="月卡库存"
          :value="50"
          unit="张"
          icon="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
          color="green"
        />
        <StatCard
          title="半年卡库存"
          :value="30"
          unit="张"
          icon="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
          color="purple"
        />
      </div>

      <div class="stat-row bottom-row">
        <div class="mini-card">
          <div class="mini-icon blue-bg">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="#3b82f6"/>
            </svg>
          </div>
          <div class="mini-value">156</div>
          <div class="mini-label">在册学员</div>
        </div>
        <div class="mini-card">
          <div class="mini-icon green-bg">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="#22c55e"/>
            </svg>
          </div>
          <div class="mini-value">128</div>
          <div class="mini-label">活跃学员</div>
        </div>
        <div class="mini-card">
          <div class="mini-icon gold-bg">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="mini-value">4,562</div>
          <div class="mini-label">总能量值</div>
        </div>
        <div class="mini-card">
          <div class="mini-icon purple-bg">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" fill="#a855f7"/>
            </svg>
          </div>
          <div class="mini-value">4</div>
          <div class="mini-label">助学师</div>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <ScrollListCard
        title="最近学习动态"
        icon="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"
        icon-color="#f97316"
        type="learning"
        :data="learningData"
      />
      <ScrollListCard
        title="能量值排行榜"
        icon="M12 2L15.09 8.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        icon-color="#f59e0b"
        type="ranking"
        :data="rankingData"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OrgInfoCard from './OrgInfoCard.vue'
import StatCard from './StatCard.vue'
import ScrollListCard from './ScrollListCard.vue'

const learningData = ref([
  { avatar: '张', bgColor: '#fca5a5', name: '张小明', desc: '完成f模式测试', value: 10, time: '2分钟前' },
  { avatar: '张', bgColor: '#fca5a5', name: '张小明', desc: '完成f模式测试', value: 10, time: '2分钟前' },
  { avatar: '李', bgColor: '#fed7aa', name: '李小红', desc: '完成复习', value: 10, time: '5分钟前' },
  { avatar: '李', bgColor: '#fed7aa', name: '李小红', desc: '完成复习', value: 10, time: '5分钟前' },
  { avatar: '王', bgColor: '#bbf7d0', name: '王小强', desc: '完成识字练习', value: 15, time: '10分钟前' },
  { avatar: '赵', bgColor: '#bfdbfe', name: '赵小丽', desc: '完成进阶课程', value: 20, time: '15分钟前' },
  { avatar: '周', bgColor: '#e9d5ff', name: '周小燕', desc: '完成每日挑战', value: 25, time: '20分钟前' }
])

const rankingData = ref([
  { avatar: '赵', bgColor: '#fef3c7', name: '赵小丽', score: 720 },
  { avatar: '李', bgColor: '#fed7aa', name: '李小红', score: 580 },
  { avatar: '周', bgColor: '#e9d5ff', name: '周小燕', score: 410 },
  { avatar: '张', bgColor: '#fca5a5', name: '张小明', score: 390 },
  { avatar: '王', bgColor: '#bbf7d0', name: '王小强', score: 350 },
  { avatar: '刘', bgColor: '#bfdbfe', name: '刘小伟', score: 280 },
  { avatar: '陈', bgColor: '#fce7f3', name: '陈小芳', score: 220 }
])
</script>

<style scoped>
.overview-page {
  flex: 1;
  padding: 24px;
  background: #f5f7fa;
  overflow-y: auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.update-time {
  font-size: 12px;
  color: #9ca3af;
}

.middle-section {
  margin: 24px 0;
}

.stat-row {
  display: grid;
  gap: 20px;
  margin-bottom: 20px;
}

.top-row {
  grid-template-columns: repeat(3, 1fr);
}

.bottom-row {
  grid-template-columns: repeat(4, 1fr);
}

.mini-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.mini-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.mini-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-icon svg {
  width: 20px;
  height: 20px;
}

.blue-bg { background: #eff6ff; }
.green-bg { background: #ecfdf5; }
.gold-bg { background: #fffbeb; }
.purple-bg { background: #f5f3ff; }

.mini-value {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
}

.mini-label {
  font-size: 13px;
  color: #6b7280;
}

.bottom-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .top-row { grid-template-columns: repeat(2, 1fr); }
  .bottom-row { grid-template-columns: repeat(2, 1fr); }
  .bottom-section { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .overview-page { padding: 16px; }
  .page-header { flex-direction: column; align-items: flex-start; gap: 8px; }
  .top-row { grid-template-columns: 1fr; }
  .bottom-row { grid-template-columns: repeat(2, 1fr); }
}
</style>
