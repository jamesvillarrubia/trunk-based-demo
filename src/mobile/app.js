/**
 * Mobile Domain - FAKE CODE
 * 
 * This is completely fake code that does nothing.
 * Used to test PipeCraft's domain detection and testing workflows.
 */

console.log('Mobile domain loaded (fake)');

// Fake React Native component
function FakeMobileApp() {
  return {
    render: () => 'Fake mobile app rendered',
    navigate: () => 'Fake navigation',
    getState: () => ({ fake: true })
  };
}

// Fake API client
function createFakeApiClient() {
  return {
    get: () => Promise.resolve({ data: 'fake' }),
    post: () => Promise.resolve({ data: 'fake' })
  };
}

module.exports = {
  FakeMobileApp,
  createFakeApiClient
};
