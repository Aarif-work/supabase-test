import { createClient } from 'https://cdn.skypack.dev/@supabase/supabase-js@2'

// Supabase configuration
const supabaseUrl = 'https://xqwlzsbkpsmcyundqtvg.supabase.co'
const supabaseKey = 'sb_publishable_q-HPjoYQOsALej4YTw7IRQ_OQvOdYiS'
const supabase = createClient(supabaseUrl, supabaseKey)

// DOM elements
const noteForm = document.getElementById('noteForm')
const titleInput = document.getElementById('title')
const contentInput = document.getElementById('content')
const notesList = document.getElementById('notesList')
const statusDiv = document.getElementById('status')

// Show status messages
function showStatus(message, type = 'success') {
    const icon = type === 'success' ? '✅' : '❌'
    statusDiv.innerHTML = `<div class="status ${type} fade-in">${icon} ${message}</div>`
    setTimeout(() => {
        statusDiv.innerHTML = ''
    }, 4000)
}

// Show loading state
function showLoading() {
    const notesList = document.getElementById('notesList')
    notesList.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <span>Loading your notes...</span>
        </div>
    `
}

// Load notes from Supabase
async function loadNotes() {
    showLoading()
    
    try {
        const { data: notes, error } = await supabase
            .from('notes')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error loading notes:', error)
            showStatus('Failed to load notes. Please try again.', 'error')
            return
        }

        // Add a small delay for better UX
        setTimeout(() => {
            displayNotes(notes || [])
        }, 300)
        
    } catch (err) {
        console.error('Error:', err)
        showStatus('Unable to connect to database', 'error')
    }
}

// Display notes in the UI
function displayNotes(notes) {
    const notesList = document.getElementById('notesList')
    
    if (notes.length === 0) {
        notesList.innerHTML = `
            <div class="empty-state fade-in">
                <div class="empty-state-icon">📝</div>
                <h3>No notes yet</h3>
                <p>Create your first note using the form above.<br>Your thoughts deserve a beautiful home!</p>
            </div>
        `
        return
    }

    notesList.innerHTML = notes.map(note => `
        <div class="note-card fade-in">
            <div class="note-title">${escapeHtml(note.title)}</div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            <div class="note-footer">
                <div class="note-date">
                    📅 ${new Date(note.created_at).toLocaleDateString()} 
                    🕒 ${new Date(note.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
                <button class="delete-btn" onclick="deleteNote(${note.id})">
                    🗑️ Delete
                </button>
            </div>
        </div>
    `).join('')
}

// Add new note
async function addNote(title, content) {
    // Disable form during submission
    const submitBtn = document.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML
    submitBtn.innerHTML = '⏳ Adding...'
    submitBtn.disabled = true
    
    try {
        const { data, error } = await supabase
            .from('notes')
            .insert([
                { title: title, content: content }
            ])
            .select()

        if (error) {
            console.error('Error adding note:', error)
            showStatus('Failed to add note. Please try again.', 'error')
            return
        }

        showStatus('Note added successfully! 🎉')
        titleInput.value = ''
        contentInput.value = ''
        loadNotes()
    } catch (err) {
        console.error('Error:', err)
        showStatus('Unable to save note', 'error')
    } finally {
        // Re-enable form
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
    }
}

// Delete note
async function deleteNote(id) {
    if (!confirm('🗑️ Are you sure you want to delete this note?\n\nThis action cannot be undone.')) {
        return
    }

    try {
        const { error } = await supabase
            .from('notes')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Error deleting note:', error)
            showStatus('Failed to delete note. Please try again.', 'error')
            return
        }

        showStatus('Note deleted successfully! 🗑️')
        loadNotes()
    } catch (err) {
        console.error('Error:', err)
        showStatus('Unable to delete note', 'error')
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }
    return text.replace(/[&<>"']/g, m => map[m])
}

// Form submission handler
noteForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const title = titleInput.value.trim()
    const content = contentInput.value.trim()
    
    if (title && content) {
        addNote(title, content)
    }
})

// Make deleteNote available globally
window.deleteNote = deleteNote
window.loadNotes = loadNotes

// Load notes when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadNotes()
})

// Test connection
async function testConnection() {
    try {
        const { data, error } = await supabase.from('notes').select('count', { count: 'exact', head: true })
        if (error) {
            console.error('Connection test failed:', error)
            showStatus('Database connection failed. Please check your Supabase configuration.', 'error')
        } else {
            console.log('Connected to Supabase successfully')
        }
    } catch (err) {
        console.error('Connection error:', err)
        showStatus('Failed to connect to Supabase', 'error')
    }
}

testConnection()