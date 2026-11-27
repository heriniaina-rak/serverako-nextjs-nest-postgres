import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service.js';
import { HealthController } from './health.controller.js';
import { NotesController } from './notes/notes.controller.js';

@Module({
  controllers: [HealthController, NotesController],
  providers: [DatabaseService],
})
export class AppModule {}
