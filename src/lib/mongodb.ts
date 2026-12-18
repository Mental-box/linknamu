import { MongoClient, type Db } from "mongodb";

// 개발 서버의 핫 리로드 때마다 새 연결이 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & { mongoClient?: MongoClient };

/** MONGODB_URI가 설정되지 않았으면 null을 반환합니다. */
export function getDb(): Db | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  return globalForMongo.mongoClient.db("linknamu");
}
