import js from '@eslint/js';
import globals from 'globals';
import jsdoc from 'eslint-plugin-jsdoc';

// Reglas de revisión automática del estándar de codificación del proyecto.
// El formato lo aplica Prettier, ver .prettierrc.json. Aquí se revisan los errores y las reglas de estilo que
// el formateador no cubre: una sentencia por línea, funciones cortas, JSDoc y comparaciones estrictas.
export default [
    { ignores: ['node_modules/**', 'qr-mesas/**'] },
    js.configs.recommended,
    {
        files: ['src/**/*.js', 'pruebas/**/*.js'],
        languageOptions: { ecmaVersion: 2025, sourceType: 'module', globals: globals.node },
        plugins: { jsdoc },
        rules: {
            eqeqeq: 'error',
            // Express reconoce el manejador de errores por sus cuatro parámetros, aunque no use el último
            'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
            'no-var': 'error',
            'prefer-const': 'error',
            'max-len': ['error', { code: 120, ignoreUrls: true, ignoreTemplateLiterals: true, ignoreStrings: true }],
            'max-statements-per-line': ['error', { max: 1 }],
            'max-lines-per-function': ['error', { max: 40, skipBlankLines: true, skipComments: true }],
            complexity: ['error', 10],
            'jsdoc/require-jsdoc': [
                'error',
                {
                    publicOnly: false,
                    require: { FunctionDeclaration: true, MethodDefinition: true, ClassDeclaration: true }
                }
            ],
            'jsdoc/require-param': 'error',
            'jsdoc/check-param-names': 'error'
        }
    },
    {
        // Los bloques describe de las pruebas agrupan muchos casos, por eso no se limita su tamaño
        files: ['pruebas/**/*.js'],
        rules: { 'max-lines-per-function': 'off', 'jsdoc/require-jsdoc': 'off' }
    }
];
