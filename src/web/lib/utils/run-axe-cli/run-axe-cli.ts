import { execSync } from 'child_process';

const runAxeCli = async (baseUrl: string, routes: Array<string>): Promise<void> => {
    const results = []

    for (const route of routes) {
        const target = `${baseUrl}/${route}`;
        console.log(`Running axe WCAG compliance test on : ${target}`);
        try {
            await execSync(`npx axe ${target} --tags wcag21aa`, { stdio: 'inherit' });
        } catch (error) {
            console.error(`Accessibility test failed for ${target}`, error);
        }

    }
}

export { runAxeCli };