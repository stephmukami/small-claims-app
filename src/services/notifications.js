// This file contains functions for handling notifications in the small claims application.

import { ref } from 'vue';

const notifications = ref([]);

export const useNotifications = () => {
  const addNotification = (message, type = 'info') => {
    notifications.value.push({ message, type, id: Date.now() });
  };

  const removeNotification = (id) => {
    notifications.value = notifications.value.filter(notification => notification.id !== id);
  };

  const clearNotifications = () => {
    notifications.value = [];
  };

  return {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
  };
};