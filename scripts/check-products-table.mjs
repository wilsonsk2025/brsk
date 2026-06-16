import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';
import { readFileSync } from 'fs';

// Ler DATABASE_URL do ambiente
const envPath = '/home/ubuntu/sk-empilhadeiras-site/.env';
let dbUrl;
try {
  const envContent = readFileSync(envPath, 'utf-8');
  const match = envContent.match(/DATABASE_URL=(.+)/);
  if (match) dbUrl = match[1].trim();
} catch {}

if (!dbUrl) {
  dbUrl = process.env.DATABASE_URL;
}

if (!dbUrl) {
  console.log('DATABASE_URL not found');
  process.exit(1);
}

const conn = await mysql.createConnection(dbUrl);
const [rows] = await conn.execute('SHOW CREATE TABLE products');
console.log(rows[0]['Create Table']);
await conn.end();
