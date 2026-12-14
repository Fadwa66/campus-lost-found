import { Item } from '../models/index.js';

// GET /api/items  (optional filter: ?type=lost or ?type=found)
const listItems = (req, res) => {
  const where = {};
  if (req.query.type) {
    where.type = req.query.type;
  }

  Item.findAll({ where: where })
    .then((items) => {
      res.set('X-Total-Count', items.length);
      res.json(items);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

// GET /api/items/:id
const getItem = (req, res) => {
  Item.findOne({ where: { id: req.params.id } })
    .then((item) => {
      if (!item) {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.json(item);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
};

export { listItems, getItem };