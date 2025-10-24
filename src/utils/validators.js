// This file contains utility functions for validating user input.

export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

export function validatePassword(password) {
    // Password must be at least 8 characters long and contain at least one number and one letter
    const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return re.test(password);
}

export function validateClaimForm(claim) {
    const { title, description, amount } = claim;
    if (!title || !description || amount <= 0) {
        return false;
    }
    return true;
}

export function validateRequiredField(value) {
    return value && value.trim() !== '';
}