'use client';

import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  title: string;
  onTitleChange: (title: string) => void;
  color?: string;
  onColorChange: (color: string) => void;
}

export default function MarkdownEditor({
  value,
  onChange,
  title,
  onTitleChange,
  color,
  onColorChange
}: MarkdownEditorProps) {
  const [isPreview, setIsPreview] = useState(false);

  const colors = [
    { name: 'None', value: '' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-8 py-4">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Untitled Entry"
          className="text-3xl font-bold w-full outline-none text-gray-800 placeholder-gray-400"
        />
        <div className="flex gap-4 mt-4 items-center">
          <div className="flex gap-2">
            <button
              onClick={() => setIsPreview(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !isPreview
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Edit
            </button>
            <button
              onClick={() => setIsPreview(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isPreview
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Preview
            </button>
          </div>

          {/* Color Picker */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-gray-600 font-medium">Color:</span>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => onColorChange(c.value)}
                  className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                    color === c.value
                      ? 'border-gray-900 ring-2 ring-gray-300'
                      : 'border-gray-300'
                  }`}
                  style={{
                    backgroundColor: c.value || '#ffffff',
                    border: c.value ? undefined : '2px dashed #d1d5db'
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editor/Preview Area */}
      <div className="flex-1 overflow-auto px-8 py-6">
        {!isPreview ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Start writing your thoughts..."
            className="w-full h-full resize-none outline-none text-gray-700 text-lg leading-relaxed placeholder-gray-400"
            style={{ minHeight: '100%' }}
          />
        ) : (
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {value || '*No content yet*'}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
