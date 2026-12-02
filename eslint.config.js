/**
 * ESLint configuration for Recipedia React Native project
 *
 * Provides comprehensive linting rules for TypeScript, React, and React Native
 * development with focus on code quality and consistency.
 */

const js = require('@eslint/js');
const {defineConfig} = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
    expoConfig,
    // Base JavaScript config
    js.configs.recommended,

    // Flag stale eslint-disable directives across the whole codebase
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'error',
        },
    },

    // Main configuration for TypeScript and React Native files
    {
        files: [
            'src/**/*.{ts,tsx,js,jsx}',
            'modules/*/index.ts',
            'modules/*/src/**/*.{ts,tsx}',
        ],
        languageOptions: {
            parser: require('@typescript-eslint/parser'),
            parserOptions: {
                ecmaVersion: 'latest',
                sourceType: 'module',
                ecmaFeatures: {
                    jsx: true,
                },
                // Enable type-aware linting (uses the nearest tsconfig).
                // Required by rules such as no-floating-promises.
                projectService: true,
                tsconfigRootDir: __dirname,
            },
            globals: {
                // Node/RN/Expo globals (__DEV__, console, process, timers, …) come
                // from eslint-config-expo; only Buffer is not provided by the preset.
                Buffer: 'readonly',
            },
        },
        plugins: {
            '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
            'react-native': require('eslint-plugin-react-native'),
            prettier: require('eslint-plugin-prettier'),
        },
        rules: {
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {argsIgnorePattern: '^_', varsIgnorePattern: '^_'},
            ],
            '@typescript-eslint/no-explicit-any': 'warn',

            // Type-aware correctness rules (require projectService above)
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/no-misused-promises': 'error',
            '@typescript-eslint/await-thenable': 'error',

            'react/prop-types': 'off',
            'react/react-in-jsx-scope': 'off',
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',

            'react-native/no-unused-styles': 'error',
            'react-native/split-platform-components': 'error',
            'react-native/no-color-literals': 'error',

            'no-console': 'warn',
            'no-debugger': 'error',
            'prefer-const': 'error',
            'no-var': 'error',

            'no-unreachable': 'error',
            'no-unused-expressions': 'error',
            'no-useless-return': 'error',

            'prettier/prettier': 'error',
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
    },

    // OCR recognition internals are reachable only through OCR.tsx
    {
        files: ['src/**/*.{ts,tsx,js,jsx}'],
        ignores: ['src/utils/OCR.tsx'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['@utils/OcrRecognition', '**/OcrRecognition'],
                            message: 'Use the OCR functions exported by @utils/OCR instead.',
                        },
                    ],
                },
            ],
        },
    },

    // Paper's Snackbar is reachable only through AppSnackbar (shared durations and layout)
    {
        files: ['src/**/*.{ts,tsx,js,jsx}'],
        ignores: ['src/components/atomic/AppSnackbar.tsx'],
        rules: {
            '@typescript-eslint/no-restricted-imports': [
                'error',
                {
                    paths: [
                        {
                            name: 'react-native-paper',
                            importNames: ['Snackbar'],
                            message: 'Use AppSnackbar from @components/atomic/AppSnackbar instead.',
                        },
                    ],
                },
            ],
        },
    },

    // Test files configuration - follow same rules as main code with minimal exceptions
    {
        files: ['tests/**/*.{ts,tsx,js,jsx}', '**/*.test.{ts,tsx,js,jsx}'],
        languageOptions: {
            parser: require('@typescript-eslint/parser'),
            globals: {
                jest: 'readonly',
                expect: 'readonly',
                test: 'readonly',
                describe: 'readonly',
                beforeEach: 'readonly',
                afterEach: 'readonly',
                beforeAll: 'readonly',
                afterAll: 'readonly',
                it: 'readonly',
            },
        },
        plugins: {
            '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
            'react-native': require('eslint-plugin-react-native'),
            prettier: require('eslint-plugin-prettier'),
        },
        rules: {
            'no-undef': 'off',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            'no-console': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', {argsIgnorePattern: '^_'}],
            'prettier/prettier': 'error',
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
    },

    // Ignore patterns
    {
        ignores: [
            'node_modules/**',
            'build/**',
            'dist/**',
            'coverage/**',
            '*.apk',
            '*.ipa',
            'docs/**',
            'maestro_logs/**',
            '.expo/**',
            'android/app/build/**',
            'ios/build/**',
        ],
    },
]);
