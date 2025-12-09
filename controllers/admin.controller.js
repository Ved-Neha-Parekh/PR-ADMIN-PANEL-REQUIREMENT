import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

const adminController = {
  // Dashboard
  dashboard(req, res) {
    return res.render("./index");
  },

  //   SignUp-Page
  signUpPage(req, res) {
    req.flash("success", "Welcome to SignUp Page!!")
    return res.render("./pages/signUpPage");
  },

  //   SignUp-User
  async signUpUser(req, res) {
    try {
      const { name, username, email, password, confirmPassword, terms } =
        req.body;

      // Check 1: Password match?
      if (password !== confirmPassword) {
        req.flash("error","Password and Confirm Password does not match!!");
        return res.redirect("/signUp");
      }

      // Check 2: Terms accepted?
      if (!terms) {
        req.flash("error","Please accept the terms and conditions.");        
        return res.redirect("/signUp");
      }

      // Check 3: Duplicate check:
      const existingUser = await userModel.findOne({
        $or: [{ email: email }, { username: username }],
      });

      // Check 4: Existing or not?
      if (existingUser) {
        req.flash("error","Username and email already exists. Please choose another");
        return res.redirect("/signUp");
      }

      // Create hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      //   Create user
      await userModel.create({
        name: name,
        username: username,
        email: email,
        password: hashedPassword,
        terms: true,
        role: "user",
      });

      console.log("User created successfully..");
      return res.redirect("/login");
    } catch (error) {
      console.log("Signup Error:", error.message);
      return res.redirect("/signUp");
    }
  },

  //   Login-page
  loginPage(req, res) {
    return res.render("./pages/loginPage");
  },

  //   Login-User
  async loginUser(req, res) {
    try {
      const { identifier, password } = req.body;

      const existingUser = await userModel.findOne({
        $or: [{ email: identifier }, { username: identifier }],
      });

      if (existingUser) {
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (isMatch) {
          req.flash("success", "Welcome back! Login successful.");
          
          res.cookie("userId", existingUser.id.toString(), {
            maxAge: 24 * 60 * 60 * 1000,
          });
          return res.redirect("/");
        }

        req.flash("error", "Password do not match.");
        return res.redirect("/login");
      }
    } catch (error) {
      console.log("Something went wrong.");
      return res.redirect("/signUp");
    }
  },

  // Logout-User
  logoutUser(req, res) {
    try {
      res.clearCookie("userId");

      req.flash("success", "You have logged out successfully.");
      return res.redirect("/login");
    } catch (error) {
      console.log("Logout Error");
      return res.redirect("/");
    }
  },

  // Render Profile Page
  profilePage(req, res) {
    req.flash("success","Welcome to Profile page")
    return res.render("./pages/profilePage");
  },

  // Render Change Password Page
  changePasswordPage(req, res) {
    return res.render("./pages/changePasswordPage");
  },

  // Change Password Logic
  async changePassword(req, res) {
    try {
      const { oldPassword, newPassword, confirmPassword } = req.body;

      const user = res.locals.user;

      if (newPassword !== confirmPassword) {
        console.log("New Password and confirm password do not match.");
        return res.redirect("/changePassword");
      }

      const currentUser = await userModel.findById(user.id);

      const isMatch = await bcrypt.compare(oldPassword, currentUser.password);

      if (!isMatch) {
        console.log("Old Password is wrong.");
        return res.redirect("/changePassword");
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await userModel.findByIdAndUpdate(user.id, {
        password: hashedPassword,
      });

      console.log("Password changed successfully");
      res.clearCookie("userId");
      return res.redirect("/login");
    } catch (error) {
      console.log("Change Password Error");
      return res.redirect("/changePassword");
    }
  },

  async editProfilePage(req,res){
    try {
    } catch (error) {
      console.log(error.message);
    }
  }
  
};

export default adminController;