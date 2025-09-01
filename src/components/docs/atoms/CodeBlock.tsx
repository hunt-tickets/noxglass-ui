"use client"

import React from 'react';

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "tsx",
  title,
  className = ""
}) => {
  return (
    <div className={`rounded-lg border border-border-primary overflow-hidden ${className}`}>
      {title && (
        <div className="bg-surface-secondary px-4 py-2 border-b border-border-primary">
          <div className="text-sm font-medium text-text-primary">{title}</div>
        </div>
      )}
      <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
        <pre className="text-text-primary">
          <code className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
};