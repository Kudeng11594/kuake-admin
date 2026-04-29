<template>
  <div class="navbar">
    <div class="navbar-left">
      <div class="logo-box">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="8" fill="white"/>
          <rect x="8" y="8" width="10" height="10" rx="2" fill="#059669"/>
          <rect x="22" y="8" width="10" height="10" rx="2" fill="#059669"/>
          <rect x="8" y="22" width="10" height="10" rx="2" fill="#059669"/>
          <rect x="22" y="22" width="10" height="10" rx="2" fill="#059669"/>
        </svg>
      </div>
      <div class="title-group">
        <h1 class="main-title">夸克识字馆</h1>
        <p class="sub-title">机构管理后台</p>
      </div>
    </div>
    <div class="navbar-right">
      <div class="role-tag">
        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm0 13c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="currentColor"/>
        </svg>
        <span>总部后台</span>
      </div>
      <div class="user-info">
        <div class="org-text">机构管理员</div>
        <div class="name-text">北京朝阳识字馆</div>
      </div>
      <div class="avatar-box">
        <span>管</span>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 60px;
  background: linear-gradient(90deg, #059669 0%, #10b981 50%, #34d399 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-box {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-box svg {
  width: 100%;
  height: 100%;
}

.title-group {
  display: flex;
  flex-direction: column;
}

.main-title {
  font-size: 18px;
  font-weight: 600;
  color: white;
  margin: 0;
}

.sub-title {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.role-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 12px;
  color: white;
}

.role-tag svg {
  width: 14px;
  height: 14px;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.org-text {
  font-size: 14px;
  font-weight: 500;
  color: white;
}

.name-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.avatar-box {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.avatar-box:hover {
  background: rgba(255, 255, 255, 0.35);
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 12px;
  }
  .main-title {
    font-size: 16px;
  }
  .sub-title, .role-tag, .name-text {
    display: none;
  }
  .navbar-right {
    gap: 10px;
  }
}
</style>
