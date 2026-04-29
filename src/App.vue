<template>
  <div class="app-container">
    <Navbar />
    <div class="main-content">
      <Sidebar @menu-change="handleMenuChange" />
      <main class="content-area">
        <OverviewPage />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
import OverviewPage from './components/OverviewPage.vue'

const currentMenu = ref('overview')

const handleMenuChange = (menuId) => {
  currentMenu.value = menuId
}
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
}

.main-content {
  display: flex;
  flex: 1;
  overflow: hidden;
  padding: 24px;
  gap: 24px;
}

@media (max-width: 768px) {
  .main-content {
    padding: 16px;
    gap: 16px;
  }
}

.content-area {
  flex: 1;
  overflow-y: auto;
  background-color: #f5f7fa;
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
  
  .content-area {
    flex: 1;
  }
}
</style>