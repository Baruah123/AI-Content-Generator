
import { ContentFormData } from "@/components/ContentForm";

const GEMINI_API_KEY = "AIzaSyBQ5jkiJtKBuUKvIFYwbPfbavgL_6xpXPo";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export const generateContentWithGemini = async (data: ContentFormData): Promise<string> => {
  try {
    // Build the prompt based on the user's form data
    const contentTypeMap: Record<string, string> = {
      'blog-post': 'Blog Post',
      'social-media': 'Social Media Post',
      'email': 'Email',
      'product-description': 'Product Description',
      'ad-copy': 'Ad Copy',
    };
    
    const toneMap: Record<string, string> = {
      'professional': 'professional and authoritative',
      'casual': 'casual and conversational',
      'friendly': 'friendly and approachable',
      'humorous': 'humorous and entertaining',
      'formal': 'formal and structured',
      'persuasive': 'persuasive and convincing',
    };
    
    const lengthText = data.settings.length < 33 ? 'concise' : data.settings.length < 66 ? 'moderate-length' : 'detailed';
    const creativityText = data.settings.creativity < 33 ? 'fact-based and conservative' : data.settings.creativity < 66 ? 'balanced' : 'creative and innovative';
    
    // Construct a detailed prompt for the AI
    const prompt = `Create a ${contentTypeMap[data.contentType].toLowerCase()} about "${data.prompt}".
    Write in a ${toneMap[data.settings.tone]} tone.
    Make it ${lengthText} and use a ${creativityText} approach.
    ${data.settings.includeImages ? 'Include suggestions for images that would complement this content.' : ''}
    Format the response using markdown.`;

    // Make the API request to Gemini
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error:', errorData);
      throw new Error(`API error: ${errorData?.error?.message || response.statusText}`);
    }

    const result = await response.json();
    
    // Extract the text from the response
    if (result.candidates && result.candidates.length > 0 && 
        result.candidates[0].content && result.candidates[0].content.parts) {
      return result.candidates[0].content.parts[0].text;
    } else {
      throw new Error('Unexpected response format from Gemini API');
    }
  } catch (error) {
    console.error('Error generating content with Gemini:', error);
    throw error;
  }
};
