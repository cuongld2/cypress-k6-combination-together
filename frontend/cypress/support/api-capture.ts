import fs from 'fs';
import path from 'path';

export function setupApiCaptureTasks(on: (event: string, fn: unknown) => void) {
  const projectRoot = path.join(__dirname, '..', '..');
  on('task', {
    saveApiCalls(data: unknown) {
      const filePath = path.join(projectRoot, 'api-calls.json');
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      return null;
    },
    clearApiCallsFile() {
      const filePath = path.join(projectRoot, 'api-calls.json');
      fs.writeFileSync(filePath, JSON.stringify([]));
      return null;
    },
  });
}
