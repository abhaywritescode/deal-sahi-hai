const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Product = sequelize.define('Product', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    originalPrice: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    currentPrice: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    asin: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Product;