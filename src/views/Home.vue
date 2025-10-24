<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 class="text-4xl font-bold mb-4">Welcome to the Small Claims Application</h1>
    <p class="text-lg text-gray-700 mb-8">Your one-stop solution for managing small claims.</p>
    <router-link to="/login" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      Login
    </router-link>
    <router-link to="/register" class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-4">
      Register
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'Home',
}
</script>

<style scoped>
</style>