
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
    res.render('index', { books, title: books.title });
}));

/* Shows the create new book form */
router.get('/books/new', asyncHandler(async (req, res) => {
   console.log(req.params.id);
  const books = await Book.findAll();
  res.render('new-book');
}));

/* Posts a new book to the database */
// router.post('/books/new', asyncHandler(async (req, res) => {
//    console.log(req.body);
// }));

/* Shows book detail form */
router.get('/books/:id', asyncHandler(async (req, res) => {

  console.log("Testing................ " + req.params.id );
  const Book = await Book.findByPk(req.params.id);
  
  console.log(Book);
  
  res.render('update-book');
}));


module.exports = router;