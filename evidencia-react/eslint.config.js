import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';

// Reglas del estándar de codificación del proyecto, las mismas del servidor más las de los hooks de React
export default [
    { ignores: ['node_modules/**', 'dist/**'] },
    js.configs.recommended,
    {
        files: ['**/*.{js,jsx}'],
        languageOptions: {
            ecmaVersion: 2025,
            sourceType: 'module',
            globals: { ...globals.browser, ...globals.node },
            parserOptions: { ecmaFeatures: { jsx: true } }
        },
        plugins: { 'react-hooks': reactHooks },
        rules: {
            ...reactHooks.configs.recommended.rules,
            eqeqeq: 'error',
            'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }],
            'no-var': 'error',
            'prefer-const': 'error',
            'max-len': ['error', { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
            'max-statements-per-line': ['error', { max: 1 }],
            complexity: ['error', 10]
        }
    }
];
