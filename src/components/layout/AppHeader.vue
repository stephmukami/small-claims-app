<template>
  <header class="bg-blue-600 text-white p-4">
    <div class="container mx-auto flex justify-between items-center">
      <h1 class="text-xl font-bold">Small Claims App</h1>
      <nav>
        <ul class="flex space-x-4">
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/claims">Claims</router-link></li>
          <li><router-link to="/login">Login</router-link></li>
          <li><router-link to="/admin" v-if="isAdmin">Admin</router-link></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  computed: {
    isAdmin() {
      // Logic to determine if the user is an admin
          const user = this.$store?.state?.user
    return user?.role === 'admin'
    }
  }
}
</script>

<style scoped>
/* Additional styles can be added here */
</style>