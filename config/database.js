const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("uas_db", "root", "", {
  host: "localhost",
  dialect: "mysql"
});

module.exports = sequelize;
