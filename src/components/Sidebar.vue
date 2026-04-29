<template>
  <div class="sidebar">
    <div class="menu-list">
      <div
        v-for="menu in menuItems"
        :key="menu.id"
        :class="['menu-item', { active: activeMenu === menu.id }]"
        @click="handleMenuClick(menu.id)"
      >
        <component :is="menu.icon" class="menu-icon" />
        <span class="menu-text">{{ menu.name }}</span>
      </div>
    </div>
    <div class="logout-section">
      <div class="logout-item" @click="handleLogout">
        <SwitchButton class="logout-icon" />
        <span class="logout-text">退出登录</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  Grid,
  User,
  List,
  DataLine,
  OfficeBuilding,
  Reading,
  Setting,
  SwitchButton
} from '@element-plus/icons-vue'

const activeMenu = ref('overview')

const menuItems = [
  { id: 'overview', name: '全局概览', icon: Grid },
  { id: 'students', name: '学员管理', icon: User },
  { id: 'energy', name: '能量值管理', icon: List },
  { id: 'statistics', name: '数据统计', icon: DataLine },
  { id: 'supervisors', name: '督学师管理', icon: OfficeBuilding },
  { id: 'courses', name: '课程列表', icon: Reading },
  { id: 'settings', name: '系统设置', icon: Setting }
]

const emit = defineEmits(['menu-change'])

const handleMenuClick = (menuId) => {
  activeMenu.value = menuId
  emit('menu-change', menuId)
}

const handleLogout = () => {
  console.log('Logout clicked')
}
</script>

<style scoped>
.sidebar {
  background: white;
  border-radius: 20px;
  padding: 20px 0;
  box-shadow: 2px 4px 12px rgba(0, 0, 0, 0.08);
  width: 200px;
}

.menu-list {
  padding: 0 8px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 4px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #555555;
}

.menu-item:hover {
  background: #9ef0f5;
  color: #059669;
}

.menu-item.active {
  background: linear-gradient(90deg, #059669 0%, #10b981 50%, #34d399 100%);
  color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(5, 150, 105, 0.3);
  margin: 0 8px;
}

.menu-icon {
  width: 20px;
  height: 20px;
}

.menu-text {
  font-size: 14px;
  font-weight: 500;
}

.logout-section {
  padding: 0 8px;
  border-top: 1px solid #f0f0f0;
  margin-top: 12px;
}

.logout-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin-top: 12px;
  margin-left: 8px;
  margin-right: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #ef4444;
}

.logout-item:hover {
  background: #fef2f2;
}

.logout-icon {
  width: 20px;
  height: 20px;
}

.logout-text {
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .sidebar {
    width: 60px;
    padding: 12px 0;
  }

  .menu-text,
  .logout-text {
    font-size: 0;
    width: 0;
    overflow: hidden;
  }

  .menu-item,
  .logout-item {
    justify-content: center;
    padding: 14px;
    margin-left: 4px;
    margin-right: 4px;
  }
}
</style>
