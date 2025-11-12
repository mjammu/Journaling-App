'use client';

import React, { useState } from 'react';
import { JournalEntry, Folder } from '@/types/journal';

interface SidebarProps {
  entries: JournalEntry[];
  folders: Folder[];
  selectedId: string | null;
  selectedFolderId: string | null;
  onSelect: (id: string) => void;
  onSelectFolder: (id: string | null) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onAddFolder: (name: string, color: string) => void;
  onEditFolder: (id: string, name: string, color: string) => void;
  onDeleteFolder: (id: string) => void;
  onMoveEntry: (entryId: string, folderId: string | undefined) => void;
}

const FOLDER_COLORS = [
  '#EF4444', '#F97316', '#F59E0B', '#84CC16', '#10B981',
  '#06B6D4', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899'
];

export default function Sidebar({
  entries,
  folders,
  selectedId,
  selectedFolderId,
  onSelect,
  onSelectFolder,
  onNew,
  onDelete,
  onAddFolder,
  onEditFolder,
  onDeleteFolder,
  onMoveEntry
}: SidebarProps) {
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState(FOLDER_COLORS[0]);
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [showMoveMenu, setShowMoveMenu] = useState<string | null>(null);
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

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      onAddFolder(newFolderName.trim(), selectedColor);
      setNewFolderName('');
      setShowAddFolder(false);
      setSelectedColor(FOLDER_COLORS[0]);
    }
  };

  const handleEditFolder = (folder: Folder) => {
    setEditingFolderId(folder.id);
    setEditingFolderName(folder.name);
    setSelectedColor(folder.color);
  };

  const handleSaveEditFolder = () => {
    if (editingFolderId && editingFolderName.trim()) {
      onEditFolder(editingFolderId, editingFolderName.trim(), selectedColor);
      setEditingFolderId(null);
      setEditingFolderName('');
    }
  };

  const getEntriesForFolder = (folderId: string | null) => {
    return entries.filter(entry =>
      folderId === null ? !entry.folderId : entry.folderId === folderId
    );
  };

  const renderEntry = (entry: JournalEntry) => (
    <div
      key={entry.id}
      className={`relative group px-6 py-4 cursor-pointer transition-colors border-l-4 ${
        selectedId === entry.id
          ? 'bg-white border-gray-900'
          : 'border-transparent hover:bg-gray-100'
      }`}
      onClick={() => onSelect(entry.id)}
    >
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-semibold text-gray-900 truncate flex-1">
          {entry.title || 'Untitled'}
        </h3>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMoveMenu(showMoveMenu === entry.id ? null : entry.id);
              }}
              className="text-gray-400 hover:text-gray-600 p-1"
              title="Move to folder"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </button>
            {showMoveMenu === entry.id && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveEntry(entry.id, undefined);
                    setShowMoveMenu(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  No Folder
                </button>
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveEntry(entry.id, folder.id);
                      setShowMoveMenu(null);
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                  >
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: folder.color }} />
                    {folder.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm('Delete this entry?')) {
                onDelete(entry.id);
              }
            }}
            className="text-gray-400 hover:text-red-600 p-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-500 truncate mb-2">
        {getPreview(entry.content)}
      </p>
      <p className="text-xs text-gray-400">
        {formatDate(entry.updatedAt)}
      </p>
    </div>
  );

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

      {/* Folders and Entries List */}
      <div className="flex-1 overflow-auto">
        {/* All Entries */}
        <div className="py-2">
          <button
            onClick={() => onSelectFolder(null)}
            className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-colors ${
              selectedFolderId === null ? 'bg-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="font-medium text-gray-900">All Entries</span>
            <span className="ml-auto text-sm text-gray-500">{entries.length}</span>
          </button>

          {selectedFolderId === null && (
            <div className="mt-1">
              {getEntriesForFolder(null).length === 0 ? (
                <div className="px-6 py-4 text-sm text-gray-500">
                  No entries
                </div>
              ) : (
                getEntriesForFolder(null).map(renderEntry)
              )}
            </div>
          )}
        </div>

        {/* Folders */}
        <div className="border-t border-gray-200 py-2">
          <div className="px-6 py-2 flex items-center justify-between">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Folders
            </h2>
            <button
              onClick={() => setShowAddFolder(!showAddFolder)}
              className="text-gray-500 hover:text-gray-700"
              title="Add folder"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {/* Add Folder Form */}
          {showAddFolder && (
            <div className="px-6 py-3 bg-white mx-3 mb-2 rounded-lg border border-gray-200">
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Folder name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2"
                onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
                autoFocus
              />
              <div className="flex gap-1 mb-3">
                {FOLDER_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-6 h-6 rounded border-2 ${
                      selectedColor === color ? 'border-gray-900' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddFolder}
                  className="flex-1 bg-gray-900 text-white py-1.5 px-3 rounded text-sm hover:bg-gray-800"
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowAddFolder(false);
                    setNewFolderName('');
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-1.5 px-3 rounded text-sm hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Folder List */}
          {folders.map((folder) => (
            <div key={folder.id} className="mb-1">
              {editingFolderId === folder.id ? (
                <div className="px-6 py-3 bg-white mx-3 mb-2 rounded-lg border border-gray-200">
                  <input
                    type="text"
                    value={editingFolderName}
                    onChange={(e) => setEditingFolderName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2"
                    onKeyPress={(e) => e.key === 'Enter' && handleSaveEditFolder()}
                    autoFocus
                  />
                  <div className="flex gap-1 mb-3">
                    {FOLDER_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-6 h-6 rounded border-2 ${
                          selectedColor === color ? 'border-gray-900' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEditFolder}
                      className="flex-1 bg-gray-900 text-white py-1.5 px-3 rounded text-sm hover:bg-gray-800"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingFolderId(null);
                        setEditingFolderName('');
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 py-1.5 px-3 rounded text-sm hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => onSelectFolder(folder.id)}
                    className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-colors group ${
                      selectedFolderId === folder.id ? 'bg-gray-200' : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: folder.color }} />
                    <span className="font-medium text-gray-900 flex-1">{folder.name}</span>
                    <span className="text-sm text-gray-500">{getEntriesForFolder(folder.id).length}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditFolder(folder);
                        }}
                        className="text-gray-400 hover:text-gray-600 p-1"
                        title="Edit folder"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Delete folder "${folder.name}"? Entries will not be deleted.`)) {
                            onDeleteFolder(folder.id);
                          }
                        }}
                        className="text-gray-400 hover:text-red-600 p-1"
                        title="Delete folder"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </button>

                  {selectedFolderId === folder.id && (
                    <div className="mt-1">
                      {getEntriesForFolder(folder.id).length === 0 ? (
                        <div className="px-6 py-4 text-sm text-gray-500">
                          No entries in this folder
                        </div>
                      ) : (
                        getEntriesForFolder(folder.id).map(renderEntry)
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
