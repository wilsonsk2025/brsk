import mysql from 'mysql2/promise';

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) { console.log('DATABASE_URL not set'); process.exit(1); }

const conn = await mysql.createConnection(dbUrl);

const statements = [
  `CREATE TABLE IF NOT EXISTS products (
    id int AUTO_INCREMENT NOT NULL,
    slug varchar(128) NOT NULL,
    brandId int NOT NULL,
    name varchar(256) NOT NULL,
    shortDescription varchar(512),
    description text,
    category varchar(64),
    condition enum('new','used') NOT NULL DEFAULT 'new',
    images json,
    technicalSpecs json,
    pdfUrl text,
    featured boolean NOT NULL DEFAULT false,
    active boolean NOT NULL DEFAULT true,
    \`order\` int DEFAULT 0,
    createdAt timestamp NOT NULL DEFAULT (now()),
    updatedAt timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY products_slug_unique (slug)
  )`,
  `CREATE TABLE IF NOT EXISTS site_content (
    id int AUTO_INCREMENT NOT NULL,
    \`key\` varchar(128) NOT NULL,
    value text,
    type enum('text','number','json','html') NOT NULL DEFAULT 'text',
    label varchar(256),
    updatedAt timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY site_content_key_unique (\`key\`)
  )`
];

for (const sql of statements) {
  try {
    await conn.execute(sql);
    const name = sql.match(/CREATE TABLE IF NOT EXISTS (\w+)/)?.[1];
    console.log('✓ Created:', name);
  } catch (e) {
    console.log('✗ Error:', e.message);
  }
}

const [rows] = await conn.execute('SHOW TABLES');
console.log('\nAll tables:', rows.map(r => Object.values(r)[0]).join(', '));
await conn.end();
