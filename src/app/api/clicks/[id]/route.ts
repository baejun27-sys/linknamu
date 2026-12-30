import { links } from "@/data/profile";
import { recordClick } from "@/lib/mongodb";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Response.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  try {
    const count = await recordClick(uri, id);
    return Response.json({ count });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
