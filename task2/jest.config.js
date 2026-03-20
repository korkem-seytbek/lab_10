export default {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    transform: {
        // Важно: путь должен вести к tsconfig.app.json
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.app.json' }],
    },
    moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};