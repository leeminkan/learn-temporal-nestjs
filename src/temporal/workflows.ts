import { proxyActivities } from '@temporalio/workflow';
// Only import types from the activities file to avoid pulling in non-deterministic code.
import type * as activities from './activities';

const { createGreeting, createGoodBye } = proxyActivities<typeof activities>({
  startToCloseTimeout: '1 minute',
  retry: {
    maximumAttempts: 3,
  },
});

// A workflow is an async function.
export async function exampleWorkflow(name: string): Promise<string> {
  console.log(`Workflow started for name: ${name}`);
  const result = await createGreeting(name);
  await createGoodBye(name);
  return result;
}
