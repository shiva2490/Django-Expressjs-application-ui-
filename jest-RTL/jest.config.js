//Tells Jest how to behave (test env, transforms, setup)	      Test setup
export default {
  testEnvironment: 'jsdom',     // Simulates the browser
  setupFilesAfterEnv: ['<rootDir>/setupTests.js'],  // Run before tests
  transform: {
    '^.+\\.jsx?$': 'babel-jest',   // Use Babel for JSX
  },
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',   // Ignore CSS during tests
  },
};
