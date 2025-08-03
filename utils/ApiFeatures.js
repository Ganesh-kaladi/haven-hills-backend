class ApiFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  filter() {
    const queryObj = { ...this.queryStr };
    const excludedFields = ["sort"];
    excludedFields.forEach((el) => delete queryObj[el]);

    let queryFilter = JSON.stringify(queryObj);
    queryFilter = JSON.parse(
      queryFilter.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`)
    );
    this.query = this.query.find(queryFilter);

    return this;
  }

  sort() {
    if (this.queryStr.sort) {
      let sortFields = req.query.sort.split(",").join(" ");
      this.query = this.query.sort(sortFields);
    }

    return this;
  }
}

module.exports = ApiFeatures;
