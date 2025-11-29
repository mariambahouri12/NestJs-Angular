//src/common-module/common-module.ts
import { Module } from '@nestjs/common';

@Module({
  providers: [
    {
      provide: 'UUID',
      useFactory: async () => {
        const { v4 } = await import('uuid'); // import dynamique compatible CJS
        return v4;
      },
    },
  ],
  exports: ['UUID'],
})
export class CommonModuleModule {}
