export const getProfile = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  req.user.name = req.body.name || req.user.name;

  req.user.phoneNumber =
    req.body.phoneNumber || req.user.phoneNumber;

  await req.user.save();

  res.json(req.user);
};