import dns from "node:dns";
import { MongoClient, Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const DNS_FALLBACK_CODES = new Set([
  "ENOTFOUND",
  "ESERVFAIL",
  "ECONNREFUSED",
  "ETIMEOUT",
  "EAI_AGAIN",
]);

function isSrvDnsError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const { code, syscall, message } = err as {
    code?: string;
    syscall?: string;
    message?: string;
  };
  return (
    (syscall === "querySrv" || (typeof message === "string" && message.includes("querySrv"))) &&
    Boolean(code && DNS_FALLBACK_CODES.has(code))
  );
}

async function connectWithRetry(uri: string): Promise<MongoClient> {
  const client = new MongoClient(uri);
  try {
    return await client.connect();
  } catch (err) {
    await client.close().catch(() => {});
    if (uri.startsWith("mongodb+srv://") && isSrvDnsError(err)) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      const retryClient = new MongoClient(uri);
      return await retryClient.connect();
    }
    throw err;
  }
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || "tidal_heaven";

  if (!uri) {
    throw new Error("Please define MONGODB_URI in environment variables");
  }

  if (!global._mongoClientPromise) {
    global._mongoClientPromise = connectWithRetry(uri).catch((err) => {
      global._mongoClientPromise = undefined;
      throw err;
    });
  }

  const connected = await global._mongoClientPromise;
  return connected.db(dbName);
}
