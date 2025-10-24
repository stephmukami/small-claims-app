<template>
  <div class="max-w-2xl mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">File a New Claim</h1>
    <form @submit.prevent="submitClaim" class="space-y-4">
      <div>
        <label for="claimTitle" class="block text-sm font-medium text-gray-700">Claim Title</label>
        <input type="text" id="claimTitle" v-model="claim.title" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
      </div>
      <div>
        <label for="claimDescription" class="block text-sm font-medium text-gray-700">Description</label>
        <textarea id="claimDescription" v-model="claim.description" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" rows="4"></textarea>
      </div>
      <div>
        <label for="claimAmount" class="block text-sm font-medium text-gray-700">Claim Amount</label>
        <input type="number" id="claimAmount" v-model="claim.amount" required class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
      </div>
      <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Submit Claim</button>
    </form>
    <div v-if="message" class="mt-4 text-green-600">{{ message }}</div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { submitClaim } from '../services/claims';

export default {
  setup() {
    const claim = ref({
      title: '',
      description: '',
      amount: 0,
    });
    const message = ref('');

    const submitClaim = async () => {
      try {
        await submitClaim(claim.value);
        message.value = 'Claim submitted successfully!';
        claim.value = { title: '', description: '', amount: 0 }; // Reset form
      } catch (error) {
        message.value = 'Failed to submit claim. Please try again.';
      }
    };

    return {
      claim,
      message,
      submitClaim,
    };
  },
};
</script>

<style scoped>
</style>