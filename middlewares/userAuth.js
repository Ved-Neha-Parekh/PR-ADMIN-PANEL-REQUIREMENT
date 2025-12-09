import userModel from "../models/userModel.js";

const userAuth = async (req, res, next) => {
  try {
    // Requesting browser for cookie
    const { userId } = req.cookies;

    // Check userId?
    if (!userId) {
      console.log("Unknown User. Access Denied");
      return res.redirect("/login");
    }

    // Find User
    const user = await userModel.findById(userId);

    // Check User?
    if (!user) {
      console.log("Invalid Cookie. Access Denied.");
      return res.redirect("/login");
    }
    // Store to locals.
    res.locals.user = user;

    console.log("Session verified...");

    // Return next
    return next();
  } catch (error) {
    console.log("Authentication error: ", error.message);
    return res.redirect("/login");
  }
};

export default userAuth;
