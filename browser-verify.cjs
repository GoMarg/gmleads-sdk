// GmLeads SDK - Browser Bundle Verification (Node.js)
// Simulates a browser environment to verify the IIFE bundle works correctly

'use strict';

// Simulate minimal browser globals
global.window = {};
global.document = {
  createElement: (tag) => ({
    src: '',
    async: false,
    setAttribute: () => {},
    getAttribute: () => null,
  }),
  head: { appendChild: (el) => {} }
};

// Load and execute the IIFE bundle
const fs = require('fs');
const code = fs.readFileSync('./dist/browser.global.js', 'utf8');

// Use Function constructor to avoid 'var already declared' conflict
// The IIFE produces a `GmLeads` variable; we capture it from the module wrapper
const moduleWrapper = new Function('exports', 'require', 'module', '__filename', '__dirname', code + '\nreturn GmLeads;');

// Execute and capture the result
let sdk;
try {
  sdk = moduleWrapper({}, require, module, __filename, __dirname);
} catch (e) {
  // Some IIFE patterns assign to a named variable; try eval in a fresh scope
  const vm = require('vm');
  const ctx = vm.createContext({ ...global, window: global.window, document: global.document });
  vm.runInContext(code, ctx);
  sdk = ctx.GmLeads;
}

let passed = 0, failed = 0;

function check(label, fn) {
  try {
    fn();
    console.log('✅', label);
    passed++;
  } catch(e) {
    console.log('❌', label, '-', e.message);
    failed++;
  }
}

check('GmLeads global exists (IIFE result)', () => { if (typeof sdk === 'undefined' || sdk === null) throw new Error('GmLeads is undefined/null'); });
check('GmLeads.init is a function', () => { if (typeof sdk.init !== 'function') throw new Error('Not a function'); });
check('GmLeads.destroy is a function', () => { if (typeof sdk.destroy !== 'function') throw new Error('Not a function'); });
check('GmLeads.version is a string', () => { if (typeof sdk.version !== 'string') throw new Error('Not a string'); });
check('GmLeads.init() executes without error', () => { sdk.init({ key: 'gml_node_verify_test' }); });
check('GmLeads.version === "3.0.0"', () => {
  if (sdk.version !== '3.0.0') throw new Error('Got: ' + sdk.version);
});
check('GmLeads.destroy() executes without error', () => { sdk.destroy(); });
check('GmLeads.destroy() is idempotent (safe to call multiple times)', () => {
  sdk.destroy();
  sdk.destroy();
});

console.log('');
console.log(passed + ' passed, ' + failed + ' failed');
if (failed > 0) process.exit(1);