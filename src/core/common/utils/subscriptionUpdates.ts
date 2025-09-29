// Utility functions for handling subscription plan updates

/**
 * Dispatches a custom event to notify components that subscription plans have been updated
 * This will trigger the header to refresh user data and update the role switcher
 */
export const notifySubscriptionPlansUpdated = () => {
  // Dispatch custom event
  const event = new CustomEvent('subscriptionPlansUpdated');
  window.dispatchEvent(event);
  
  // Also set localStorage flag for cross-tab communication
  localStorage.setItem('subscriptionUpdated', 'true');
  console.log('Subscription plans update notification dispatched');
};

/**
 * Call this function after successful subscription operations (subscribe, cancel, etc.)
 * to ensure the UI reflects the latest subscription status
 */
export const handleSubscriptionChange = () => {
  // Small delay to ensure backend has processed the change
  setTimeout(() => {
    notifySubscriptionPlansUpdated();
  }, 1000);
};