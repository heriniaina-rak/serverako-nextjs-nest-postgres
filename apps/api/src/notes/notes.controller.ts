import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post } from '@nestjs/common';
import { DatabaseService } from '../database.service.js';

@Controller('notes')
export class NotesController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  async list() {
    const { rows } = await this.db.pool.query(
      'select id, text, created_at as "createdAt" from notes order by id desc limit 50',
    );
    return rows;
  }

  @Post()
  async create(@Body() body: { text?: unknown }) {
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    if (!text || text.length > 500) throw new BadRequestException('text : 1 à 500 caractères');
    const { rows } = await this.db.pool.query(
      'insert into notes (text) values ($1) returning id, text, created_at as "createdAt"',
      [text],
    );
    return rows[0];
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.db.pool.query('delete from notes where id = $1', [id]);
  }
}
