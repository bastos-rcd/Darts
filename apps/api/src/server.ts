import { buildApp } from '@/app';

const app = await buildApp();

await app.listen({ port: 3000 });
