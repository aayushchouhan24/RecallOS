import mongoose from 'mongoose';

// MONGODB_URI if set; otherwise an in-memory MongoDB so the app runs with no database account.
// shortcut: in-memory data is lost on restart, set MONGODB_URI for real use.
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function resolveUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const server = await MongoMemoryServer.create();
  console.info('No MONGODB_URI: using an in-memory MongoDB');
  return server.getUri('recallos');
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = resolveUri().then((uri) => mongoose.connect(uri, opts));
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
