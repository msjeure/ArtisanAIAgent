import { NextRequest, NextResponse } from 'next/server';
import { researchQuery } from '@/lib/research';
import { Query } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    if (!body.type || !body.input || !body.question) {
      return NextResponse.json(
        { error: 'Missing required fields: type, input, question' },
        { status: 400 }
      );
    }

    const query: Query = {
      type: body.type,
      input: body.input,
      question: body.question,
    };

    // Perform research
    const result = await researchQuery(query);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Research API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Research API endpoint',
    usage: 'POST with { type: "company" | "person", input: string, question: string }',
  });
}

