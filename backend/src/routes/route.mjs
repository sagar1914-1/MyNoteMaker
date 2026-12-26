
import express from 'express';

import {
  loginUser,
  registerUser,
  updateUser,
  getProfile
} from '../controllers/userController.mjs';

import {
  authentication,
  authorization
} from '../auth/authentication.mjs';

import {
  createBook,
  getBook
} from '../controllers/bookController.mjs';

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  migrateNotes
} from '../controllers/notesController.mjs';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Hello World');
});

router.post('/register', registerUser);
router.post('/login', loginUser);

// Profile routes: any authenticated user can access their own profile
router.get('/profile/:id', authentication, getProfile);
router.put('/update', authentication, updateUser);

// Admin-only middleware remains available for admin routes
router.get('/admin-example', authentication, authorization, (req, res) => {
  res.status(200).send({ message: 'Admin access granted' });
});

router.get('/book', getBook);
router.post('/createbook', createBook);

// Notes routes
router.get('/notes', authentication, getNotes);
router.post('/createNote', authentication, createNote);
router.put('/updateNote/:id', authentication, updateNote);
router.delete('/deleteNote/:id', authentication, deleteNote);
router.post('/migrateNotes', authentication, migrateNotes);

export default router;
