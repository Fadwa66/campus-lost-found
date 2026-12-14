import { Item, User, Claim } from '../models/index.js';

// GET /admin
const dashboard = (req, res, next) => {
  Claim.findAll()
    .then((claims) => {
      return Item.findAll().then((items) => {
        return User.findAll().then((users) => {
          const itemTitles = {};
          items.forEach((item) => {
            itemTitles[item.id] = item.title;
          });

          const userNames = {};
          users.forEach((user) => {
            userNames[user.id] = user.name;
          });

          res.render('admin/dashboard', {
            claims: claims,
            itemTitles: itemTitles,
            userNames: userNames,
            totalItems: items.length,
            totalUsers: users.length,
            session: req.session
          });
        });
      });
    })
    .catch((err) => {
      next(err);
    });
};

// POST /admin/claims/:id/approve
const approveClaim = (req, res, next) => {
  Claim.findOne({ where: { id: req.params.id } })
    .then((claim) => {
      if (!claim) {
        return res.status(404).render('error', {
          title: 'Claim not found',
          message: 'There is no claim with this number.',
          session: req.session
        });
      }

      return Claim.update({ status: 'approved' }, { where: { id: claim.id } })
        .then(() => {
          return Item.update({ status: 'claimed' }, { where: { id: claim.itemId } });
        })
        .then((result) => {
          res.redirect('/admin');
        });
    })
    .catch((err) => {
      next(err);
    });
};

// POST /admin/claims/:id/reject
const rejectClaim = (req, res, next) => {
  Claim.update({ status: 'rejected' }, { where: { id: req.params.id } })
    .then((result) => {
      res.redirect('/admin');
    })
    .catch((err) => {
      next(err);
    });
};

export { dashboard, approveClaim, rejectClaim };