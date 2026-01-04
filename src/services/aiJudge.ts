import { CreateMLCEngine, MLCEngine } from "@mlc-ai/web-llm";

// We use a smaller optimized model for browser
const MODEL_ID = "Llama-3-8B-Instruct-q4f32_1-MLC";
// OR "Gemma-2-2b-it-q4f32_1-MLC" for faster load

let engine: MLCEngine | null = null;

export const initAI = async (
    onProgress: (progress: number, msg: string) => void
) => {
    if (engine) return engine;

    try {
        engine = await CreateMLCEngine(MODEL_ID, {
            initProgressCallback: (report) => {
                onProgress(report.progress, report.text);
            },
        });
        return engine;
    } catch (error) {
        console.error("Failed to load WebLLM", error);
        throw error;
    }
};

export const scorePromptWithAI = async (
    target: string,
    userPrompt: string,
    goodExamples: string
): Promise<{ score: number; feedback: string }> => {
    if (!engine) {
        throw new Error("AI Engine not initialized");
    }

    const systemPrompt = `You are a strict Prompt Engineering Judge. 
  Your goal is to evaluate if a user's prompt matches the "Good Prompting Principles" demonstrated in the examples.
  
  Desired Output for the prompt to generate:
  "${target}"

  Reference "Good Prompt" style:
  "${goodExamples}"

  Rules:
  1. Score from 0 to 100.
  2. Be critical. High scores (80+) require specific keywords and structure.
  3. Provide 1 sentence of constructive feedback.
  
  Return format strictly in JSON:
  {
    "score": number,
    "feedback": "string"
  }`;

    const response = await engine.chat.completions.create({
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Here is the user's prompt:\n"${userPrompt}"` }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }, // Llama-3 supports json mode
    });

    try {
        const result = JSON.parse(response.choices[0].message.content || "{}");
        return {
            score: result.score || 0,
            feedback: result.feedback || "Could not evaluate.",
        };
    } catch (e) {
        // Fallback parsing if JSON mode fails or model yaps
        const text = response.choices[0].message.content || "";
        const scoreMatch = text.match(/score"?:?\s*(\d+)/i);
        return {
            score: scoreMatch ? parseInt(scoreMatch[1]) : 50,
            feedback: text.slice(0, 100),
        };
    }
};

// Fallback heuristic scorer
export const scoreHeuristic = (
    userPrompt: string,
    goodKeywords: string[],
    badKeywords: string[]
) => {
    let score = 50;
    const lowerPrompt = userPrompt.toLowerCase();

    goodKeywords.forEach(k => {
        if (lowerPrompt.includes(k.toLowerCase())) score += 10;
    });

    badKeywords.forEach(k => {
        if (lowerPrompt.includes(k.toLowerCase())) score -= 15;
    });

    return {
        score: Math.min(Math.max(score, 0), 100),
        feedback: "AI Offline. Scored based on keywords.",
    };
};
