'use client';

import React from 'react';
import { JournalEntry } from '@/types/journal';

interface SidebarProps {
  entries: JournalEntry[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

export default function Sidebar({
  entries,
  selectedId,
  onSelect,
  onNew,
  onDelete
}: SidebarProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const getPreview = (content: string) => {
    return content.replace(/[#*`\n]/g, ' ').trim().slice(0, 60) || 'No content';
  };

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Journal</h1>
        <button
          onClick={onNew}
          className="w-full bg-gray-900 text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors font-medium"
        >
          + New Entry
        </button>
      </div>

      {/* Entries List */}
      <div className="flex-1 overflow-auto">
        {entries.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p>No entries yet.</p>
            <p className="text-sm mt-2">Create your first journal entry!</p>
          </div>
        ) : (
          <div className="py-2">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className={`relative group px-6 py-4 cursor-pointer transition-colors border-l-4 ${
                  selectedId === entry.id
                    ? 'bg-white'
                    : 'hover:bg-gray-100'
                }`}
                style={{
                  borderLeftColor: entry.color || (selectedId === entry.id ? '#111827' : 'transparent')
                }}
                onClick={() => onSelect(entry.id)}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-900 truncate flex-1">
                    {entry.title || 'Untitled'}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Delete this entry?')) {
                        onDelete(entry.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 ml-2 text-gray-400 hover:text-red-600 transition-opacity"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-gray-500 truncate mb-2">
                  {getPreview(entry.content)}
                </p>
                <p className="text-xs text-gray-400">
                  {formatDate(entry.updatedAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
