"use client"

import React from 'react';
import { CodeBlock } from '../atoms';

export interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
  preview?: React.ReactNode;
  description?: string;
  className?: string;
}

export const CodeExample: React.FC<CodeExampleProps> = ({
  title,
  code,
  language = "tsx",
  preview,
  description,
  className = ""
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h4 className="font-medium text-text-primary mb-1">{title}</h4>
        {description && (
          <p className="text-sm text-text-secondary">{description}</p>
        )}
      </div>
      
      {preview && (
        <div className="p-6 rounded-lg border border-border-primary bg-surface-secondary/30">
          <div className="flex justify-center">
            {preview}
          </div>
        </div>
      )}
      
      <CodeBlock
        code={code}
        language={language}
        title="Implementation"
      />
    </div>
  );
};