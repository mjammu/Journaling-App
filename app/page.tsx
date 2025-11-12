'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import MarkdownEditor from '@/components/MarkdownEditor';
import { JournalEntry } from '@/types/journal';
import { getEntries, saveEntry, deleteEntry, generateId } from '@/lib/storage';

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load entries on mount
  useEffect(() => {
    setMounted(true);
    const loadedEntries = getEntries();
    setEntries(loadedEntries);

    // Auto-select the first entry if available
    if (loadedEntries.length > 0) {
      setSelectedId(loadedEntries[0].id);
      setCurrentEntry(loadedEntries[0]);
    }
  }, []);

  // Auto-save functionality
  useEffect(() => {
    if (!mounted || !currentEntry) return;

    const timeoutId = setTimeout(() => {
      saveEntry(currentEntry);
      setEntries((prev) => {
        const index = prev.findIndex(e => e.id === currentEntry.id);
        if (index >= 0) {
          const updated = [...prev];
          updated[index] = currentEntry;
          return updated;
        }
        return [currentEntry, ...prev];
      });
    }, 500); // Auto-save after 500ms of inactivity

    return () => clearTimeout(timeoutId);
  }, [currentEntry, mounted]);

  const handleNewEntry = useCallback(() => {
    const newEntry: JournalEntry = {
      id: generateId(),
      title: '',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setCurrentEntry(newEntry);
    setSelectedId(newEntry.id);
  }, []);

  const handleSelectEntry = useCallback((id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry) {
      setCurrentEntry(entry);
      setSelectedId(id);
    }
  }, [entries]);

  const handleDeleteEntry = useCallback((id: string) => {
    deleteEntry(id);
    setEntries((prev) => prev.filter(e => e.id !== id));

    if (selectedId === id) {
      const remaining = entries.filter(e => e.id !== id);
      if (remaining.length > 0) {
        setSelectedId(remaining[0].id);
        setCurrentEntry(remaining[0]);
      } else {
        setSelectedId(null);
        setCurrentEntry(null);
      }
    }
  }, [selectedId, entries]);

  const handleContentChange = useCallback((content: string) => {
    setCurrentEntry((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        content,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleTitleChange = useCallback((title: string) => {
    setCurrentEntry((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        title,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const handleColorChange = useCallback((color: string) => {
    setCurrentEntry((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        color,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        entries={entries}
        selectedId={selectedId}
        onSelect={handleSelectEntry}
        onNew={handleNewEntry}
        onDelete={handleDeleteEntry}
      />

      <div className="flex-1 overflow-hidden">
        {currentEntry ? (
          <MarkdownEditor
            value={currentEntry.content}
            onChange={handleContentChange}
            title={currentEntry.title}
            onTitleChange={handleTitleChange}
            color={currentEntry.color}
            onColorChange={handleColorChange}
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-white">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Welcome to your Journal
              </h2>
              <p className="text-gray-500 mb-6">
                Create your first entry to get started
              </p>
              <button
                onClick={handleNewEntry}
                className="bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors font-medium"
              >
                + New Entry
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
