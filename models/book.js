
const {Model} = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class Book extends Model {}

  Book.init({
    
    title: {
        type: DataTypes.STRING, 
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Please provide a value for "title"',
          }
        }
    },

    author: {
      type : DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Please Provide a value for "author"',
        }
      }
    },

    genre: {
      type: DataTypes.STRING
    },

    year:{
      type: DataTypes.INTEGER
    } 


  }, {
    sequelize,
    modelName: 'Book',
  });
  return Book;
};