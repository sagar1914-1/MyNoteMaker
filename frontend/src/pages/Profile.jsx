
import React, { useEffect, useState } from 'react';
import styles from './Profile.module.css';
import axios from 'axios';
import NavBar from '../components/Navigation';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config/api.js';

export default function Profile() {
  const navigate = useNavigate();

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });

  const userData = JSON.parse(
    localStorage.getItem('userData') || 'null'
  );

  const token = userData?.token;
  const id = userData?.id;

  useEffect(() => {
    if (!token || !id) {
      navigate('/login');
      return;
    }

    fetchData();
  }, [navigate, token, id]);

  async function fetchData() {
    try {
      setLoading(true);
      setErr('');

      const response = await axios.get(
        `${API_BASE_URL}/profile/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const profile = response.data.data;
      setData(profile);

      setFormData({
        name: profile.name || '',
        phone: profile.phone || ''
      });

    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        localStorage.removeItem('userData');
        navigate('/login');
      } else {
        setErr(
          error.response?.data?.message ||
          'Unable to load profile.'
        );
      }

    } finally {
      setLoading(false);
    }
  }

  function openEdit() {
    setFormData({
      name: data.name || '',
      phone: data.phone || ''
    });
    setErr('');
    setEditing(true);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSave(e) {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();

    if (!cleanName) {
      setErr('Please enter your name.');
      return;
    }

    if (!/^\d{10}$/.test(cleanPhone)) {
      setErr('Please enter a valid 10-digit phone number.');
      return;
    }

    try {
      setSaving(true);
      setErr('');

      const response = await axios.put(
        `${API_BASE_URL}/update`,
        {
          name: cleanName,
          phone: cleanPhone
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const updatedUser = response.data.data;

      setData(prev => ({
        ...prev,
        name: updatedUser.name,
        phone: updatedUser.phone
      }));

      // Update the stored username used by the navigation bar.
      const storedUser = JSON.parse(
        localStorage.getItem('userData') || '{}'
      );

      localStorage.setItem(
        'userData',
        JSON.stringify({
          ...storedUser,
          name: updatedUser.name,
          phone: updatedUser.phone
        })
      );

      setEditing(false);
      alert('Profile updated successfully!');

    } catch (error) {
      console.error('Profile update error:', error);

      setErr(
        error.response?.data?.message ||
        'Unable to update your profile.'
      );

    } finally {
      setSaving(false);
    }
  }

  function logoutHandler() {
    localStorage.removeItem('userData');
    navigate('/login');
  }

  const initials = data.name
    ? data.name
        .trim()
        .split(/\s+/)
        .map(word => word[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <>
      <NavBar
        login="true"
        title="MyNotes for Revision"
        username={data.name}
        id={id}
      />

      <main className={styles.dashboard}>
        <div className={styles.content}>

          <div className={styles.pageHeading}>
            <div>
              <span className={styles.eyebrow}>
                ACCOUNT MANAGEMENT
              </span>
              <h1>My Profile</h1>
              <p>Manage your personal information and account settings.</p>
            </div>

            <button
              className={styles.refreshButton}
              onClick={fetchData}
              disabled={loading}
            >
              <span>↻</span> Refresh
            </button>
          </div>

          {err && (
            <div className={styles.errorMessage}>
              {err}
            </div>
          )}

          {loading ? (
            <div className={styles.loadingCard}>
              Loading your profile...
            </div>
          ) : !err && (
            <div className={styles.layout}>

              <section className={styles.mainColumn}>

                <div className={styles.heroCard}>
                  <div className={styles.heroGlow}></div>

                  <div className={styles.heroContent}>
                    <div className={styles.avatar}>
                      {initials}
                    </div>

                    <div className={styles.heroInfo}>
                      <span className={styles.memberLabel}>
                        YOUR ACCOUNT
                      </span>

                      <h2>{data.name || 'User'}</h2>
                      <p>{data.email}</p>

                      <div className={styles.statusRow}>
                        <span className={styles.statusDot}></span>
                        Active Account
                      </div>
                    </div>
                  </div>

                  <div className={styles.heroBottom}>
                    <span>MyNotes Member</span>
                    <span className={styles.roleTag}>
                      {data.role || 'User'}
                    </span>
                  </div>
                </div>

                <div className={styles.detailsCard}>
                  <div className={styles.cardHeading}>
                    <div>
                      <h3>Personal Information</h3>
                      <p>Your personal account details</p>
                    </div>

                    <div className={styles.headingIcon}>✦</div>
                  </div>

                  <div className={styles.detailsGrid}>

                    <div className={styles.detailItem}>
                      <div className={styles.detailIcon}>♙</div>
                      <div>
                        <label>Full Name</label>
                        <strong>{data.name || 'Not available'}</strong>
                      </div>
                    </div>

                    <div className={styles.detailItem}>
                      <div className={styles.detailIcon}>✉</div>
                      <div>
                        <label>Email Address</label>
                        <strong>{data.email || 'Not available'}</strong>
                      </div>
                    </div>

                    <div className={styles.detailItem}>
                      <div className={styles.detailIcon}>⌕</div>
                      <div>
                        <label>Phone Number</label>
                        <strong>{data.phone || 'Not available'}</strong>
                      </div>
                    </div>

                    <div className={styles.detailItem}>
                      <div className={styles.detailIcon}>◇</div>
                      <div>
                        <label>Account Type</label>
                        <strong className={styles.capitalize}>
                          {data.role || 'User'}
                        </strong>
                      </div>
                    </div>

                  </div>

                  <div className={styles.cardFooter}>
                    <span>Personal information associated with your account.</span>
                    <span className={styles.verified}>● Account loaded</span>
                  </div>
                </div>
              </section>

              <aside className={styles.sideColumn}>

                <div className={styles.actionCard}>
                  <div className={styles.cardHeading}>
                    <div>
                      <h3>Account Actions</h3>
                      <p>Manage your account</p>
                    </div>
                  </div>

                  <button
                    className={styles.editButton}
                    onClick={openEdit}
                  >
                    <span>✎</span>
                    <div>
                      <strong>Edit Profile</strong>
                      <small>Update your information</small>
                    </div>
                    <span className={styles.arrow}>›</span>
                  </button>

                  <button
                    className={styles.logoutButton}
                    onClick={logoutHandler}
                  >
                    <span>⇥</span>
                    <div>
                      <strong>Sign Out</strong>
                      <small>Log out of your account</small>
                    </div>
                    <span className={styles.arrow}>›</span>
                  </button>
                </div>

                <div className={styles.securityCard}>
                  <div className={styles.securityIcon}>♢</div>

                  <h3>Your account, your space.</h3>

                  <p>
                    Keep your account information updated
                    and your learning journey organized.
                  </p>

                  <div className={styles.securityFooter}>
                    <span className={styles.securityDot}></span>
                    MyNotes Account
                  </div>
                </div>

              </aside>
            </div>
          )}

          <footer className={styles.footer}>
            <span>MyNotes for Revision</span>
            <span>Made for focused learning.</span>
          </footer>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editing && (
        <div
          className={styles.modalOverlay}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !saving) {
              setEditing(false);
              setErr('');
            }
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="editProfileTitle"
          >
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.eyebrow}>
                  ACCOUNT SETTINGS
                </span>
                <h2 id="editProfileTitle">Edit Profile</h2>
                <p>Update your personal information.</p>
              </div>

              <button
                type="button"
                className={styles.closeButton}
                onClick={() => {
                  setEditing(false);
                  setErr('');
                }}
                disabled={saving}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSave} className={styles.editForm}>

              <div className={styles.editField}>
                <label htmlFor="editName">Full Name</label>
                <input
                  id="editName"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className={styles.editField}>
                <label htmlFor="editEmail">Email Address</label>
                <input
                  id="editEmail"
                  type="email"
                  value={data.email || ''}
                  disabled
                />
                <small>Email address cannot be changed here.</small>
              </div>

              <div className={styles.editField}>
                <label htmlFor="editPhone">Phone Number</label>
                <input
                  id="editPhone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData(prev => ({
                      ...prev,
                      phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                    }));
                  }}
                  placeholder="Enter 10-digit phone number"
                  maxLength="10"
                  required
                />
              </div>

              {err && (
                <div className={styles.modalError}>
                  {err}
                </div>
              )}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={() => {
                    setEditing(false);
                    setErr('');
                  }}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={styles.saveButton}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
