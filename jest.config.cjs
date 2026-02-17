module.exports = {
  preset: "ts-jest",
  testEnvironment: "jest-environment-jsdom",
  globals: {
    "ts-jest": {
      tsconfig: "tsconfig.test.json"
    }
  },
  setupFilesAfterEnv: ["<rootDir>/test/__mocks__/setupTests.ts"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(png|jpg|jpeg|gif)$": "<rootDir>/test/__mocks__/fileMock.js"
  }

};
