import { Item, Category, User, Claim } from '../models/index.js';

// Checks the data of the item form. It returns an error message or null
const checkData = (body) => {
  if (!body.title || !body.description || !body.location) {
    return 'Title, description and location are required';
  }
  if (body.type !== 'lost' && body.type !== 'found') {
    return 'Type must be lost or found';
  }
  if (!body.categoryId) {
    return 'Please choose a category';
  }
  return null;
};

// Takes only the fields the user is allowed to change
const getFields = (body) => {
  const fields = {
    title: body.title,
    description: body.description,
    type: body.type,
    location: body.location,
    categoryId: body.categoryId
  };
  if (body.date) {
    fields.date = body.date;
  }
  return fields;
};

// Converts an item to the plain data the form needs
const toForm = (item) => {
  return {
    title: item.title,
    description: item.description,
    type: item.type,
    location: item.location,
    date: item.date ? new Date(item.date).toISOString().slice(0, 10) : '',
    categoryId: item.categoryId
  };
};

const showError = (req, res, status, title, message) => {
  res.status(status).render('error', { title: title, message: message, session: req.session });
};

// Shows the item form (used for add and edit)
const showForm = (req, res, heading, action, item, error) => {
  return Category.findAll().then((categories) => {
    res.render('items/form', {
      heading: heading,
      action: action,
      item: item,
      error: error,
      categories: categories,
      session: req.session
    });
  });
};

const home = (req, res) => {
  res.redirect('/items');
};

// GET /items  (search with req.query: q, type, category)
const listItems = (req, res, next) => {
  const where = {};
  if (req.query.type) {
    where.type = req.query.type;
  }
  if (req.query.category) {
    where.categoryId = req.query.category;
  }

  Item.findAll({ where: where })
    .then((items) => {
      let result = items;
      if (req.query.q) {
        const q = req.query.q.toLowerCase();
        result = items.filter((item) => {
          return item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
        });
      }

      return Category.findAll().then((categories) => {
        const categoryNames = {};
        categories.forEach((category) => {
          categoryNames[category.id] = category.name;
        });

        res.render('items/index', {
          items: result,
          categories: categories,
          categoryNames: categoryNames,
          query: req.query,
          session: req.session,
          lastSearch: req.cookies.lastSearch
        });
      });
    })
    .catch((err) => {
      next(err);
    });
};

// GET /items/:id
const showItem = (req, res, next) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return showError(req, res, 404, 'Item not found', 'There is no item with this number.');
      }

      return Category.findOne({ where: { id: item.categoryId } }).then((category) => {
        return User.findOne({ where: { id: item.userId } }).then((reporter) => {
          res.render('items/show', {
            item: item,
            category: category,
            reporter: reporter,
            query: req.query,
            session: req.session
          });
        });
      });
    })
    .catch((err) => {
      next(err);
    });
};

// GET /items/new
const newItemForm = (req, res, next) => {
  showForm(req, res, 'Report an item', '/items', {}, null).catch((err) => {
    next(err);
  });
};

// POST /items
const createItem = (req, res, next) => {
  const message = checkData(req.body);
  if (message) {
    return showForm(req, res, 'Report an item', '/items', req.body, message).catch((err) => {
      next(err);
    });
  }

  const fields = getFields(req.body);
  fields.userId = req.session.userId;

  Item.create(fields)
    .then((result) => {
      res.redirect('/items/' + result.id);
    })
    .catch((err) => {
      showForm(req, res, 'Report an item', '/items', req.body, err.message);
    });
};

// GET /items/:id/edit  (only the reporter)
const editItemForm = (req, res, next) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return showError(req, res, 404, 'Item not found', 'There is no item with this number.');
      }
      if (item.userId !== req.session.userId) {
        return showError(req, res, 403, 'Access denied', 'Only the reporter can edit this item.');
      }
      return showForm(req, res, 'Edit item', '/items/' + item.id + '/update', toForm(item), null);
    })
    .catch((err) => {
      next(err);
    });
};

// POST /items/:id/update  (only the reporter)
const updateItem = (req, res, next) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return showError(req, res, 404, 'Item not found', 'There is no item with this number.');
      }
      if (item.userId !== req.session.userId) {
        return showError(req, res, 403, 'Access denied', 'Only the reporter can edit this item.');
      }

      const message = checkData(req.body);
      if (message) {
        return showForm(req, res, 'Edit item', '/items/' + item.id + '/update', req.body, message);
      }

      return Item.update(getFields(req.body), { where: { id: req.params.id } })
        .then((result) => {
          res.redirect('/items/' + item.id);
        })
        .catch((err) => {
          return showForm(req, res, 'Edit item', '/items/' + item.id + '/update', req.body, err.message);
        });
    })
    .catch((err) => {
      next(err);
    });
};

// POST /items/:id/delete  (only the reporter)
const deleteItem = (req, res, next) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return showError(req, res, 404, 'Item not found', 'There is no item with this number.');
      }
      if (item.userId !== req.session.userId) {
        return showError(req, res, 403, 'Access denied', 'Only the reporter can delete this item.');
      }

      // The claims of the item are deleted first
      return Claim.destroy({ where: { itemId: item.id } })
        .then(() => {
          return Item.destroy({ where: { id: item.id } });
        })
        .then((result) => {
          res.redirect('/items');
        });
    })
    .catch((err) => {
      next(err);
    });
};

// POST /items/:id/claim
const createClaim = (req, res, next) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return showError(req, res, 404, 'Item not found', 'There is no item with this number.');
      }
      if (item.userId === req.session.userId) {
        return res.redirect('/items/' + item.id + '?notice=own');
      }
      if (item.status !== 'open') {
        return res.redirect('/items/' + item.id + '?notice=closed');
      }
      if (!req.body.message) {
        return res.redirect('/items/' + item.id + '?notice=empty');
      }

      return Claim.findOne({ where: { itemId: item.id, userId: req.session.userId } }).then((oldClaim) => {
        if (oldClaim) {
          return res.redirect('/items/' + item.id + '?notice=duplicate');
        }

        return Claim.create({
          message: req.body.message,
          itemId: item.id,
          userId: req.session.userId
        }).then((result) => {
          res.redirect('/items/' + item.id + '?notice=sent');
        });
      });
    })
    .catch((err) => {
      next(err);
    });
};

export { home, listItems, showItem, newItemForm, createItem, editItemForm, updateItem, deleteItem, createClaim };