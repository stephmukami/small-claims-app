import { ref } from 'vue';
import { fetchClaims, createClaim, updateClaim, deleteClaim } from '../services/claims';

export function useClaims() {
    const claims = ref([]);
    const loading = ref(false);
    const error = ref(null);

    const loadClaims = async () => {
        loading.value = true;
        error.value = null;
        try {
            claims.value = await fetchClaims();
        } catch (err) {
            error.value = err.message || 'Failed to load claims';
        } finally {
            loading.value = false;
        }
    };

    const addClaim = async (claimData) => {
        loading.value = true;
        error.value = null;
        try {
            const newClaim = await createClaim(claimData);
            claims.value.push(newClaim);
        } catch (err) {
            error.value = err.message || 'Failed to create claim';
        } finally {
            loading.value = false;
        }
    };

    const editClaim = async (claimId, claimData) => {
        loading.value = true;
        error.value = null;
        try {
            const updatedClaim = await updateClaim(claimId, claimData);
            const index = claims.value.findIndex(claim => claim.id === claimId);
            if (index !== -1) {
                claims.value[index] = updatedClaim;
            }
        } catch (err) {
            error.value = err.message || 'Failed to update claim';
        } finally {
            loading.value = false;
        }
    };

    const removeClaim = async (claimId) => {
        loading.value = true;
        error.value = null;
        try {
            await deleteClaim(claimId);
            claims.value = claims.value.filter(claim => claim.id !== claimId);
        } catch (err) {
            error.value = err.message || 'Failed to delete claim';
        } finally {
            loading.value = false;
        }
    };

    return {
        claims,
        loading,
        error,
        loadClaims,
        addClaim,
        editClaim,
        removeClaim,
    };
}