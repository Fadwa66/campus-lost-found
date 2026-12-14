import { connection, User, Category, Item, Claim } from './models/index.js';

// Drop and recreate all tables so the seed can be run many times
connection.sync({ force: true })

  // Users (id 1 = admin, 2 = Ahmad, 3 = Sara)
  .then(() => User.create({ name: 'Admin', email: 'admin@campus.com', password: 'admin123', role: 'admin' }))
  .then(() => User.create({ name: 'Ahmad Saleh', email: 'ahmad@campus.com', password: 'user123', role: 'user' }))
  .then(() => User.create({ name: 'Sara Ali', email: 'sara@campus.com', password: 'user123', role: 'user' }))

  // Categories (ids 1 to 5)
  .then(() => Category.create({ name: 'Electronics' }))
  .then(() => Category.create({ name: 'Books and Stationery' }))
  .then(() => Category.create({ name: 'Clothing' }))
  .then(() => Category.create({ name: 'Keys and Cards' }))
  .then(() => Category.create({ name: 'Bags and Wallets' }))

  // Items (they point to users and categories, so they come after them)
  .then(() => Item.create({ title: 'Black iPhone 13', description: 'Black phone with a blue case', type: 'lost', location: 'Library, 2nd floor', date: new Date('2026-12-01'), userId: 2, categoryId: 1 }))
  .then(() => Item.create({ title: 'Silver laptop charger', description: 'Laptop charger with a white cable', type: 'found', location: 'Lab B12', date: new Date('2026-12-02'), userId: 3, categoryId: 1 }))
  .then(() => Item.create({ title: 'Database textbook', description: 'Blue textbook with notes inside', type: 'lost', location: 'Lecture Hall 4', date: new Date('2026-12-03'), userId: 2, categoryId: 2 }))
  .then(() => Item.create({ title: 'Pencil case', description: 'Green pencil case with pens', type: 'found', location: 'Cafeteria', date: new Date('2026-12-03'), userId: 3, categoryId: 2 }))
  .then(() => Item.create({ title: 'Grey hoodie', description: 'Grey hoodie, size L', type: 'lost', location: 'Sports hall', date: new Date('2026-12-04'), userId: 2, categoryId: 3 }))
  .then(() => Item.create({ title: 'Student ID card', description: 'University card, name unreadable', type: 'found', location: 'Building C entrance', date: new Date('2026-12-05'), userId: 3, categoryId: 4 }))
  .then(() => Item.create({ title: 'Car keys', description: 'Toyota key with a red keychain', type: 'lost', location: 'Parking lot 3', date: new Date('2026-12-06'), userId: 2, categoryId: 4 }))
  .then(() => Item.create({ title: 'Brown wallet', description: 'Leather wallet with some cards', type: 'found', location: 'Mosque', date: new Date('2026-12-07'), userId: 3, categoryId: 5 }))
  .then(() => Item.create({ title: 'Blue backpack', description: 'Blue backpack with a laptop sleeve', type: 'lost', location: 'Bus station', date: new Date('2026-12-08'), userId: 2, categoryId: 5 }))
  .then(() => Item.create({ title: 'Wireless earbuds', description: 'White earbuds in a small case', type: 'found', location: 'Library, 1st floor', date: new Date('2026-12-09'), userId: 3, categoryId: 1 }))

  // Claims (they point to items and users)
  .then(() => Claim.create({ message: 'This is my laptop charger.', itemId: 2, userId: 2 }))
  .then(() => Claim.create({ message: 'I lost this pencil case yesterday.', itemId: 4, userId: 2, status: 'approved' }))
  .then(() => Claim.create({ message: 'These are my earbuds.', itemId: 10, userId: 2, status: 'rejected' }))

  .then(() => {
    console.log('Database seeded successfully');
  })
  .catch((err) => {
    console.log('Seed error:', err.message);
  });