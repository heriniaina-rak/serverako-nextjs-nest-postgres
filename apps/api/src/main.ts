import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
app.enableShutdownHooks();
// Service privé : seul le frontend du projet le joint, par le réseau privé de Serverako.
await app.listen(Number(process.env.PORT ?? 3001), '0.0.0.0');
