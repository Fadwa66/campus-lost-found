import { Sequelize } from 'sequelize';

// Connection to the SQLite database file (created automatically)
const connection = new Sequelize({
  dialect: 'sqlite',
  storage: './campus.db',
  logging: false
});

export default connection;