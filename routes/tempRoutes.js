import express from 'express';

const router = express.Router();

// TEMPORARY pages only for testing the login.
// Delete this file when the real routes are ready.
router.get('/', (req, res) => {
  res.render('temp', { page: 'Home', session: req.session, lastSearch: req.cookies.lastSearch });
});

router.get('/admin', (req, res) => {
  res.render('temp', { page: 'Admin dashboard', session: req.session, lastSearch: req.cookies.lastSearch });
});

export default router;