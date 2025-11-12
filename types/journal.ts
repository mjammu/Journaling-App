export interface Folder {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  folderId?: string; // Optional folder assignment
}
