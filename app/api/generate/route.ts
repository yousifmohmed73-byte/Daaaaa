import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const apiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6Iz8KdWuMSs_9_Rn4U5-SfAOH6lhq0-nUcWb-xCN9oGVA";
    
    const prompt = `اكتب بحثاً أكاديمياً كاملاً باللغة العربية الفصحى لطلاب البكالوريا المصرية بصيغة JSON فقط:
المادة: ${body.subject}
الموضوع: ${body.topic}
السؤال الرئيسي: ${body.mainQuestion}
أسباب الاختيار: ${(body.reason || []).join(" - ")}
عدد الطلاب: ${body.teamCount}
أسماء الطلاب: ${(body.studentNames || []).join(", ") || "طلاب الفريق"}
المشرف: ${body.supervisor}
المدرسة: ${body.school}
التاريخ: ${body.startDate}
الأسئلة الفرعية: ${(body.subQuestions || []).join(" | ")}

أرجع JSON فقط بهذا الشكل:
{
  "introduction": "مقدمة من 3 فقرات",
  "methodology": "المنهجية",
  "sections": [{"title": "عنوان 1", "content": "محتوى 1"}, {"title": "عنوان 2", "content": "محتوى 2"}, {"title": "عنوان 3", "content": "محتوى 3"}],
  "results": "النتائج والتحليل",
  "conclusion": "الخاتمة",
  "references": ["مرجع 1", "مرجع 2", "مرجع 3", "مرجع 4"]
}`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 1.0, maxOutputTokens: 4096, responseMimeType: "application/json" }
      })
    });

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return NextResponse.json({ success: false, error: "AI returned no content" }, { status: 500 });
    }
    const research = JSON.parse(text.replace(/```json/g, "").replace(/```/g, "").trim());
    return NextResponse.json({ success: true, research });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
