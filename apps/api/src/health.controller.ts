import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { DatabaseService } from './database.service.js';

@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  async health() {
    try {
      await this.db.pool.query('select 1');
      return { ok: true, database: 'ok' };
    } catch {
      throw new ServiceUnavailableException({ ok: false, database: 'injoignable' });
    }
  }
}
