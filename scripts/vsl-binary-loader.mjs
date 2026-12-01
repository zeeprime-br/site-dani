import { readFile } from 'node:fs/promises';

export async function load(url, context, nextLoad) {
  if (!url.endsWith('.bin')) return nextLoad(url, context);
  const body = await readFile(new URL(url));
  return {
    format: 'module',
    shortCircuit: true,
    source: `const data=Buffer.from(${JSON.stringify(body.toString('base64'))},'base64');export default new Uint8Array(data);`,
  };
}
