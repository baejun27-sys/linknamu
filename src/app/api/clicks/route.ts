import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

export async function GET() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Response.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  try {
    const counts = await getClickCounts(
      uri,
      links.map((link) => link.id),
    );
    return Response.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json(
      { error: "클릭 수를 가져오지 못했습니다." },
      { status: 500 },
    );
  }
}
