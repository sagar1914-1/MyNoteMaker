
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navigation.module.css';

import HomeIcon from '@mui/icons-material/Home';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function Navigation({
  id = '',
  title = '',
  login = '',
  username = ''
}) {
  return (
    <nav className={styles.nav}>

      {/* Brand */}
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>N</div>

        <span className={styles.title}>
          {title || 'Company Name'}
        </span>
      </Link>

      {/* Navigation links */}
      <ul className={styles.navList}>

        <li>
          <Link to="/" className={styles.listItem}>
            <HomeIcon />
            <span>Home</span>
          </Link>
        </li>

        <li>
          <Link
            to={login ? `/profile/${id}` : '/login'}
            className={styles.profileLink}
          >
            <AccountCircleIcon />
            <span>{login ? username || 'Profile' : 'Login'}</span>
          </Link>
        </li>

      </ul>
    </nav>
  );
}
