import { MongoClient, type Db, type MongoClientOptions } from "mongodb";

const DEFAULT_DATABASE_NAME = "actionproof";

const PLACEHOLDER_TOKENS = [
  "YOUR_URL_ENCODED_PASSWORD",
  "<NEW_DB_PASSWORD>",
  "<db_password>",
  "<password>",
  "<username>",
  "<cluster-host>",
] as const;

const CLIENT_OPTIONS: MongoClientOptions = {
  appName: "actionproof",
  maxPoolSize: 10,
  minPoolSize: 0,
  serverSelectionTimeoutMS: 8000,
  connectTimeoutMS: 8000,
};

interface MongoGlobalCache {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
}

declare global {
  var __actionProofMongoCache: MongoGlobalCache | undefined;
}

export class MongoConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MongoConfigError";
  }
}

function assertServerSide(): void {
  if (typeof window !== "undefined") {
    throw new Error("src/lib/mongodb.ts must only be used on the server.");
  }
}

function getCache(): MongoGlobalCache {
  if (!globalThis.__actionProofMongoCache) {
    globalThis.__actionProofMongoCache = {
      client: null,
      promise: null,
    };
  }
  return globalThis.__actionProofMongoCache;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new MongoConfigError(
      "MONGODB_URI is not set. Add it to .env.local before connecting."
    );
  }

  if (PLACEHOLDER_TOKENS.some((token) => uri.includes(token))) {
    throw new MongoConfigError(
      "MONGODB_URI still contains a placeholder value. Replace it in .env.local with your actual credentials."
    );
  }

  if (!uri.startsWith("mongodb+srv://") && !uri.startsWith("mongodb://")) {
    throw new MongoConfigError(
      "MONGODB_URI must use the mongodb+srv:// or mongodb:// protocol."
    );
  }

  return uri;
}

function resolveDatabaseName(uri: string): string {
  try {
    const schemeEnd = uri.indexOf("://");
    const afterScheme = schemeEnd >= 0 ? uri.slice(schemeEnd + 3) : uri;
    const queryStart = afterScheme.indexOf("?");
    const withoutQuery =
      queryStart >= 0 ? afterScheme.slice(0, queryStart) : afterScheme;
    const pathStart = withoutQuery.indexOf("/");
    if (pathStart < 0) return DEFAULT_DATABASE_NAME;

    const dbName = withoutQuery.slice(pathStart + 1).trim();
    return dbName.length > 0 ? decodeURIComponent(dbName) : DEFAULT_DATABASE_NAME;
  } catch {
    return DEFAULT_DATABASE_NAME;
  }
}

/**
 * Returns a reusable, hot-reload-safe MongoClient instance.
 * Intended exclusively for server-side execution (Route Handlers, Server Actions, RSC).
 */
export async function getMongoClient(): Promise<MongoClient> {
  assertServerSide();

  const uri = getMongoUri();
  const cache = getCache();

  if (cache.client) {
    return cache.client;
  }

  if (!cache.promise) {
    const client = new MongoClient(uri, CLIENT_OPTIONS);
    cache.promise = client
      .connect()
      .then((connectedClient) => {
        cache.client = connectedClient;
        return connectedClient;
      })
      .catch((error: unknown) => {
        cache.promise = null;
        cache.client = null;
        throw error;
      });
  }

  return cache.promise;
}

/**
 * Returns the configured ActionProof MongoDB database handle.
 */
export async function getDatabase(databaseName?: string): Promise<Db> {
  assertServerSide();

  const client = await getMongoClient();
  const uri = getMongoUri();
  return client.db(databaseName ?? resolveDatabaseName(uri));
}

/**
 * Connects to MongoDB Atlas and runs a lightweight ping command.
 */
export async function pingDatabase(): Promise<{
  database: string;
  ping: number;
  latencyMs: number;
}> {
  assertServerSide();

  const startedAt = Date.now();
  const db = await getDatabase();
  const result = await db.command({ ping: 1 });
  const okValue = typeof result.ok === "number" ? result.ok : 0;

  if (okValue !== 1) {
    throw new Error("MongoDB ping command did not return ok=1.");
  }

  return {
    database: db.databaseName,
    ping: okValue,
    latencyMs: Date.now() - startedAt,
  };
}
