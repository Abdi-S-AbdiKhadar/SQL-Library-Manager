
// var createError = require('http-errors');
var express = require('express');

var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// var indexRouter = require('./routes/index');
var booksRouter = require('./routes/books');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Use books router
app.use('/', booksRouter);

/*Error handlers*/

/* 404 Handler */
app.use( (req, res, next) => {
  const err = new Error();
  err.status = 404;
  err.message = "Sorry! We couldn't find the page you were looking for";
  next(err);
});

/* global Error Handler */
app.use( (err, req, res, next) => {
  if (err.status === 404){
    res.render('page-not-found', {err});
  } else {
    err.message = "Oops! It looks like somthing went wrong on the server";
    err.status = 500;
    res.render('error', {err});
  }
});

module.exports = app;
