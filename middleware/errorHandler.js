// 404 page: runs when no route matched the request
const notFound = (req, res, next) => {
  res.status(404).render('error', {
    title: 'Page not found',
    message: 'The page you are looking for does not exist.',
    session: req.session
  });
};

// Error-handling middleware: it has four parameters (err, req, res, next)
const errorHandler = (err, req, res, next) => {
  console.log(err);
  res.status(500).render('error', {
    title: 'Something went wrong',
    message: err.message,
    session: req.session
  });
};

export { notFound, errorHandler };