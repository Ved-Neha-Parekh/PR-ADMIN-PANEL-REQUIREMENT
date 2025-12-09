import fs from "fs";
import categoryModel from "../models/categoryModel.js";

const categoryController = {
  addCategoryPage(req, res) {
    return res.render("./pages/add-category");
  },
  async addCategory(req, res) {
    try {
      const { name, description, status } = req.body;

      if (!name) {
        console.log("Category name is required.");
        return res.redirect("/category/add-category");
      }

      const existingCategory = await categoryModel.findOne({
        name: name.toLowerCase(),
      });

      if (existingCategory) {
        console.log("Category already exists..");
        return res.redirect("/category/add-category");
      }

      let categoryData = {
        name: name.toLowerCase(),
        description: description,
        status: status || "active",
      };

      if (req.file) {
        categoryData.image = `/uploads/${req.file.filename}`;
      }

      await categoryModel.create(categoryData);
      
      console.log("Category added successfully.");
      return res.redirect("/category/add-category");
    } catch (error) {
      console.log("Add Category Error:", error.message);
      return res.redirect("/category/add-category");
    }
  },
  async viewCategoryPage(req, res) {
    try {
      const categories = await categoryModel.find({});

      return res.render("./pages/view-category", {
        categories: categories,
      });
    } catch (error) {
      console.log("View Category Error:", error.message);
      return res.redirect("./pages/view-category");
    }
  },
  async deleteCategory(req, res) {
    try {
      const { id } = req.params;

      const category = await categoryModel.findById(id);

      if (category && category.image) {
        if (!category.image.includes("default")) {
          const deletePath = "." + category.image;

          if (fs.existsSync(deletePath)) {
            fs.unlinkSync(deletePath);
            console.log("Image deleted..");
          } else {
            console.log("Image does not exists..");
          }
        }
      }

      await categoryModel.findByIdAndDelete(id);

      console.log("Category deleted successfully.");
      return res.redirect("/category/view-category");
    } catch (error) {
      console.log(error.message);
      return res.redirect("/category/view-category");
    }
  },
  // async editCategoryPage(){

  // }
};

export default categoryController;
