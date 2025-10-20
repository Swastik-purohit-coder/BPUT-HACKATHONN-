
// Utility: List available Gemini models for this API key and throw if none found
async function logAvailableGeminiModels() {
  if (!GEMINI_API_KEY) return;
  try {
    const url = `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`;
    const res = await fetch(url);
    let data;
    try {
      data = await res.json();
    } catch (err) {
      const raw = await res.text();
      console.error('Gemini ListModels raw response (not JSON):', raw);
      throw new Error('Gemini ListModels did not return JSON.');
    }
    console.log('Gemini ListModels response:', JSON.stringify(data, null, 2));
    if (!data.models || data.models.length === 0) {
      throw new Error('No Gemini models available for this API key.');
    }
    console.log('Available Gemini models for this API key:', data.models.map(m => m.name));
  } catch (e) {
    console.error('Failed to list Gemini models:', e);
    throw e;
  }
}

// GEMINI API Integration for Gyan-Bot AI Chatbot
// This API route handles secure communication with Google's Gemini AI

import { NextResponse } from 'next/server';

// 1. Get the API key from environment variables
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// 2. Check if the API key is missing
if (!GEMINI_API_KEY) {
  console.error('❌ CRITICAL ERROR: GEMINI_API_KEY is not set in environment variables!');
  console.error('Please add GEMINI_API_KEY to your .env file.');
}

/**
 * getGyanBotResponse - Main function to get AI response using REST API
 * @param {string} prompt - The user's question/prompt
 * @param {Array} conversationHistory - Previous messages for context
 * @returns {Promise<string>} - The AI's response text
 */
async function getGyanBotResponse(prompt, conversationHistory = []) {
  try {
    // Check if API key exists
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API not initialized. Please check your API key.');
    }

    // System instruction for Gyan-Bot (Engineering Education Focus)
    const systemInstruction = `You are Gyan-Bot, an AI learning assistant for engineering students in India. 
Your role is to help B.Tech students (1st to 4th year) with:
- Engineering subjects (CSE, ECE, Mechanical, Civil, Electrical)
- Core topics like Data Structures, Algorithms, Digital Electronics, Engineering Mechanics, etc.
- Problem-solving and conceptual understanding
- Exam preparation and study tips

Guidelines:
- Keep responses clear, concise, and student-friendly
- Use examples relevant to Indian engineering curriculum
- Encourage critical thinking
- Be encouraging and supportive
- If asked about non-engineering topics, politely redirect to engineering-related questions
- Provide step-by-step explanations when needed`;

    // Build conversation context
    let fullPrompt = systemInstruction + '\n\n';
    if (conversationHistory && conversationHistory.length > 0) {
      fullPrompt += 'Previous conversation:\n';
      conversationHistory.forEach(msg => {
        fullPrompt += `${msg.role === 'user' ? 'Student' : 'Gyan-Bot'}: ${msg.content}\n`;
      });
      fullPrompt += '\n';
    }
    fullPrompt += `Student: ${prompt}\nGyan-Bot:`;

    // Use the v1 API endpoint with gemini-2.5-flash model (fast and versatile)
    const apiUrl = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Gemini API Error:', errorData);
      throw new Error(errorData.error?.message || 'API request failed');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No response text received from API');
    }

    return text;
  } catch (error) {
    console.error('❌ Error in getGyanBotResponse:', error);
    
    // Handle specific error types
    if (error.message?.includes('API key')) {
      throw new Error('API configuration error. Please contact support.');
    } else if (error.message?.includes('quota')) {
      throw new Error('Service temporarily unavailable. Please try again later.');
    } else if (error.message?.includes('safety')) {
      throw new Error('Your message was flagged by content filters. Please rephrase.');
    } else {
      throw new Error('Failed to get response from AI. Please try again.');
    }
  }
}

/**
 * POST /api/ai-chat
 * Handles incoming chat requests from the frontend
 */
export async function POST(request) {
  // Log available models on first request only
  if (!global.modelsLogged) {
    await logAvailableGeminiModels();
    global.modelsLogged = true;
  }
  try {
    // Check if API key is configured
    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'AI service not configured. Please contact administrator.' },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { prompt, conversationHistory } = body;

    // Validate input
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt provided.' },
        { status: 400 }
      );
    }

    if (prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'Prompt cannot be empty.' },
        { status: 400 }
      );
    }

    if (prompt.length > 2000) {
      return NextResponse.json(
        { error: 'Prompt is too long. Please keep it under 2000 characters.' },
        { status: 400 }
      );
    }

    // Get AI response
    const aiResponse = await getGyanBotResponse(prompt, conversationHistory || []);

    // Return successful response
    return NextResponse.json({
      message: aiResponse,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('❌ API Route Error:', error);

    return NextResponse.json(
      { 
        error: error.message || 'An unexpected error occurred. Please try again.',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/ai-chat
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json({
    status: 'online',
    service: 'Gyan-Bot AI Chat API',
    model: 'gemini-pro',
    configured: !!GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
}
