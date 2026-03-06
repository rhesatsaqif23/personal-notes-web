# My Personal Notes App

A personal notes application built with React, featuring note creation, deletion, archiving, and real-time search.

## Features

- **Create Notes** — Add notes with a title and body via a controlled form
- **Delete Notes** — Remove notes permanently from the list
- **Archive Notes** — Toggle notes between active and archived sections
- **Search Notes** — Filter notes in real time by title (case-insensitive)
- **Character Limit** — Title is capped at 50 characters with a live counter
- **Form Validation** — Note body must be at least 10 characters; an error message is shown otherwise
- **Grouped by Month/Year** — Notes are grouped and displayed under their creation month and year
- **Search Highlighting** — Matching keywords are highlighted in both the title and body using `<mark>` elements

## Tech Stack

- [React](https://react.dev/) (class & functional components)
- [Vite](https://vitejs.dev/) — development server and build tool
- Plain CSS — all styles provided via `src/styles/style.css`

## Project Structure

```
src/
├── components/
│   ├── App.jsx               # Root component; manages global state
│   ├── NoteInput.jsx         # Controlled form for creating notes
│   ├── NotesList.jsx         # Renders grouped list of notes
│   ├── NoteItem.jsx          # Single note card with highlight support
│   ├── NoteSearch.jsx        # Search input component
│   └── NoteActionButton.jsx  # Reusable action button (delete / archive)
├── styles/
│   └── style.css
└── utils/
    └── index.js              # getInitialData, showFormattedDate
```

## Getting Started

### Prerequisites

- Node.js **v18** or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/my-personal-notes-app.git
cd my-personal-notes-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` directory.

## Usage

| Action           | How                                                       |
| ---------------- | --------------------------------------------------------- |
| Add a note       | Fill in the title and body fields, then click **Buat**    |
| Delete a note    | Click the **Delete** button on a note card                |
| Archive a note   | Click **Arsipkan**; the note moves to the _Arsip_ section |
| Unarchive a note | Click **Pindahkan** inside the _Arsip_ section            |
| Search notes     | Type in the search bar in the header                      |

## License

This project is open source and available under the [MIT License](LICENSE).
