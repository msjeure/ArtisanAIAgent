'use client';

import { ResearchResponse } from '@/types';

interface ResultsDisplayProps {
  response: ResearchResponse | null;
}

export default function ResultsDisplay({ response }: ResultsDisplayProps) {
  if (!response) {
    return null;
  }

  const formatValue = (value: any): string => {
    if (value === null || value === undefined) {
      return 'N/A';
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return String(value);
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'boolean':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'specific':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'contextual':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Query
        </h2>
        <div className="space-y-2">
          <p>
            <span className="font-medium text-gray-700 dark:text-gray-300">Type:</span>{' '}
            <span className="capitalize">{response.query.type}</span>
          </p>
          <p>
            <span className="font-medium text-gray-700 dark:text-gray-300">Input:</span>{' '}
            <span className="text-gray-900 dark:text-white">{response.query.input}</span>
          </p>
          <p>
            <span className="font-medium text-gray-700 dark:text-gray-300">Question:</span>{' '}
            <span className="text-gray-900 dark:text-white">{response.query.question}</span>
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Magic Variables
        </h2>
        {response.variables.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No variables extracted.</p>
        ) : (
          <div className="space-y-6">
            {response.variables.map((variable, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {variable.name.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeBadgeColor(
                      variable.type
                    )}`}
                  >
                    {variable.type}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-lg text-gray-800 dark:text-gray-200 font-medium">
                    {formatValue(variable.value)}
                  </p>
                  {variable.confidence !== undefined && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Confidence: {(variable.confidence * 100).toFixed(0)}%
                    </p>
                  )}
                </div>

                {variable.reasoning && (
                  <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <span className="font-medium">Reasoning:</span> {variable.reasoning}
                    </p>
                  </div>
                )}

                {variable.sources && variable.sources.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sources:
                    </h4>
                    <ul className="space-y-2">
                      {variable.sources.map((source, sourceIndex) => (
                        <li
                          key={sourceIndex}
                          className="text-sm border-l-4 border-primary-500 pl-3 py-1"
                        >
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium hover:underline"
                          >
                            {source.title || source.url}
                          </a>
                          {source.snippet && (
                            <p className="text-gray-600 dark:text-gray-400 mt-1 text-xs">
                              {source.snippet}
                            </p>
                          )}
                          {source.date && (
                            <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">
                              {source.date}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

