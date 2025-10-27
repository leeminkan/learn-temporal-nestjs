import { Module } from '@nestjs/common';
import { Client, Connection } from '@temporalio/client';

export const TEMPORAL_CLIENT = 'TEMPORAL_CLIENT';

@Module({
  providers: [
    {
      provide: TEMPORAL_CLIENT,
      useFactory: async () => {
        const connection = await Connection.connect({
          address: process.env.TEMPORAL_ADDRESS || 'localhost:7233',
        });
        return new Client({
          connection,
        });
      },
    },
  ],
  exports: [TEMPORAL_CLIENT],
})
export class TemporalModule {}
