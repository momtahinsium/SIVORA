exports.healthCheck = (req, res) => {
  res.json({
    status: "ok",
    app: "SIVORA",
  });
};