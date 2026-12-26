
import React, { useEffect, useState } from 'react';
import styles from './LeftNav.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api.js';

export default function LeftNav({ onNoteSelect }) {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Programming',
    'Web Development',
    'Mathematics',
    'Computer Science',
    'Personal',
    'Other'
  ];

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const userData = JSON.parse(
          localStorage.getItem('userData') || 'null'
        );

        if (!userData?.token) {
          navigate('/login');
          return;
        }

        const response = await axios.get(
          `${API_BASE_URL}/notes`,
          {
            headers: {
              Authorization: `Bearer ${userData.token}`
            }
          }
        );

        setNotes(response.data.notes || []);

      } catch (error) {
        console.error('Error fetching notes:', error);

        if (error.response?.status === 401) {
          localStorage.removeItem('userData');
          navigate('/login');
        } else {
          setError('Failed to fetch notes');
        }

      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [navigate]);

  const handleNoteClick = (note) => {
    setSelectedNoteId(note._id);
    onNoteSelect(note);
  };

  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();

    const matchesSearch =
      note.title?.toLowerCase().includes(query) ||
      note.content?.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      (note.category || 'Other') === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categoryCounts = (category) => {
    if (category === 'All') {
      return notes.length;
    }

    return notes.filter(
      note => (note.category || 'Other') === category
    ).length;
  };

  return (
    <div className={styles.container}>

      {/* Sidebar heading */}
      <div className={styles.header}>
        <div>
          <h2>My Notes</h2>
          <p>{notes.length} notes in your workspace</p>
        </div>

        <Link
          to="/createnote"
          className={styles.createButton}
          title="Create a new note"
        >
          + New
        </Link>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>⌕</span>

        <input
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />

        {search && (
          <button
            className={styles.clearSearch}
            onClick={() => setSearch('')}
            type="button"
          >
            ×
          </button>
        )}
      </div>

      {/* Categories */}
      <div className={styles.categorySection}>
        <div className={styles.sectionHeading}>
          <span>CATEGORIES</span>
        </div>

        <div className={styles.categoryList}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.categoryButton} ${
                selectedCategory === category
                  ? styles.activeCategory
                  : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              <span>{category}</span>

              <span className={styles.categoryCount}>
                {categoryCounts(category)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Notes list */}
      <div className={styles.notesSection}>
        <div className={styles.sectionHeading}>
          <span>YOUR NOTES</span>
          <span className={styles.noteCount}>
            {filteredNotes.length}
          </span>
        </div>

        {loading && (
          <p className={styles.loading}>Loading your notes...</p>
        )}

        {error && (
          <p className={styles.error}>{error}</p>
        )}

        {!loading && !error && filteredNotes.length === 0 && (
          <div className={styles.noNotes}>
            <span className={styles.emptyIcon}>✎</span>

            <p>
              {search
                ? 'No matching notes found.'
                : selectedCategory !== 'All'
                  ? 'No notes in this category.'
                  : 'No notes yet. Create your first note!'}
            </p>
          </div>
        )}

        <div className={styles.notesList}>
          {filteredNotes.map((note) => (
            <button
              key={note._id}
              type="button"
              className={`${styles.noteItem} ${
                selectedNoteId === note._id
                  ? styles.selected
                  : ''
              }`}
              onClick={() => handleNoteClick(note)}
            >
              <div className={styles.noteItemIcon}>
                ✎
              </div>

              <div className={styles.noteItemContent}>
                <h3 className={styles.noteTitle}>
                  {note.title}
                </h3>

                <span className={styles.noteCategory}>
                  {note.category || 'Other'}
                </span>
              </div>

              <span className={styles.noteArrow}>›</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sidebar footer */}
      <div className={styles.sidebarFooter}>
        <span className={styles.footerDot}></span>
        <span>Your learning space</span>
      </div>

    </div>
  );
}
