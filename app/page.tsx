'use client';

import { useState } from 'react';
import QueryForm from '@/components/QueryForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import { ResearchResponse, QueryType } from '@/types';

export default function Home() {
  const [response, setResponse] = useState<ResearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (query: { type: QueryType; input: string; question: string }) => {
    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(query),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to perform research');
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Artisan Research
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            AI-Powered Research & Enrichment Platform
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Get structured, sourced magic variables from natural language queries
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-8">
          <QueryForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {response && <ResultsDisplay response={response} />}

        <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Example queries:</p>
          <div className="mt-4 space-y-2 text-left max-w-2xl mx-auto">
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <p className="font-medium mb-2">Company:</p>
              <p className="text-xs">Input: Artisan</p>
              <p className="text-xs">Question: What year was the company founded? Are they a YC company?</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <p className="font-medium mb-2">Person:</p>
              <p className="text-xs">Input: Jaspar Carmichael-Jack</p>
              <p className="text-xs">Question: Has he been on a podcast this year? What is the name of the last podcast he went on?</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

