import multer from "multer";
import { randomUUID } from "node:crypto";
import { extname } from "node:path";

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "./public/temp");
    },

    filename: function (req, file, cb) {

        const uniqueFileName = randomUUID() + extname(file.originalname);

        cb(null, uniqueFileName);
    }

});

export const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});