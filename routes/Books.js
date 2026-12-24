
const express = require('express');
const router = express.Router();
const Book = require('../models').Book;

/* Handler function to wrap each route. */
function asyncHandler(cb){
  return async(req, res, next) => {
    try {
      await cb(req, res, next)
    } catch(error){
      // Forward error to the global error handler
      next(error);
    }
  }
}

// Home Route - Redirect to /books
router.get('/', asyncHandler(async (req, res) => {
  res.redirect('books');
}));

/* GET Books listing. */
router.get('/books', asyncHandler(async (req, res) => {
    const books = await Book.findAll();
    res.render('index', { books });
}));

/* Shows the create new book form */
router.get('/books/new', asyncHandler(async (req, res) => {
  res.render('new-book');
}));

/* Posts a new book to the database */
router.post('/books/new', asyncHandler(async (req, res) => {

  const { title, author, genre, year } = req.body;
  try{
    await Book.create({
      title: title,
      author: author,
      genre: genre || null,
      year: year || null
    })
    res.redirect('/books');
  } catch (error) {
    if (error.name === "SequelizeValidationError") {

      const errors = {};

      error.errors.forEach(err => {
        errors[err.path] = err.message;
      });
      
      return res.render('new-book', {
        title: "Add new Book",
        book: req.body,
        errors: errors
      }); 
    }
    throw error;
  
  }
}));


/* Shows book detail form */
router.get('/books/:id', asyncHandler(async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  res.render('update-book', {book});
}));


/* Update book info in DB */
router.post('/books/:id', asyncHandler(async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  const { title, author, genre, year } = req.body;

  try {
     await book.update({title, author, genre, year });
     res.redirect('/books')
   
  } catch (error) {
     if (error.name === "SequelizeValidationError") {

      const errors = {};

      error.errors.forEach(err => {
        errors[err.path] = err.message;
      });
      
      return res.render('update-book', {
        title: "Update Book",
        book: req.body,
        errors: errors
      }); 
    }
    throw error;
  }
 




  // await book.update({title, author, genre, year });
  
  // res.redirect('/books')
}));


/* Delete record from Book from the Database */
router.post('/books/:id/delete', asyncHandler(async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  await book.destroy();

  res.redirect('/books')
}));


module.exports = router;