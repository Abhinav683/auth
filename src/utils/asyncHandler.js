const express = require('express');

const asyncHandler = (executionFn) => {
  return (req, res, next) => {
 
    Promise.resolve(executionFn(req, res, next))
      .catch((error) => {
     
        if (res.headersSent) {
          return;
        }
        return next(error);
      });
  };
};

module.exports = asyncHandler;