const mongoose = require("mongoose");
const passport = require("passport");
const _ = require("lodash");

const tempCompany = require("../tamplate/companyDetails.json");

const company = require("./company.controller");

const User = mongoose.model("User");

module.exports.register = (req, res, next) => {
  var user = new User();
  user.fullName = req.body.fullName;
  user.email = req.body.email;
  user.password = req.body.password;
  user.company = tempCompany;
  user.save((err, doc) => {
    if (!err) {
      company.generateCompanyDetails({ _id: doc._id, body: tempCompany });
      res
        .status(201)
        .send({
          message: "User Registation Successfull",
          UserProfile: _.pick(user, ["fullName", "email"]),
        });
    } else {
      if (err.code == 11000)
        res
          .status(422)
          .json({ status: false, message: "Duplicate email adrress found." });
      else return next(err);
    }
  });
};

module.exports.authenticate = (req, res, next) => {
  // call for passport authentication
  passport.authenticate("local", async (err, user, info) => {
    // error from passport middleware
    if (err) return res.status(400).json(err);
    // registered user
    else if (user) {
      const companyDetails = await company.getCompanyDetails(user);
      return res
        .status(200)
        .json({
          userToken: user.generateJwt(),
          user: _.pick(user, ["fullName", "email"]),
          companyDetails,
        });
    }
    // unknown user or wrong password
    else return res.status(404).json(info);
  })(req, res);
};

module.exports.userDetails = (req, res, next) => {
  User.findOne({ _id: req._id }, async (err, user) => {
    if (!user)
      return res
        .status(404)
        .json({ status: false, message: "User record not found." });
    else {
      const companyDetails = await company.getCompanyDetails(user);
      return res
        .status(200)
        .json({
          status: true,
          user: _.pick(user, ["fullName", "email"]),
          companyDetails,
        });
    }
  });
};
