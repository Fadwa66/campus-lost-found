import { User } from '../models/index.js';
import Validator from '../utils/Validator.js';

const showRegister = (req, res) => {
  res.render('auth/register', { error: null, data: {}, session: req.session });
};

const register = (req, res) => {
  const validator = new Validator(req.body);
  validator.validateRegister();
  if (!validator.isValid) {
    return res.render('auth/register', {
      error: validator.firstError,
      data: req.body,
      session: req.session
    });
  }

  // The role is always 'user', so nobody can register as admin
  User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    role: 'user'
  })
    .then((result) => {
      res.redirect('/login');
    })
    .catch((err) => {
      res.render('auth/register', { error: err.message, data: req.body, session: req.session });
    });
};

const showLogin = (req, res) => {
  res.render('auth/login', { error: null, session: req.session });
};

const login = (req, res) => {
  User.findOne({ where: { email: req.body.email } })
    .then((user) => {
      if (user && user.password === req.body.password) {
        req.session.loggedin = true;
        req.session.userId = user.id;
        req.session.username = user.name;
        req.session.role = user.role;
        res.redirect('/');
      } else {
        res.render('auth/login', { error: 'Invalid email or password', session: req.session });
      }
    })
    .catch((err) => {
      res.render('auth/login', { error: err.message, session: req.session });
    });
};

const logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};

// Deletes the cookie that stores the last search
const clearSearch = (req, res) => {
  res.clearCookie('lastSearch');
  res.redirect('/');
};

export { showRegister, register, showLogin, login, logout, clearSearch };