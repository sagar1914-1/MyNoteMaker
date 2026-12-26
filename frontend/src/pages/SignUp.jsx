
import React, { useState } from 'react';
import styles from './SignUp.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../config/api.js';

export default function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cPass, setCPass] = useState('');
  const [role, setRole] = useState('user');
  const [phone, setPhone] = useState('');

  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setErr('Please enter your name.');
      return;
    }

    if (!email.trim()) {
      setErr('Please enter your email.');
      return;
    }

    if (!password) {
      setErr('Please enter a password.');
      return;
    }

    if (password.length < 6) {
      setErr('Password must contain at least 6 characters.');
      return;
    }

    if (password !== cPass) {
      setErr('Passwords do not match.');
      return;
    }

    if (!role) {
      setErr('Please select a role.');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setErr('Please enter a valid 10-digit phone number.');
      return;
    }

    setErr('');
    setLoading(true);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      phone
    };

    try {
      const res = await axios.post(
        `${API_BASE_URL}/register`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (res.status === 201) {
        alert('Account created successfully!');
        navigate('/login');
      }

    } catch (error) {
      console.error('Registration error:', error);

      setErr(
        error.response?.data?.message ||
        'Something went wrong. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>

      <div className={styles.registerContainer}>

        {/* Left branding panel */}
        <div className={styles.brandPanel}>

          <Link to="/login" className={styles.brand}>
            <div className={styles.brandIcon}>N</div>
            <span>MyNotes</span>
          </Link>

          <div className={styles.brandContent}>
            <span className={styles.brandLabel}>
              START YOUR LEARNING JOURNEY
            </span>

            <h1>
              Make space
              <br />
              for your
              <br />
              best ideas.
            </h1>

            <p>
              Create your personal learning space.
              Save your notes, organize your knowledge
              and make learning more meaningful.
            </p>

            <div className={styles.featureList}>
              <div className={styles.feature}>
                <span>✓</span>
                Your notes, all in one place
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                Smart category organization
              </div>

              <div className={styles.feature}>
                <span>✓</span>
                Access your learning anytime
              </div>
            </div>
          </div>

          <div className={styles.brandFooter}>
            MYNOTES FOR REVISION · LEARN SOMETHING EVERY DAY
          </div>

          <div className={styles.decorCircle}></div>
          <div className={styles.decorCircleTwo}></div>

        </div>

        {/* Right registration panel */}
        <div className={styles.formPanel}>

          <div className={styles.mobileBrand}>
            <div className={styles.brandIcon}>N</div>
            <span>MyNotes</span>
          </div>

          <div className={styles.formContent}>

            <div className={styles.welcomeText}>
              <span className={styles.eyebrow}>
                CREATE YOUR ACCOUNT
              </span>

              <h2>Get started today</h2>

              <p>
                Fill in your details to create your account.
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

              {/* Name */}
              <div className={styles.formGroup}>
                <label htmlFor="name">Full name</label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  className={styles.inputField}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className={styles.formGroup}>
                <label htmlFor="email">Email address</label>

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

              {/* Password */}
              <div className={styles.formGroup}>
                <label htmlFor="password">Create password</label>

                <div className={styles.passwordWrapper}>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimum 6 characters"
                    className={styles.inputField}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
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

              {/* Confirm Password */}
              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">
                  Confirm password
                </label>

                <div className={styles.passwordWrapper}>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    className={styles.inputField}
                    value={cPass}
                    onChange={(e) => setCPass(e.target.value)}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className={styles.showPassword}
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {/* Role and Phone */}
              <div className={styles.formRow}>

                <div className={styles.formGroup}>
                  <label htmlFor="role">Account type</label>

                  <select
                    id="role"
                    className={styles.inputField}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="user">User</option>
                    <option value="guest">Guest</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone number</label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="10-digit number"
                    className={styles.inputField}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    maxLength="10"
                    autoComplete="tel"
                    required
                  />
                </div>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create Account'}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className={styles.loginText}>
              Already have an account?
              <Link to="/login">Sign in</Link>
            </div>

            <div className={styles.securityText}>
              <span>🔒</span>
              Your information is securely protected.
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
