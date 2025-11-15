import OpenAI from 'openai';
import { Query, MagicVariable, ResponseType, ResearchResponse } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  date?: string;
}

/**
 * Perform web search using DuckDuckGo (via SerpAPI or similar)
 * For demo purposes, we'll use a simplified approach
 */
async function performWebSearch(query: string): Promise<SearchResult[]> {
  // In production, you'd use SerpAPI, Google Custom Search, or DuckDuckGo API
  // For now, we'll simulate with OpenAI's knowledge
  try {
    // Fallback: Use OpenAI to generate search context
    return [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

/**
 * Determine the response type based on the question
 */
function detectResponseType(question: string): ResponseType {
  const lowerQuestion = question.toLowerCase();
  
  // Boolean questions
  if (
    lowerQuestion.startsWith('are they') ||
    lowerQuestion.startsWith('is he') ||
    lowerQuestion.startsWith('is she') ||
    lowerQuestion.startsWith('has he') ||
    lowerQuestion.startsWith('has she') ||
    lowerQuestion.startsWith('have they') ||
    lowerQuestion.startsWith('does') ||
    lowerQuestion.startsWith('did') ||
    lowerQuestion.startsWith('can') ||
    lowerQuestion.startsWith('was') ||
    lowerQuestion.includes('? yes or no')
  ) {
    return 'boolean';
  }
  
  // Specific answer questions (who, what, when, where, which)
  if (
    lowerQuestion.startsWith('what year') ||
    lowerQuestion.startsWith('what is') ||
    lowerQuestion.startsWith('what was') ||
    lowerQuestion.startsWith('what are') ||
    lowerQuestion.startsWith('what name') ||
    lowerQuestion.startsWith('which') ||
    lowerQuestion.startsWith('who') ||
    lowerQuestion.startsWith('when')
  ) {
    return 'specific';
  }
  
  // Everything else is contextual
  return 'contextual';
}

/**
 * Extract magic variables from research data using AI
 */
async function extractMagicVariables(
  query: Query,
  searchResults: SearchResult[]
): Promise<MagicVariable[]> {
  const responseType = detectResponseType(query.question);
  
  const prompt = `You are a research assistant. Based on the following query and context, extract structured information as "magic variables".

Query Type: ${query.type}
Input: ${query.input}
Question: ${query.question}

${searchResults.length > 0 ? `Search Results:\n${searchResults.map((r, i) => `${i + 1}. ${r.title}\n   URL: ${r.url}\n   Snippet: ${r.snippet}\n`).join('\n')}` : 'Use your knowledge to answer this question.'}

Please extract relevant information and format it as JSON with the following structure:
{
  "variables": [
    {
      "name": "variable_name_in_snake_case",
      "value": "the actual value (string, boolean, number, or null)",
      "type": "${responseType}",
      "confidence": 0.0-1.0,
      "reasoning": "brief explanation of how you determined this value",
      "sources": [
        {
          "url": "source_url",
          "title": "source_title",
          "snippet": "relevant_snippet",
          "date": "date_if_available"
        }
      ]
    }
  ]
}

Important:
- Extract separate variables for each distinct question in the query
- For boolean questions, use true/false for the value
- For specific answers, use strings or numbers
- For contextual information, provide detailed strings
- Always include at least one source if possible (use real URLs when available, or plausible URLs if not)
- Be accurate and cite your sources
- If you cannot determine a value with confidence, set value to null but still include the variable with low confidence`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful research assistant that extracts structured information from queries. Always respond with valid JSON only. Extract multiple variables if the question contains multiple sub-questions.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const parsed = JSON.parse(content);
    return parsed.variables || [];
  } catch (error) {
    console.error('Error extracting magic variables:', error);
    
    // Fallback: Create a basic variable structure
    return [
      {
        name: 'answer',
        value: null,
        type: responseType,
        confidence: 0,
        sources: [],
        reasoning: 'Error occurred during extraction',
      },
    ];
  }
}

/**
 * Main research function
 */
export async function researchQuery(query: Query): Promise<ResearchResponse> {
  // Build search query
  const searchQuery = `${query.type === 'company' ? 'company' : 'person'} ${query.input} ${query.question}`;
  
  // Perform web search
  const searchResults = await performWebSearch(searchQuery);
  
  // Extract magic variables using AI
  const variables = await extractMagicVariables(query, searchResults);
  
  return {
    query,
    variables,
    rawData: searchResults,
  };
}

