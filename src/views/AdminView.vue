<template>
  <div class="admin-view">
    <AppHeader />
    <div class="flex">
      <AppSidebar />
      <main class="flex-1 p-4">
        <h1 class="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <AdminPanel />
      </main>
    </div>
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from '@/components/layout/AppHeader.vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import AdminPanel from '@/components/admin/AdminPanel.vue';

export default {
  components: {
    AppHeader,
    AppSidebar,
    AppFooter,
    AdminPanel,
  },
};
</script>

<style scoped>
.admin-view {
  background-color: #f9fafb; /* Tailwind's gray-100 */
}
</style>