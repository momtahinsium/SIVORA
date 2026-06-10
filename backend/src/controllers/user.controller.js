exports.registerUser = (req, res) => {
  const { name, email } = req.body;

  res.json({
    message: "User registered successfully",
    user: {
      name,
      email,
    },
  });
};