const mongoose = require("mongoose");
const _ = require("lodash");

const Book = mongoose.model("Book");

module.exports.getItems = async (req, res) => {
  try {
    const listOfProduct = await Book.find({ userId: req._id });

    let categories = {};
    let authorNames = [];

    listOfProduct.map((res) => {
      // create category
      if (!categories[res.category]) categories[res.category] = [];
      // add subcategory
      if (
        res.subCategory &&
        !categories[res.category].includes(res.subCategory)
      )
        categories[res.category].push(res.subCategory);
      // add author name
      if (!authorNames.includes(res.authorName))
        authorNames.push(res.authorName);
    });
    const final =  listOfProduct.sort(
      (a, b) => (b.updated_at) - (a.updated_at)
    ).map((res)=> {return filterDataBeforeSending(res)})

    return res.status(200).json({
      userInventory: final,
      categories,
      authorNames,
      length: listOfProduct.length,
    });
  } catch (error) {
    if (error.toString().includes("null" && "userInventory"))
      return res.status(200).json({
        userInventory: [],
        categories: [],
        authorNames: [],
        length: 0,
      });
    return res.status(404).json({ message: "User record not found." });
  }
};

module.exports.addItems = async (req, res, next) => {
  const userId = req._id;
  Object.keys(req.body).map((keys) => {
    req.body[keys] = completeTrim(req.body[keys]);
  });
  const {
    bookName,
    category,
    subCategory,
    bookPrice,
    bookQuantity,
    authorName,
    realeaseDate,
    edition,
    isLimited,
    tags,
  } = req.body;
  try {
    const success = await new Book({
      userId,
      bookName,
      category,
      subCategory,
      bookPrice,
      bookQuantity,
      authorName,
      realeaseDate,
      edition,
      isLimited,
      tags,
    }).save();
    return res.status(201).json({
      message: "Data Is Stored Successfully",
      data: filterDataBeforeSending(success),
    });
  } catch (e) {
    return next(e);
  }
};

module.exports.update = async (req, res) => {
  const docId = req.params.id;
  Object.keys(req.body).map((keys) => {
    req.body[keys] = completeTrim(req.body[keys]);
  });
  const {
    bookName,
    category,
    subCategory,
    bookPrice,
    bookQuantity,
    authorName,
    realeaseDate,
    edition,
    isLimited,
    tags,
  } = req.body;
  try {
    const success = await Book.findByIdAndUpdate(
      docId,
      {
        $set: {
          bookName,
          category,
          subCategory,
          bookPrice,
          bookQuantity,
          authorName,
          realeaseDate,
          edition,
          isLimited,
          tags,
          updated_at: (new Date()).getTime(),
        },
      },
      { new: true }
    );

    if (success)
      res
        .status(200)
        .json({ message: "Data Is Updated Successfully", data: filterDataBeforeSending(success) });
    else return res.status(404).json({ message: "Record not found" });
  } catch (e) {
    return res.status(404).json({ status: false, message: e });
  }
};

module.exports.delete = async (req, res) => {
  const docId = req.params.id;
  try {
    const message = await Book.findByIdAndRemove(docId);
    if (message)
      return res
        .status(200)
        .json({ message: "Record has been deleted successfully", data: filterDataBeforeSending(message) });
    else return res.status(404).json({ message: "Record not found" });
  } catch (e) {
    return res.status(404).json({ status: false, message: e });
  }
};

module.exports.deleteAll = (req,res) => {
  Book.deleteMany({}).then((data, err) => {
        if(err) return res.status(500).json({ error: "Unable to proceed your request"})
        else {
            if (data.deletedCount == 0) return res.status(404).json({ error : "Zero record found"})
            return res.status(200).json({ message : "Records are deleted successfully", deleteCount: data.deletedCount})
        }
    })
}

contains = (Array, needle) => {
  const final = Array.filter(
    (data) => data.toLowerCase() === needle.toLowerCase()
  );
  if (final.length) return true;
  return false;
};
completeTrim = (data) => {
  if (typeof data === "string") data = data.trim();
  if (data && typeof data === "string") {
    const updated = data.split(" ");
    let mainString = "";
    updated.map((string) => {
      if (string !== "") mainString = mainString + string + " ";
    });
    return mainString.trim();
  }
  return data;
};

filterDataBeforeSending = (data) => {
  const {
    _id,
    bookName,
    category,
    subCategory,
    bookPrice,
    bookQuantity,
    authorName,
    realeaseDate,
    edition,
    isLimited,
    tags,
    created_at,
    updated_at,
  } = data;
  return {
    productId: _id,
    bookName,
    category,
    subCategory,
    bookPrice,
    bookQuantity,
    authorName,
    realeaseDate,
    edition,
    isLimited,
    tags,
    created_at: new Date(created_at),
    updated_at: new Date(updated_at),
  };
};
