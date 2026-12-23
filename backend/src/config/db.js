import mongoose from 'mongoose';

let dbConnected = false;
let connectPromise = null;

export const isDatabaseConnected = () => dbConnected && mongoose.connection.readyState === 1;

export async function connectDatabase() {
  if (isDatabaseConnected()) return true;
  if (connectPromise) return connectPromise;

  const uri = process.env.MONGODB_URI?.trim();

  if (!uri || uri.includes('<username>') || uri.includes('<cluster>')) {
    console.warn(
      '[DB] MONGODB_URI is not configured yet. API will run in degraded mode until a valid MongoDB Atlas URI is set in backend/.env.'
    );
    dbConnected = false;
    return false;
  }

  const dbName = process.env.MONGODB_DB_NAME?.trim();
  connectPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 8000,
      ...(dbName ? { dbName } : {}),
    })
    .then(() => {
      dbConnected = true;
      console.log(`[DB] Connected to MongoDB Atlas successfully${dbName ? ` (db: ${dbName})` : ''}.`);

      mongoose.connection.on('disconnected', () => {
        dbConnected = false;
      });

      mongoose.connection.on('reconnected', () => {
        dbConnected = true;
      });

      return true;
    })
    .catch((error) => {
      dbConnected = false;
      console.error('[DB] Failed to connect to MongoDB Atlas:', error.message);
      return false;
    })
    .finally(() => {
      connectPromise = null;
    });

  return connectPromise;
}
