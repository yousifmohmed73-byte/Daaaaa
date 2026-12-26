import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AQ.Ab8RN6Iz8KdWuMSs_9_Rn4U5-SfAOH6lhq0-nUcWb-xCN9oGVA");

export type ResearchInput = {
  subject: string;
  topic: string;
  mainQuestion: string;
  reason: string[];
  teamCount: number;
  studentNames: string[];
  supervisor: string;
  school: string;
  startDate: string;
  subQuestions: string[];
};

export async function generateResearch(input: ResearchInput) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: { temperature: 1.0, maxOutputTokens: 4096 },
  });

  const prompt = `أنت باحث أكاديمي مصري. اكتب مشروع بحثي كامل بالعربية الفصحى لطلاب البكالوريا.
المادة: ${input.subject}
عنوان المشروع: ${input.topic}
السؤال الرئيسي: ${input.mainQuestion}
سبب الاختيار: ${input.reason.join(" - ")}
عدد الطلاب: ${input.teamCount}
الأسماء: ${input.studentNames.join(", ") || "طلاب الفريق"}
المشرف: ${input.supervisor}
المدرسة: ${input.school}
التاريخ: ${input.startDate}
الأسئلة الفرعية: ${input.subQuestions.join(" | ")}

اكتب البحث في صيغة JSON فقط بدون أي كلام إضافي:
{
  "introduction": "مقدمة 3 فقرات",
  "methodology": "المنهجية",
  "sections": [{"title":"...","content":"..."}, {"title":"...","content":"..."}, {"title":"...","content":"..."}],
  "results": "النتائج",
  "conclusion": "الخاتمة",
  "references": ["مرجع 1", "مرجع 2", "مرجع 3", "مرجع 4"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();
  return JSON.parse(text);
}
