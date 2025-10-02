import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { condition, language, sources } = body;

    const response = {
      title:
        language === "ar"
          ? `${condition || "الحالة"} — دليل المريض`
          : `${condition || "Condition"} — Patient Guide`,
      sections: [
        {
          heading: language === "ar" ? "ما هو؟" : "What is it?",
          text:
            language === "ar"
              ? "هذا شرح مبسط عن الحالة."
              : "This is a basic explanation of the condition.",
          citations: sources?.length
            ? sources
            : ["https://who.int/example", "https://cdc.gov/example"],
        },
        {
          heading: language === "ar" ? "كيفية التعامل" : "How to manage",
          text:
            language === "ar"
              ? "بعض النصائح لإدارة الحالة."
              : "Some tips on how to manage the condition.",
          citations: ["https://example.com/manage"],
        },
      ],
      lineage: {
        createdAt: new Date().toISOString(),
        sourcesCount: sources?.length || 2,
      },
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to generate patient education guide" },
      { status: 500 }
    );
  }
}
