const { Client } = require('pg');

const client = new Client({
  host: 'db.rbumhkkooygfmtzdebtl.supabase.co',
  port: 5432,
  user: 'postgres',
  password: 'Altagi@020',
  database: 'postgres',
  ssl: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  try {
    await client.connect();
    console.log('✅ Successfully connected to PostgreSQL!');
    
    const result = await client.query('SELECT email, role FROM users LIMIT 2');
    console.log('Users in database:', result.rows);
    
    await client.end();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();
