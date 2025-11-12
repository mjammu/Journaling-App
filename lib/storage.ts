import { JournalEntry } from '@/types/journal';

const STORAGE_KEY = 'journal-entries';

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
