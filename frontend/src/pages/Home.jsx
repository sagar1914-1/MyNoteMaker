
import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.css';
import LeftNav from '../components/LeftNav';
import axios from 'axios';
import API_BASE_URL from '../config/api.js';

export default function Home() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [id, setId] = useState('');
  const [selectedNote, setSelectedNote] = useState(null);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const userData = JSON.parse(
      localStorage.getItem('userData') || 'null'
    );

    if (!userData?.token) {
      navigate('/login');
    } else {
      setUsername(userData.name);
      setId(userData.id);
    }
  }, [navigate]);

  const handleNoteSelect = (note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    setEditing(false);
  };

  const handleEdit = async () => {
    if (!title.trim() || !content.trim()) {
      alert('Title and content cannot be empty!');
      return;
    }

    try {
      const userData = JSON.parse(
        localStorage.getItem('userData')
      );

      await axios.put(
        `${API_BASE_URL}/updateNote/${selectedNote._id}`,
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`
          }
        }
      );

      setSelectedNote({
        ...selectedNote,
        title,
        content
      });

      setEditing(false);
      alert('Note updated successfully!');

    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
        'Failed to update note'
      );
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      const userData = JSON.parse(
        localStorage.getItem('userData')
      );

      await axios.delete(
        `${API_BASE_URL}/deleteNote/${selectedNote._id}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`
          }
        }
      );

      setSelectedNote(null);
      setEditing(false);
      window.location.reload();

    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
        'Failed to delete note'
      );
    }
  };

  const handleCancel = () => {
    setTitle(selectedNote.title);
    setContent(selectedNote.content);
    setEditing(false);
  };

  return (
    <div className={styles.page}>
      <Navigation
        login="true"
        title="MyNotes for Revision"
        username={username}
        id={id}
      />

      <div className={styles.dashboard}>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <LeftNav onNoteSelect={handleNoteSelect} />
        </aside>

        {/* Main workspace */}
        <main className={styles.workspace}>

          <div className={styles.pageHeading}>
            <div>
              <span className={styles.eyebrow}>
                YOUR PERSONAL WORKSPACE
              </span>
              <h1>My Notes</h1>
              <p>Organize your thoughts. Learn something every day.</p>
            </div>

            <div className={styles.userGreeting}>
              <span className={styles.greetingDot}></span>
              Welcome back, {username || 'Student'}
            </div>
          </div>

          {!selectedNote ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>✎</div>

              <h2>Your learning space</h2>

              <p>
                Select a note from the sidebar to start reading,
                editing or organizing your notes.
              </p>

              <div className={styles.emptyHint}>
                <span>←</span>
                Choose a note from the left
              </div>
            </div>
          ) : (
            <div className={styles.noteCard}>

              <div className={styles.noteTop}>
                <div>
                  <span className={styles.noteLabel}>
                    NOTE DETAILS
                  </span>

                  {editing ? (
                    <input
                      className={styles.titleInput}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter note title"
                    />
                  ) : (
                    <h2>{selectedNote.title}</h2>
                  )}

                  <div className={styles.noteMeta}>
                    <span className={styles.categoryBadge}>
                      {selectedNote.category || 'Other'}
                    </span>
                    <span className={styles.noteMetaText}>
                      Personal study note
                    </span>
                  </div>
                </div>

                <div className={styles.actions}>
                  {editing ? (
                    <>
                      <button
                        className={styles.saveButton}
                        onClick={handleEdit}
                      >
                        ✓ Save
                      </button>

                      <button
                        className={styles.cancelButton}
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className={styles.editButton}
                        onClick={() => setEditing(true)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        className={styles.deleteButton}
                        onClick={handleDelete}
                      >
                        ♲ Delete
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className={styles.noteDivider}></div>

              {editing ? (
                <textarea
                  className={styles.contentInput}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows="16"
                  placeholder="Write your note..."
                />
              ) : (
                <div className={styles.noteBody}>
                  {selectedNote.content}
                </div>
              )}

              <div className={styles.noteFooter}>
                <span>MyNotes for Revision</span>
                <span>Keep learning. Keep growing.</span>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
