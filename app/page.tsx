'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import MarkdownEditor from '@/components/MarkdownEditor';
import { JournalEntry, Folder } from '@/types/journal';
import {
  getEntries,
  saveEntry,
  deleteEntry,
  generateId,
  getFolders,
  saveFolder,
  deleteFolder,
  moveEntryToFolder
} from '@/lib/storage';

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load entries and folders on mount
  useEffect(() => {
    setMounted(true);
    const loadedEntries = getEntries();
    const loadedFolders = getFolders();
    setEntries(loadedEntries);
    setFolders(loadedFolders);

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

  const handleAddFolder = useCallback((name: string, color: string) => {
    const newFolder: Folder = {
      id: generateId(),
      name,
      color,
      createdAt: new Date().toISOString(),
    };
    saveFolder(newFolder);
    setFolders((prev) => [...prev, newFolder]);
  }, []);

  const handleEditFolder = useCallback((id: string, name: string, color: string) => {
    const folder = folders.find(f => f.id === id);
    if (folder) {
      const updatedFolder = { ...folder, name, color };
      saveFolder(updatedFolder);
      setFolders((prev) => prev.map(f => f.id === id ? updatedFolder : f));
    }
  }, [folders]);

  const handleDeleteFolder = useCallback((id: string) => {
    deleteFolder(id);
    setFolders((prev) => prev.filter(f => f.id !== id));

    // Update entries that were in this folder
    const updatedEntries = entries.map(entry =>
      entry.folderId === id ? { ...entry, folderId: undefined } : entry
    );
    setEntries(updatedEntries);

    // If we were viewing this folder, switch to all entries
    if (selectedFolderId === id) {
      setSelectedFolderId(null);
    }
  }, [entries, selectedFolderId]);

  const handleMoveEntry = useCallback((entryId: string, folderId: string | undefined) => {
    moveEntryToFolder(entryId, folderId);
    setEntries((prev) =>
      prev.map(entry =>
        entry.id === entryId
          ? { ...entry, folderId, updatedAt: new Date().toISOString() }
          : entry
      )
    );

    // Also update current entry if it's the one being moved
    if (currentEntry && currentEntry.id === entryId) {
      setCurrentEntry((prev) => prev ? { ...prev, folderId } : null);
    }
  }, [currentEntry]);

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        entries={entries}
        folders={folders}
        selectedId={selectedId}
        selectedFolderId={selectedFolderId}
        onSelect={handleSelectEntry}
        onSelectFolder={setSelectedFolderId}
        onNew={handleNewEntry}
        onDelete={handleDeleteEntry}
        onAddFolder={handleAddFolder}
        onEditFolder={handleEditFolder}
        onDeleteFolder={handleDeleteFolder}
        onMoveEntry={handleMoveEntry}
      />

      <div className="flex-1 overflow-hidden">
        {currentEntry ? (
          <MarkdownEditor
            value={currentEntry.content}
            onChange={handleContentChange}
            title={currentEntry.title}
            onTitleChange={handleTitleChange}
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
