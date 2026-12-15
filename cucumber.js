export default {
  default: {
    paths: [
      "tests/Features/**/*.feature"
    ],

    import: [
      "tests/stepDefinitions/**/*.js",
      "tests/hooks/**/*.js"
    ],

    format: [
      "progress",
      "allure-cucumberjs/reporter"
    ],

    formatOptions: {
      resultsDir: "allure-results"
    },

    publishQuiet: true
  }
};