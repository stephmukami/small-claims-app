<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Claim Details</h1>
    <div v-if="claim">
      <h2 class="text-xl font-semibold">{{ claim.title }}</h2>
      <p class="mt-2">{{ claim.description }}</p>
      <p class="mt-2"><strong>Status:</strong> {{ claim.status }}</p>
      <p class="mt-2"><strong>Filed on:</strong> {{ formatDate(claim.createdAt) }}</p>
      <router-link :to="{ name: 'ClaimFile', params: { id: claim.id } }" class="text-blue-500 hover:underline">Edit Claim</router-link>
    </div>
    <div v-else>
      <p class="text-gray-500">Loading claim details...</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useClaims } from '../composables/useClaims';

export default {
  name: 'ClaimView',
  setup(props) {
    const claim = ref(null);
    const { getClaimById } = useClaims();

    onMounted(async () => {
      const claimId = props.id; // Assuming the ID is passed as a prop
      claim.value = await getClaimById(claimId);
    });

    const formatDate = (dateString) => {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return {
      claim,
      formatDate,
    };
  },
};
</script>

<style scoped>
.container {
  max-width: 800px;
}
</style>