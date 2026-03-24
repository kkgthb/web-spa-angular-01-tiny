// DEBUG:  npx vitest run lib

import { runAxeCli } from './run-axe-cli';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('runAxeCli', () => {
    let execSyncSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        execSyncSpy = vi.spyOn(require('child_process'), 'execSync').mockImplementation(() => { });
    });

    afterEach(() => {
        execSyncSpy.mockRestore();
    });

    it('should call execSync for each route with correct arguments', async () => {
        const baseUrl = 'http://localhost:4200';
        const routes = ['about'];

        await runAxeCli(baseUrl, routes);

        expect(execSyncSpy).toHaveBeenCalledTimes(routes.length);
        expect(execSyncSpy).toHaveBeenCalledWith(
            `npx axe ${baseUrl}/about --tags wcag21aa`,
            { stdio: 'inherit' }
        );
    }, 30000);

    it('should log error if execSync throws', async () => {
        execSyncSpy.mockImplementation(() => { throw new Error('fail'); });
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

        await runAxeCli('http://localhost:4200', ['broken']);

        expect(consoleErrorSpy).toHaveBeenCalledWith(
            expect.stringContaining('Accessibility test failed for'),
            expect.any(Error)
        );

        consoleErrorSpy.mockRestore();
    }, 30000);
});