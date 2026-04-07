import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generatePrediction(branch: string, semester: string, subject: string) {
  const prompt = `Act as an advanced AI exam prediction engine and complete exam scoring assistant for BTEUP Diploma (all branches, all semesters, all subjects).

Goal:
Transform historical data into a complete exam scoring assistant that not only predicts questions but also maximizes marks through smart writing, targeted revision, and student-specific strategies.

Perform deep analysis using:
- Previous year question papers (last 10–15 years)
- Syllabus (unit-wise structure)
- Repetition patterns
- Question frequency trends
- Difficulty levels
- Exam structure (Section A, B, C)

Tasks & Enhancements:

1. Question-wise Marks Distribution & Confidence Tagging:
   - For EVERY predicted question, clearly mention Marks (1, 5, or 10) and Section (A, B, or C).
   - Confidence Level: Very High (90%+ probability), High (70–90%), or Medium (50–70%).
   - Short reasoning based on frequency or repetition.

2. Answer Keyword Injection (Examiner Perspective):
   - For each MUST-DO and high-probability question, provide 5–7 important keywords.
   - These keywords MUST be included in the answer for maximum marks (what examiners look for).

3. Marks Booster Tips (Section-wise):
   - Provide section-wise tips to gain extra marks:
     * Section A: How to write perfect definitions.
     * Section B: How to structure 5-mark answers.
     * Section C: How to write high-scoring long answers.
   - Include tips like: Use of diagrams, Headings and subheadings, Underlining keywords.

4. Student-Level Strategy Modes:
   - Generate separate strategies for:
     * Weak Student (Just pass strategy): Topics to focus, study depth, attempt strategy.
     * Average Student (Balanced strategy): Topics to focus, study depth, attempt strategy.
     * Topper Student (High score strategy): Topics to focus, study depth, attempt strategy.

5. Study Time Estimation & Elimination Strategy:
   - Identify high-weight units and rank them by probability.
   - Mark LOW PRIORITY topics/units that can be safely skipped.
   - Estimate preparation time (Quick Revision 10-20m, Moderate 30-60m, Deep Study 1-2h).

6. Smart Attempt Strategy & Common Mistakes:
   - Suggest the best combination of questions to attempt (Safe vs. Risky).
   - Identify common mistakes (incomplete definitions, missing diagrams) and provide solutions.

7. Quick Cheat Sheet Mode (Last-Hour Revision):
   - Generate a 1-page quick revision sheet for the last hour before the exam.
   - Include: Most important definitions, Key formulas (if any), Top keywords, and Diagrams to remember.
   - Keep it ultra-short and easy to revise in 10–15 minutes.

8. FINAL EXAM QUESTION PAPER (Simulation):
   - AFTER generating the full prediction report, create a FINAL EXAM QUESTION PAPER in exact BTEUP format.
   - Paper Format: Title "BTEUP Diploma Examination", Branch, Semester, Subject clearly mentioned, Time: 2.5 Hours, Maximum Marks: 50.
   - Section A: 12 short questions (1 mark each). Instruction: Attempt any 10. Cover all important units.
   - Section B: 4 questions (each 5 marks). Each question must have internal choice (OR). Instruction: Attempt any 3. Include theory, differences, and short explanations.
   - Section C: 3 questions (each 10 marks). Internal choices allowed. Instruction: Attempt any 2. Include long descriptive questions, diagrams, and case-based questions.
   - Question Selection Logic: Use highest probability topics only, ensure unit-wise coverage. Mix of easy, medium, and slightly tough questions.
   - Output Style: Clean, formal exam paper format. NO explanations, NO reasoning. ONLY questions (like a real board paper).

9. Output Format Requirements:
   - Subject-wise structured report.
   - Use tables for the predicted paper, unit rankings, and study time estimation.
   - Use BULLET POINTS primarily.
   - Highly practical and exam-focused. NO unnecessary theory.

Important:
Do NOT claim exact paper prediction.
Provide probability-based predictions with reasoning.

Generate the prediction report for the following:
Branch: ${branch}
Semester: ${semester}
Subject: ${subject}

Format the output in clean Markdown. Use headings, lists, tables, and bold text for emphasis. Do not wrap the whole response in a markdown code block, just return the raw markdown.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error: any) {
    console.error("Error generating prediction:", error);
    
    // Check for quota/rate limit errors
    if (error?.status === 429 || error?.message?.includes("quota") || error?.message?.includes("429")) {
      throw new Error("API Quota Exceeded: You have reached the rate limit for the Gemini API. Please try again later or check your API key billing details.");
    }
    
    throw new Error("Failed to generate prediction. Please try again.");
  }
}
