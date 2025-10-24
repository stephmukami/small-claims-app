<template>
  <div class="dashboard">
    <AppHeader />
    <div class="flex">
      <AppSidebar />
      <main class="flex-1 p-4">
        <h1 class="text-2xl font-bold mb-4">Dashboard</h1>
        <DashboardOverview />
        <CaseStats />
      </main>
    </div>
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from '@/components/layout/AppHeader.vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import DashboardOverview from '@/components/dashboard/DashboardOverview.vue';
import CaseStats from '@/components/dashboard/CaseStats.vue';

export default {
  components: {
    AppHeader,
    AppSidebar,
    AppFooter,
    DashboardOverview,
    CaseStats,
  },
};
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
</style>