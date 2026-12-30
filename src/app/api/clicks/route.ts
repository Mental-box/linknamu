import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

// 요청마다 DB에서 최신 값을 읽도록 빌드 시점 정적 생성을 막습니다.
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 { [링크 id]: 횟수 } 형태로 한 번에 돌려줍니다. 기록이 없는 링크는 0입니다. */
export async function GET() {
  try {
    const db = getDb();
    if (!db) {
      return Response.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }

    const ids = links.map((link) => link.id);
    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: ids } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
