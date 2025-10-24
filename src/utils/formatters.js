// This file contains utility functions for formatting data used in the small claims application.

export function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

export function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}

export function truncateString(str, length) {
    if (str.length > length) {
        return str.substring(0, length) + '...';
    }
    return str;
}