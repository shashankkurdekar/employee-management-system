
import "server-only";

import mysql from "mysql2/promise";
import type { Pool } from "mysql2/promise";

function getEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

const poolOptions = {
  host: getEnv("DB_HOST"),
  port: Number(process.env.DB_PORT || 3306),
  user: getEnv("DB_USER"),
  password: getEnv("DB_PASSWORD"),
  database: getEnv("DB_NAME"),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

declare global {
  var mysqlPool: Pool | undefined;
}

const pool =
  globalThis.mysqlPool ?? mysql.createPool(poolOptions);

if (process.env.NODE_ENV !== "production") {
  globalThis.mysqlPool = pool;
}

export default pool;
