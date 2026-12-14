// Router-level middleware: protects user pages
const checkLogin = (req, res, next) => {
  if (req.session.loggedin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Router-level middleware: protects the admin pages
const checkAdmin = (req, res, next) => {
  if (req.session.role === 'admin') {
    next();
  } else {
    res.status(403).render('error', {
      title: 'Access denied',
      message: 'Only the admin can open this page.',
      session: req.session
    });
  }
};

export { checkLogin, checkAdmin };