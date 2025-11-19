import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

declare global {
  // allow global var reuse during hot reload
  var _mongoose: {
    conn: any;
    promise: any;
  };
}

let cached = global._mongoose || { conn: null, promise: null };

export async function connectToDB() {
  // Throw here (not during module import)
  if (!MONGODB_URI) {
    throw new Error("Missing MONGODB_URI in env");
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI)
      .then((mongoose) => mongoose)
      .catch((err) => {
        console.error("MongoDB connection error:", err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  global._mongoose = cached;

  return cached.conn;
}
