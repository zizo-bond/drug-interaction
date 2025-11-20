import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SeverityLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDrugInteractions = async (drugs: string[]): Promise<AnalysisResult> => {
  if (drugs.length < 2) {
    throw new Error("الرجاء إدخال دواءين على الأقل للتحقق من التداخلات.");
  }

  // تحسين صياغة الأمر للحصول على دقة طبية أعلى
  const prompt = `
    قم بتحليل قائمة الأدوية التالية للكشف عن التداخلات الدوائية (Drug-Drug Interactions).
    الأدوية: ${drugs.join(", ")}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: `
        أنت صيدلي سريري (Clinical Pharmacist) خبير ومستشار دوائي.
        مهمتك هي تحليل قائمة الأدوية المقدمة بدقة علمية عالية جداً للكشف عن أي تداخلات دوائية.
        
        القواعد:
        1. استخدم مصادر علمية موثوقة في تحليلك.
        2. الإجابة يجب أن تكون باللغة العربية الفصحى السليمة والواضحة.
        3. إذا كان هناك دواء غير معروف أو مكتوب بشكل خاطئ، اذكر ذلك في الملخص.
        4. صنف الخطورة بدقة (HIGH: يهدد الحياة أو يتطلب تدخل، MODERATE: يتطلب تعديل جرعة أو مراقبة، LOW: تداخل طفيف).
        5. ركز في "التعامل الطبي" على خطوات عملية للمريض أو الطبيب (مثل: فصل الجرعات، تقليل الجرعة، استبدال الدواء).
      `,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "ملخص تنفيذي دقيق للحالة، يذكر عدد التداخلات وأهمها، وهل الأدوية آمنة للدمج أم لا.",
          },
          disclaimer: {
            type: Type.STRING,
            description: "نص إخلاء مسؤولية يؤكد أن هذه النتائج مساعدة ولا تغني عن استشارة الطبيب.",
          },
          interactions: {
            type: Type.ARRAY,
            description: "قائمة مفصلة بالتداخلات.",
            items: {
              type: Type.OBJECT,
              properties: {
                drug1: { type: Type.STRING, description: "الاسم العلمي أو التجاري للدواء الأول" },
                drug2: { type: Type.STRING, description: "الاسم العلمي أو التجاري للدواء الثاني" },
                severity: {
                  type: Type.STRING,
                  enum: [SeverityLevel.HIGH, SeverityLevel.MODERATE, SeverityLevel.LOW, SeverityLevel.UNKNOWN],
                  description: "مستوى خطورة التداخل"
                },
                description: { type: Type.STRING, description: "وصف دقيق للتأثير السريري المتوقع (ماذا سيشعر المريض؟)" },
                mechanism: { type: Type.STRING, description: "الآلية الدوائية (Pharmacokinetics/Pharmacodynamics) بشكل مبسط وعلمي." },
                management: { type: Type.STRING, description: "التوصيات السريرية المحددة للتعامل مع التداخل." },
              },
              required: ["drug1", "drug2", "severity", "description", "mechanism", "management"]
            }
          }
        },
        required: ["summary", "interactions", "disclaimer"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("لم يتم استلام رد من الخادم.");
  }

  try {
    return JSON.parse(text) as AnalysisResult;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("حدث خطأ أثناء معالجة البيانات الطبية.");
  }
};