export const getProfile = (req, res) => {
  // req.user is added by authMiddleware
  res.json({
    message: "This is protected data from backend ✅",
    user: {
      uid: req.user.uid,
      email: req.user.email,
    },
  });
};
