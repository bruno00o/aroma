// rollup.config.mjs

import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';

export default {
    input: 'pb_hooks/bundle.js',
    output: {
        file: 'pb_hooks/ical-bundle.js',
        format: 'cjs'
    },
    plugins: [resolve(), commonjs()]
};