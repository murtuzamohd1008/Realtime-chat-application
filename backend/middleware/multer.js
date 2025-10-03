import multer from 'multer';

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./public');
    },
    filename:(req,file,cb)=>{
        //console.log("file from multer:",file);
        cb(null,file.originalname)
    }
})
export const multerFunction=multer({storage})