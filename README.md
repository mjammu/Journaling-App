# Journaling App

A beautiful, clean, and simple journaling application built with Next.js, TypeScript, and Tailwind CSS v3.

## Features

- **Beautiful Markdown Editor**: Write your journal entries using markdown with live preview
- **Sidebar Navigation**: View all your journal entries in a clean, organized sidebar
- **Auto-save**: Your entries are automatically saved to local storage
- **Responsive Design**: Clean, minimalist interface that focuses on your writing
- **Local Storage**: All data is stored locally in your browser

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## How to Use

1. **Create a New Entry**: Click the "+ New Entry" button in the sidebar
2. **Write**: Start typing your thoughts in the editor
3. **Toggle Preview**: Use the "Preview" button to see your markdown rendered
4. **Auto-save**: Your entries are automatically saved as you type
5. **Select Entries**: Click on any entry in the sidebar to view or edit it
6. **Delete Entries**: Hover over an entry in the sidebar and click the delete icon

## Tech Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe code
- **Tailwind CSS v3**: Utility-first CSS framework
- **React Markdown**: Markdown rendering with GitHub Flavored Markdown support
- **Local Storage**: Browser-based data persistence

## Project Structure

```
journaling-app/
├── app/
│   ├── globals.css       # Global styles and Tailwind imports
│   ├── layout.tsx        # Root layout component
│   └── page.tsx          # Main page with app logic
├── components/
│   ├── MarkdownEditor.tsx  # Markdown editor component
│   └── Sidebar.tsx         # Sidebar with entry list
├── lib/
│   └── storage.ts        # Local storage utilities
├── types/
│   └── journal.ts        # TypeScript interfaces
└── ...config files
```

## License

ISC
