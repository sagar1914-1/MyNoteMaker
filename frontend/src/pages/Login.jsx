
import React, { useState } from 'react';
import styles from './Login.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api.js';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setErr('Please enter your email address.');
      return;
    }

    if (!password) {
      setErr('Please enter your password.');
      return;
    }

    setErr('');
    setLoading(true);

    try {
      const res = await axios.post(
        `${API_BASE_URL}/login`,
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (res.status === 200) {
        localStorage.setItem(
          'userData',
          JSON.stringify(res.data.data)
        );

        navigate('/');
      }

    } catch (error) {
      console.error('Login error:', error);

      setErr(
        error.response?.data?.message ||
        'Login failed. Please check your credentials.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>

      <div className={styles.loginContainer}>

        {/* Left branding panel */}
        <div className={styles.brandPanel}>

          <div className={styles.brand}>
            <div className={styles.brandIcon}>N</div>
            <span>MyNotes</span>
          </div>

          <div className={styles.brandContent}>
            <span className={styles.brandLabel}>
              YOUR PERSONAL LEARNING SPACE
            </span>

            <h1>
              Your ideas.
              <br />
              Your notes.
              <br />
              Your progress.
            </h1>

            <p>
              Keep your knowledge organized and make every
              study session count.
            </p>

            <div className={styles.featureList}>
              <div className={styles.feature}>
                <span>✓</span>
                Organize your study notes
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                Find anything with ease
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                Learn at your own pace
              </div>
            </div>
          </div>

          <div className={styles.brandFooter}>
            MYNOTES FOR REVISION · LEARN SOMETHING EVERY DAY
          </div>

          <div className={styles.decorCircle}></div>
          <div className={styles.decorCircleTwo}></div>

        </div>

        {/* Right login panel */}
        <div className={styles.formPanel}>

          <div className={styles.mobileBrand}>
            <div className={styles.brandIcon}>N</div>
            <span>MyNotes</span>
          </div>

          <div className={styles.formContent}>

            <div className={styles.welcomeText}>
              <span className={styles.eyebrow}>
                WELCOME BACK
              </span>

              <h2>Login to continue</h2>

              <p>
                Enter your account details to access your notes.
              </p>
            </div>

            {err && (
              <div className={styles.errorMessage}>
                <span>!</span>
                {err}
              </div>
            )}

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >

              <div className={styles.formGroup}>
                <label htmlFor="email">
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={styles.inputField}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <div className={styles.passwordLabel}>
                  <label htmlFor="password">
                    Password
                  </label>
                </div>

                <div className={styles.passwordWrapper}>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className={styles.inputField}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className={styles.showPassword}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className={styles.registerText}>
              Don't have an account?
              <Link to="/register">
                Create an account
              </Link>
            </div>

            <div className={styles.securityText}>
              <span>🔒</span>
              Your account and notes are protected.
            </div>

          </div>

        </div>
      </div>

      <div className={styles.bottomText}>
        © MyNotes for Revision. Made for your learning journey.
      </div>

    </div>
  );
}
