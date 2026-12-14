// Application-level middleware: runs for every request
const logger = (req, res, next) => {
  console.log(req.method + ' ' + req.path + ' ' + new Date().toLocaleString());
  next();
};

export default logger;