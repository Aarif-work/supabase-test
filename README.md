# Test - Simple Supabase Project

A simple notes application built with Supabase for database management.

## Features

- Add new notes with title and content
- View all notes in a clean interface
- Delete notes with confirmation
- Real-time database operations with Supabase

## Setup Instructions

### 1. Database Setup

First, you need to create a table in your Supabase database:

1. Go to your Supabase dashboard: https://xqwlzsbkpsmcyundqtvg.supabase.co
2. Navigate to the SQL Editor
3. Run this SQL command to create the notes table:

```sql
CREATE TABLE notes (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow all operations (for development)
CREATE POLICY "Allow all operations" ON notes FOR ALL USING (true);
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

For development with live reload:
```bash
npm run dev
```

This will start a local server at http://localhost:3000

## Project Structure

- `index.html` - Main HTML file with the user interface
- `app.js` - JavaScript file with Supabase integration
- `package.json` - Project dependencies and scripts
- `README.md` - This file

## Supabase Configuration

The project is already configured with your Supabase credentials:
- Project URL: https://xqwlzsbkpsmcyundqtvg.supabase.co
- API Key: sb_publishable_q-HPjoYQOsALej4YTw7IRQ_OQvOdYiS

## Usage

1. Open the application in your browser
2. Fill in the note title and content
3. Click "Add Note" to save to the database
4. View your notes below the form
5. Click "Delete" to remove a note
6. Use "Refresh Notes" to reload data from the database

## Next Steps

You can extend this project by:
- Adding user authentication
- Implementing note editing functionality
- Adding categories or tags
- Implementing search functionality
- Adding real-time updates with Supabase subscriptions