export default {
  testEnvironment: "node",
  collectCoverage: false,
  collectCoverageFrom: [
    "backend/services/cacheService.js",
    "services/weatherService.js",
    "utils/formatters.js",
  ],
  coverageThreshold: {
    global: {
      statements: 70,
      branches: 70,
      functions: 70,
      lines: 70,
    },
  },
};
