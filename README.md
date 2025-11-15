# Artisan Research - AI-Powered Research & Enrichment Web App

A TypeScript web application that takes natural language queries about companies or people and returns structured, sourced "magic variables" using AI.

## Features

- **Natural Language Queries**: Ask questions about companies or people in plain English
- **Structured Responses**: Get back organized "magic variables" with types (boolean, specific answers, contextual info)
- **Sourced Data**: All responses include sources with URLs and snippets
- **Multiple Output Types**:
  - Boolean questions (e.g., "Are they a YC company?")
  - Specific answers (e.g., "What year was the company founded?")
  - Contextual information (e.g., "What did they talk about?")

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI GPT-4** - AI-powered research and extraction
- **Zod** - Type validation

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### Installation

1. Clone the repository:
```bash
cd Artisan
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Examples

### Company Queries

**Input:**
- Type: Company
- Input: Artisan
- Question: What year was the company founded? Are they a YC company?

**Output:**
Returns magic variables for:
- `founded_year` (specific)
- `is_yc_company` (boolean)

### Person Queries

**Input:**
- Type: Person
- Input: Jaspar Carmichael-Jack
- Question: Has he been on a podcast this year? What is the name of the last podcast he went on? What did he talk about?

**Output:**
Returns magic variables for:
- `podcast_appearance_this_year` (boolean)
- `last_podcast_name` (specific)
- `podcast_topics_discussed` (contextual)

## Project Structure

```
Artisan/
├── app/
│   ├── api/
│   │   └── research/
│   │       └── route.ts      # API endpoint for research queries
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Main page component
│   └── globals.css            # Global styles
├── components/
│   ├── QueryForm.tsx          # Query input form
│   └── ResultsDisplay.tsx     # Results display component
├── lib/
│   └── research.ts            # Research logic and AI integration
├── types/
│   └── index.ts               # TypeScript type definitions
└── package.json
```

## API Endpoint

### POST /api/research

Submit a research query.

**Request Body:**
```json
{
  "type": "company" | "person",
  "input": "Company or person name",
  "question": "Your question here"
}
```

**Response:**
```json
{
  "query": {
    "type": "company",
    "input": "Artisan",
    "question": "What year was the company founded?"
  },
  "variables": [
    {
      "name": "founded_year",
      "value": "2020",
      "type": "specific",
      "confidence": 0.95,
      "reasoning": "Found in company documentation",
      "sources": [
        {
          "url": "https://example.com",
          "title": "Company Info",
          "snippet": "Founded in 2020...",
          "date": "2024-01-01"
        }
      ]
    }
  ]
}
```

## Future Enhancements

- Integrate with web search APIs (SerpAPI, Google Custom Search) for real-time data
- Add caching for frequently queried entities
- Support batch queries
- Add more entity types (products, events, etc.)
- Implement rate limiting and usage tracking
- Add export functionality (JSON, CSV)

## License

MIT

