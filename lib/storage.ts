import { JournalEntry, Folder } from '@/types/journal';

const STORAGE_KEY = 'journal-entries';
const FOLDERS_KEY = 'journal-folders';

export const getEntries = (): JournalEntry[] => {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading entries:', error);
    return [];
  }
};

export const saveEntry = (entry: JournalEntry): void => {
  if (typeof window === 'undefined') return;

  try {
    const entries = getEntries();
    const existingIndex = entries.findIndex(e => e.id === entry.id);

    if (existingIndex >= 0) {
      entries[existingIndex] = entry;
    } else {
      entries.unshift(entry);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving entry:', error);
  }
};

export const deleteEntry = (id: string): void => {
  if (typeof window === 'undefined') return;

  try {
    const entries = getEntries();
    const filtered = entries.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting entry:', error);
  }
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Folder management functions
export const getFolders = (): Folder[] => {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(FOLDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading folders:', error);
    return [];
  }
};

export const saveFolder = (folder: Folder): void => {
  if (typeof window === 'undefined') return;

  try {
    const folders = getFolders();
    const existingIndex = folders.findIndex(f => f.id === folder.id);

    if (existingIndex >= 0) {
      folders[existingIndex] = folder;
    } else {
      folders.push(folder);
    }

    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch (error) {
    console.error('Error saving folder:', error);
  }
};

export const deleteFolder = (id: string): void => {
  if (typeof window === 'undefined') return;

  try {
    // Remove folder
    const folders = getFolders();
    const filtered = folders.filter(f => f.id !== id);
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(filtered));

    // Update entries in this folder to have no folder
    const entries = getEntries();
    const updatedEntries = entries.map(entry =>
      entry.folderId === id ? { ...entry, folderId: undefined } : entry
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Error deleting folder:', error);
  }
};

export const moveEntryToFolder = (entryId: string, folderId: string | undefined): void => {
  if (typeof window === 'undefined') return;

  try {
    const entries = getEntries();
    const entryIndex = entries.findIndex(e => e.id === entryId);

    if (entryIndex >= 0) {
      entries[entryIndex] = {
        ...entries[entryIndex],
        folderId,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }
  } catch (error) {
    console.error('Error moving entry to folder:', error);
  }
};
