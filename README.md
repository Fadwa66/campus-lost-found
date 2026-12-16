# Campus Lost and Found

A web application where students report lost and found items on campus and send claims to get their items back.
Built with Node.js, Express (ES Modules), EJS, SQLite with Sequelize, express-session and cookie-parser, using the MVC pattern.

**Course:** IS345 - Web Application Development 2, Taibah University (Yanbu)

## Team members

| Member | University ID | Part |
|---|---|---|
| [فجر عماد الحازمي] | [4450537] | Database: `config/`, `models/`, `seed.js` |
| [ميان رائد السراني] | [4453405] | Authentication and middleware: `middleware/`, `authController.js`, `app.js` |
| [نوف احمد الذبياني] | [4257011] | Routes and controllers: `routes/`, `controllers/` |
| نداء عمر الحاسري | [4553509ID] | Views, validation class and README: `views/`, `utils/`, `README.md` |

## How to run

```
npm install
node seed.js
npm start
```

Then open http://localhost:3000 (use `npm run dev` to run with nodemon).

## Test accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@campus.com | admin123 |
| User | ahmad@campus.com | user123 |
| User | sara@campus.com | user123 |

## Pages and routes

| Method | Path | What it does | Login |
|---|---|---|---|
| GET | / | Redirects to /items | No |
| GET | /items | List of items with search (q, type, category) | No |
| GET | /items/:id | Item details | No |
| GET | /items/new | Form to report an item | Yes |
| POST | /items | Create an item | Yes |
| GET | /items/:id/edit | Edit form (only the reporter) | Yes |
| POST | /items/:id/update | Update an item (only the reporter) | Yes |
| POST | /items/:id/delete | Delete an item (only the reporter) | Yes |
| POST | /items/:id/claim | Send a claim for an item | Yes |
| GET | /register | Registration form | No |
| POST | /register | Create an account | No |
| GET | /login | Login form | No |
| POST | /login | Login | No |
| POST | /logout | Logout | No |
| POST | /clear-search | Clear the last-search cookie | No |
| GET | /admin | Admin dashboard | Admin |
| POST | /admin/claims/:id/approve | Approve a claim | Admin |
| POST | /admin/claims/:id/reject | Reject a claim | Admin |
| GET | /api/items | All items as JSON (optional ?type=) | No |
| GET | /api/items/:id | One item as JSON | No |

## Requirements checklist

| Lecture | Requirement | File and line |
|---|---|---|
| 03-04 | Every file uses import / export | `app.js:1`, `utils/Validator.js:92` |
| 03-04 | Class with constructor, getter and setter | `utils/Validator.js:2` (class), `:3` (constructor), `:9` (getter), `:14` (setter) |
| 03-04 | Class is used to validate forms | `controllers/authController.js:9`, `controllers/itemController.js:7` |
| 03-04 | Arrow functions | `controllers/itemController.js:57` |
| 05 | "type": "module" and start / dev scripts | `package.json:13`, `:7`, `:8` |
| 06 | 12+ routes with GET and POST (20 routes) | `routes/itemRoutes.js`, `routes/authRoutes.js`, `routes/adminRoutes.js`, `routes/apiRoutes.js` |
| 06 | Routes with parameters (/items/:id) | `routes/itemRoutes.js:17` |
| 06 | Routes split with express.Router() | `routes/itemRoutes.js:8` |
| 07 | MVC folders; routes call controllers, controllers use models | `models/`, `views/`, `controllers/`, `routes/` |
| 08 | req.params | `controllers/itemController.js:104` |
| 08 | req.body (HTML forms) | `controllers/itemController.js:136` |
| 08 | req.query (search and filter) | `controllers/itemController.js:74` |
| 08 | res.render / res.redirect / res.status | `controllers/itemController.js:46`, `:58`, `:40` |
| 08 | API route with res.json | `controllers/apiController.js:13` |
| 08 | res.set (response header) | `controllers/apiController.js:12` |
| 08 | 6+ EJS views (7 pages + header, footer and style partials) | `views/auth/login.ejs`, `views/auth/register.ejs`, `views/items/index.ejs`, `views/items/show.ejs`, `views/items/form.ejs`, `views/admin/dashboard.ejs`, `views/error.ejs` |
| 08 | <%= %> for values, <% %> for loops and conditions | `views/items/index.ejs:15` (loop), `views/partials/header.ejs:13` (Logout only for logged-in users) |
| 08 | Header and footer partials with include | `views/items/index.ejs:1`, `views/partials/header.ejs:7` |
| 09 | Built-in: express.json() and express.urlencoded() | `app.js:19`, `:20` |
| 09 | Application-level: custom logger | `middleware/logger.js:2`, `app.js:36` |
| 09 | Router-level: checkLogin and checkAdmin | `middleware/auth.js:2`, `:11`, `app.js:42` |
| 09 | Third-party: cookie-parser and express-session | `app.js:23`, `:24` |
| 09 | Error-handling: (err, req, res, next) and 404 page | `middleware/errorHandler.js:2`, `:11` |
| 10 | Models with connection.define (User, Category, Item, Claim) | `models/User.js:33`, `models/Category.js:17`, `models/Item.js:46`, `models/Claim.js:27` |
| 10 | belongsTo with foreignKey | `models/index.js:8` |
| 10 | CRUD: create / findAll / findOne / update / destroy | `controllers/itemController.js:146`, `:71`, `:104`, `:188`, `:215` |
| 10 | Errors handled with .catch | `controllers/itemController.js:97`, `seed.js:38` |
| 10 | Seed data (21 records) | `seed.js` |
| 11 | Register (User.create) | `controllers/authController.js:20` |
| 11 | Login stores loggedin / username / role in req.session | `controllers/authController.js:42-45` |
| 11 | Logout with req.session.destroy() | `controllers/authController.js:57` |
| 11 | Session settings: secret, resave, saveUninitialized, maxAge, httpOnly | `app.js:24` to `:31` |
| 11 | Cookie with res.cookie and maxAge (visitor's last search) | `middleware/rememberSearch.js:4` |
| 11 | Cookie read with req.cookies and shown on the page | `controllers/itemController.js:93`, `views/items/index.ejs:22` |
| 11 | Cookie cleared with res.clearCookie | `controllers/authController.js:63` |

## Roles

- **Visitor:** can browse and search items and read item details.
- **User:** can also report items, edit or delete only their own reports, and send claims.
- **Admin:** can also open the dashboard and approve or reject claims.
