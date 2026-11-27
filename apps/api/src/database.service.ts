import { Injectable, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import pg from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  readonly pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 });

  /** Schéma créé au démarrage : pas d'outil de migration pour ce modèle. */
  async onModuleInit() {
    await this.pool.query(
      `create table if not exists notes (
         id serial primary key,
         text text not null check (length(text) between 1 and 500),
         created_at timestamptz not null default now()
       )`,
    );
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
