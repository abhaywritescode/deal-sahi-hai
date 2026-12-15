const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.MYSQL_CONN_URI);

sequelize.authenticate().catch(err => console.error('Error in connecting to DB', err));
// sequelize.sync({ alter: true });

module.exports = sequelize;