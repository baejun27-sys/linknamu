import { MongoClient } from "mongodb";

// 개발 모드의 핫 리로드에서도 연결을 하나만 유지합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

export async function recordClick(uri: string, linkId: string) {
  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  await globalForMongo.mongoClient
    .db("linknamu")
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
