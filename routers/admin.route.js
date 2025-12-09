import { Router } from "express";
import adminController from "../controllers/admin.controller.js";
import userAuth from "../middlewares/userAuth.js";

const adminRouter = Router();

// Render SignUp-Page
adminRouter.get("/signUp", adminController.signUpPage);
// Post User Data (SignUp-Page)
adminRouter.post("/signUp", adminController.signUpUser);

// Render Login Page
adminRouter.get("/login", adminController.loginPage);
// Post User data (Login-Page)
adminRouter.post("/login", adminController.loginUser);

// User Auth Middleware
adminRouter.use(userAuth);

// Dashboard route
adminRouter.get("/", adminController.dashboard);

// Logout route
adminRouter.get("/logout", adminController.logoutUser);

// Profile Page route
adminRouter.get("/profilePage", adminController.profilePage);

// Change Password Page (GET)
adminRouter.get("/changePassword", adminController.changePasswordPage);

// Change Password Page (POST)
adminRouter.post("/changePassword", adminController.changePassword);

adminRouter.get("/editProfilePage",adminController.editProfilePage);
export default adminRouter;
