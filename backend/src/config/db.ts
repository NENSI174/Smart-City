import { Pool, PoolConfig } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Configuration object for better readability
const poolConfig: PoolConfig = {
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "smartcity",
  password: process.env.DB_PASSWORD || "password",
  port: Number(process.env.DB_PORT) || 5432,
  
  // 🚀 Performance Updates
  max: 20,              // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // How long a client is allowed to sit idle before being closed
  connectionTimeoutMillis: 2000, // How long to wait before timing out when connecting a new client
};

export const pool = new Pool(poolConfig);

// Export async function to test connection
export async function testConnection() {
  try {
    const client = await pool.connect();
    // Use a simple query to verify the connection is alive
    const res = await client.query('SELECT NOW()'); 
    console.log(`✅ PostgreSQL Connected to: ${process.env.DB_NAME} at ${res.rows[0].now}`);
    client.release();
  } catch (err) {
    console.error("❌ PostgreSQL Connection Error:", err);
    // In production, you might not want to exit immediately, 
    // but for a student project, it's safer to stop if the DB is down.
    process.exit(1); 
  }
}

// Pool global error handler
pool.on("error", (err) => {
  console.error("⚠️ Unexpected PostgreSQL Pool Error:", err);
});