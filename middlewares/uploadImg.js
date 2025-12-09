import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,"./uploads");
    },
    filename: function(req,file,cb){
        const uniqueSuffix = Date.now();
        const extension = path.extname(file.originalname);
        cb(null,"category-" + uniqueSuffix + extension);
    }
});

export const uploadImgs = multer({
    storage: storage,
}).single("image");