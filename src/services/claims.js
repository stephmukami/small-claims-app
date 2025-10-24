// This file contains functions for managing claims, including filing, tracking, and retrieving claims.

import api from './api';

export const getClaims = async () => {
    try {
        const response = await api.get('/claims');
        return response.data;
    } catch (error) {
        throw new Error('Error fetching claims: ' + error.message);
    }
};

export const fileClaim = async (claimData) => {
    try {
        const response = await api.post('/claims', claimData);
        return response.data;
    } catch (error) {
        throw new Error('Error filing claim: ' + error.message);
    }
};

export const getClaimById = async (claimId) => {
    try {
        const response = await api.get(`/claims/${claimId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching claim: ' + error.message);
    }
};

export const updateClaim = async (claimId, updatedData) => {
    try {
        const response = await api.put(`/claims/${claimId}`, updatedData);
        return response.data;
    } catch (error) {
        throw new Error('Error updating claim: ' + error.message);
    }
};

export const deleteClaim = async (claimId) => {
    try {
        await api.delete(`/claims/${claimId}`);
    } catch (error) {
        throw new Error('Error deleting claim: ' + error.message);
    }
};