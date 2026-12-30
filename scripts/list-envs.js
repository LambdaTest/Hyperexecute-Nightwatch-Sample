// Prints the requested Nightwatch environments that exist in nightwatch.conf.js, one per line.
// Used by HyperExecute testDiscovery. Kept as a file because inline `node -e "..."` code
// gets mangled by shell escaping/quoting on the remote machines.
// Usage: node scripts/list-envs.js chrome firefox edge
const { test_settings } = require('../nightwatch.conf.js');

const requested = process.argv.slice(2);
const envs = Object.keys(test_settings).filter((env) => requested.includes(env));

if (envs.length === 0) {
  console.error(`No matching Nightwatch environments for: ${requested.join(', ') || '(none given)'}`);
  process.exit(1);
}

console.log(envs.join('\n'));
