import mongoose from 'mongoose';

let dbConnected = false;

export const isDatabaseConnected = () => dbConnected && mongoose.connection.readyState === 1;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri || uri.includes('<username>') || uri.includes('<cluster>')) {
    console.warn(
      '[DB] MONGODB_URI is not configured yet. API will run in degraded mode until a valid MongoDB Atlas URI is set in backend/.env.'
    );
    dbConnected = false;
    return false;
  }

  try {
    const dbName = process.env.MONGODB_DB_NAME?.trim();
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      ...(dbName ? { dbName } : {}),
    });
    dbConnected = true;
    console.log(`[DB] Connected to MongoDB Atlas successfully${dbName ? ` (db: ${dbName})` : ''}.`);

    mongoose.connection.on('disconnected', () => {
      dbConnected = false;
      console.warn('[DB] MongoDB disconnected.');
    });

    mongoose.connection.on('reconnected', () => {
      dbConnected = true;
      console.log('[DB] MongoDB reconnected.');
    });

    return true;
  } catch (error) {
    dbConnected = false;
    console.error('[DB] Failed to connect to MongoDB Atlas:', error.message);
    return false;
  }
}
