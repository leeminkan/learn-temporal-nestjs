import { Inject, Injectable } from '@nestjs/common';
import { Client } from '@temporalio/client';
import { TEMPORAL_CLIENT } from './temporal/temporal.module';
import { exampleWorkflow } from './temporal/workflows';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AppService {
  constructor(
    @Inject(TEMPORAL_CLIENT) private readonly temporalClient: Client,
  ) {}

  async startGreetingWorkflow(): Promise<string> {
    const handle = await this.temporalClient.workflow.start(exampleWorkflow, {
      // type inference works! args: [name: string]
      args: ['Temporal'],
      taskQueue: 'hello-world',
      // in a real app, use a business ID, like an order ID or a user ID
      workflowId: 'workflow-' + uuidv4(),
    });

    console.log(`Started workflow ${handle.workflowId}`);

    // You can optionally wait for the result:
    const result = await handle.result();
    console.log(`Workflow result: ${result}`);

    return `Workflow ${handle.workflowId} completed with result: "${result}"`;
  }
}
