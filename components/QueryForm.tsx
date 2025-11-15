'use client';

import { useState } from 'react';
import { QueryType } from '@/types';

interface QueryFormProps {
  onSubmit: (query: { type: QueryType; input: string; question: string }) => void;
  isLoading: boolean;
}

export default function QueryForm({ onSubmit, isLoading }: QueryFormProps) {
  const [type, setType] = useState<QueryType>('company');
  const [input, setInput] = useState('');
  const [question, setQuestion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && question.trim()) {
      onSubmit({ type, input: input.trim(), question: question.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Type
        </label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="type"
              value="company"
              checked={type === 'company'}
              onChange={(e) => setType(e.target.value as QueryType)}
              className="mr-2"
            />
            Company
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="type"
              value="person"
              checked={type === 'person'}
              onChange={(e) => setType(e.target.value as QueryType)}
              className="mr-2"
            />
            Person
          </label>
        </div>
      </div>

      <div>
        <label htmlFor="input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {type === 'company' ? 'Company Name' : 'Person Name'}
        </label>
        <input
          id="input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={type === 'company' ? 'e.g., Artisan' : 'e.g., Jaspar Carmichael-Jack'}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          required
        />
      </div>

      <div>
        <label htmlFor="question" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Question
        </label>
        <textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={
            type === 'company'
              ? 'e.g., What year was the company founded?'
              : 'e.g., Has he been on a podcast this year?'
          }
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !input.trim() || !question.trim()}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Researching...' : 'Research'}
      </button>
    </form>
  );
}

