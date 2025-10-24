<template>
  <div id="app">
    <AppHeader />
    <div class="flex">
      <AppSidebar />
      <main class="flex-1 p-4">
        <router-view />
      </main>
    </div>
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from './components/layout/AppHeader.vue';
import AppSidebar from './components/layout/AppSidebar.vue';
import AppFooter from './components/layout/AppFooter.vue';

export default {
  components: {
    AppHeader,
    AppSidebar,
    AppFooter,
  },
};
</script>

<style>
@import './tailwind.css';
</style>