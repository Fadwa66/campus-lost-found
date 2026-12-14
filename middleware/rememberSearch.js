// Saves the visitor's last search in a cookie (lasts 7 days)
const rememberSearch = (req, res, next) => {
  if (req.query.q) {
    res.cookie('lastSearch', req.query.q, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true
    });
  }
  next();
};

export default rememberSearch;