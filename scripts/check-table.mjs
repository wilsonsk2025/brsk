import mysql from 'mysql2/promise';

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.log('DATABASE_URL not set');
  process.exit(1);
}

const conn = await mysql.createConnection(dbUrl);

// Verificar estrutura real da tabela
const [cols] = await conn.execute('SHOW COLUMNS FROM products');
console.log('=== COLUMNS ===');
for (const col of cols) {
  console.log(`${col.Field} | ${col.Type} | null:${col.Null} | default:${col.Default} | extra:${col.Extra}`);
}

// Tentar um insert mínimo de teste para ver o erro exato
try {
  await conn.execute(
    'INSERT INTO products (slug, brandId, name, `condition`, featured, active, `order`) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ['test-slug-' + Date.now(), 1, 'Test Product', 'new', false, true, 0]
  );
  console.log('\n=== INSERT TEST: SUCCESS ===');
  // Limpar
  await conn.execute("DELETE FROM products WHERE slug LIKE 'test-slug-%'");
} catch (e) {
  console.log('\n=== INSERT TEST ERROR ===');
  console.log(e.message);
}

await conn.end();
