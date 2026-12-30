import { MongoClient } from "mongodb";

// 개발 모드의 핫 리로드에서도 연결을 하나만 유지합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

function clicksCollection(uri: string) {
  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  return globalForMongo.mongoClient
    .db("linknamu")
    .collection<ClickDoc>("clicks");
}

/** 클릭 수를 1 늘리고, 늘어난 뒤의 값을 돌려줍니다. */
export async function recordClick(uri: string, linkId: string) {
  const doc = await clicksCollection(uri).findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 0;
}

/** 여러 링크의 클릭 수를 한 번에 가져옵니다. 기록이 없는 링크는 0입니다. */
export async function getClickCounts(uri: string, linkIds: string[]) {
  const docs = await clicksCollection(uri)
    .find({ _id: { $in: linkIds } })
    .toArray();
  const counts = Object.fromEntries(linkIds.map((id) => [id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}
