import { Router } from "express";
import categoryController from "../controllers/category.controller.js";
import { uploadImgs } from "../middlewares/uploadImg.js";

const categoryRouter = Router();

categoryRouter.get("/add-category", categoryController.addCategoryPage);
categoryRouter.post("/add-category", uploadImgs,categoryController.addCategory);

categoryRouter.get("/view-category", categoryController.viewCategoryPage);

categoryRouter.get("/delete/:id",categoryController.deleteCategory);

// categoryRouter.get("/edit/:id",categoryController.deleteCategoryPage);
export default categoryRouter;
