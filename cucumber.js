export default {
    default: {
        paths: ["tests/Features/**/*.feature"],

        import: [
            "tests/StepDefinitions/**/*.js",
            "tests/hooks/**/*.js"
        ],

        format: [
            "progress",
            "html:tests/reports/cucumber-report.html",
            "json:tests/reports/cucumber-report.json"
        ],

        publishQuiet: true
    }
};