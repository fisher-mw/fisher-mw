// .cjs because package.json sets "type": "module", so a CommonJS
// lighthouserc.js fails to load.
module.exports = {
  ci: {
    collect: {
      // Eleventy's build output; lhci serves it and audits every HTML page.
      staticDistDir: './_site',
      numberOfRuns: 3,
    },
    upload: {
      // Temporary public link to the HTML report, printed in the Actions log.
      target: 'temporary-public-storage',
    },
    assert: {
      // Category scores only. Presets such as lighthouse:no-pwa assert every
      // individual audit and fail the run on minor items.
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
  },
};
