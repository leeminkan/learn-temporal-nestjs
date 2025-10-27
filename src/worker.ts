import { Worker, NativeConnection } from '@temporalio/worker';
import * as activities from './temporal/activities';

async function run() {
  // Use environment variable for the connection
  const connection = await NativeConnection.connect({
    address: process.env.TEMPORAL_ADDRESS || 'localhost:7233',
  });

  const worker = await Worker.create({
    connection, // Pass the connection object
    workflowsPath: require.resolve('./temporal/workflows'),
    activities,
    taskQueue: 'hello-world',
  });

  await worker.run();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
