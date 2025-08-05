import { GoogleGenAI } from "@google/genai";
import { Question, QuizConfig, GroundingSource } from '../types';
import { QUESTIONS_PER_QUIZ } from '../constants';

// Initialize the Gemini AI client.
// The API key is assumed to be set in the environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a set of quiz questions for a given topic and difficulty using the Gemini API with Google Search grounding.
 * 
 * @param config The quiz configuration including topic, difficulty, and user info.
 * @returns A promise that resolves to an object containing an array of Question objects and an array of GroundingSource objects.
 * @throws An error if the API call fails or returns an invalid response.
 */
export async function generateQuizQuestions(config: QuizConfig): Promise<{ questions: Question[]; sources: GroundingSource[] }> {
  const model = "gemini-2.5-flash";

  const prompt = `Act as an expert quiz creator. Use your search tool to find information about the subject "${config.subjectName}" (${config.subjectCode}) at ${config.universityName}. Focus on finding course materials, syllabi, or previously asked exam questions to generate a relevant quiz.
Based on your search results, generate ${QUESTIONS_PER_QUIZ} multiple-choice questions about ${config.topic}.
The difficulty level should be ${config.difficulty}.
Each question must have exactly 4 options.
One option must be the correct answer.
For each question, provide a brief explanation for why the answer is correct.
Return the result as a valid JSON object with a single key "questions", which is an array of question objects. Each question object should have these keys: "question", "options" (an array of 4 strings), "correctAnswer", and "explanation". Do not include any other text or markdown formatting outside of the JSON object.`;
  
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
      },
    });

    // Extract sources from grounding metadata. This is required by usage guidelines.
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: GroundingSource[] = groundingChunks
        .map(chunk => chunk.web)
        .filter((web): web is { uri: string; title: string } => !!(web && web.uri && web.title))
        .map(web => ({ uri: web.uri, title: web.title }));

    let jsonText = response.text.trim();
    
    // The model might wrap the JSON in markdown backticks or include other text.
    // This logic extracts the JSON object from the raw string.
    const jsonMatch = jsonText.match(/```(json)?\s*({[\s\S]*?})\s*```/);
    if (jsonMatch && jsonMatch[2]) {
      jsonText = jsonMatch[2];
    } else {
      const startIndex = jsonText.indexOf('{');
      const endIndex = jsonText.lastIndexOf('}');
      if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
        jsonText = jsonText.substring(startIndex, endIndex + 1);
      }
    }

    let parsed;
    try {
        parsed = JSON.parse(jsonText);
    } catch(e) {
        console.error("Failed to parse JSON response. Raw text:", response.text);
        console.error("Attempted to parse:", jsonText);
        throw new Error("The AI model returned an unexpected format. Please try again.");
    }
    
    if (!parsed.questions || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      throw new Error("Invalid response format from API: 'questions' array is missing or empty.");
    }
    
    const validQuestions = parsed.questions.filter(q => 
      q.question && 
      Array.isArray(q.options) && 
      q.options.length === 4 && 
      q.correctAnswer &&
      q.explanation &&
      q.options.includes(q.correctAnswer)
    );

    if (validQuestions.length < parsed.questions.length) {
      console.warn("Some questions were filtered due to incomplete data or incorrect format from the API.");
    }
    
    if (validQuestions.length === 0) {
        throw new Error("No valid questions received from the API. The generated content might not have matched the required format.");
    }

    return { questions: validQuestions, sources };

  } catch (error) {
    console.error("Error generating quiz questions:", error);
    if (error instanceof Error) {
       throw error;
    }
    throw new Error("Failed to generate the quiz due to an unknown error.");
  }
}