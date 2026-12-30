const oneFeature = process.argv.some((arg) => /\.feature(:\d+)*$/.test(arg));
module.exports = {
  default: {
    paths: oneFeature ? [] : ['Tests/Stories/**/*.feature'],
    require: ['dist/Tests/Steps/**/*.js', 'dist/Utilities/Hooks/**/*.js'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'junit:reports/junit.xml'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 1,
    retry: 0,
    dryRun: false,
    failFast: false
  }
};
