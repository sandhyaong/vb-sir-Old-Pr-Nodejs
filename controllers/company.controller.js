const mongoose = require("mongoose");
const _ = require("lodash");

const Company = mongoose.model("Company");

module.exports.generateCompanyDetails = (req) => {
  const userId = req._id;
  const {
    companyName,
    companyEmail,
    companyContact,
    companyURL,
    companyAddress,
    companyTown,
    companyCity,
    companyState,
    companyPinCode,
  } = req.body;
  const companyDetails = new Company({
    userId,
    companyName,
    companyEmail,
    companyContact,
    companyURL,
    companyAddress,
    companyTown,
    companyCity,
    companyState,
    companyPinCode,
    created_at: new Date(),
  });
  companyDetails.save().then(() => "Data Is Stored Successfully");
};

module.exports.getCompanyDetails = async (req) => {
  const userId = req._id;
  return await Company.find({ userId }).then((res) => {
    const {
      companyName,
      companyEmail,
      companyContact,
      companyURL,
      companyAddress,
      companyTown,
      companyCity,
      companyState,
      companyPinCode,
      companyLogo,
      created_at,
      updated_at,
    } = res[0];
    return {
      companyName,
      companyEmail,
      companyContact,
      companyURL,
      companyAddress,
      companyTown,
      companyCity,
      companyState,
      companyPinCode,
      companyLogo,
      created_at,
      updated_at,
    };
  });
};

module.exports.updateCompanyDetails = (req, res, next) => {
  const userId = req._id;
  Company.findOne({ userId }).then((company) => {
    Company.findByIdAndUpdate(
      company._id,
      {
        $set: {
          ...req.body,
          updated_at: new Date(),
        },
      },
      { new: true }
    ).then((final) => {
      const {
        companyName,
        companyEmail,
        companyContact,
        companyURL,
        companyAddress,
        companyTown,
        companyCity,
        companyState,
        companyPinCode,
        companyLogo,
        created_at,
        updated_at,
      } = final;
      res.status(200).json({
        message: "Company Details Updated Successfully",
        companyDetails: {
          companyName,
          companyEmail,
          companyContact,
          companyURL,
          companyAddress,
          companyTown,
          companyCity,
          companyState,
          companyPinCode,
          companyLogo,
          created_at,
          updated_at,
        },
      });
    });
  });
};
