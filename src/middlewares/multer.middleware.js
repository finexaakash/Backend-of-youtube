
import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp")
    },
    filename: function (req, file, cb) {
      
      cb(null, file.originalname)
    }
  })
  
export const upload = multer({ 
    storage 
})

// import multer from "multer";
// import path from "path";

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "./public/temp");
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + "-" + uniqueSuffix + ext);
//   }
// });

// const upload = multer({
//   storage: storage,
//   // limits: {
//   //   fileSize: 5 * 1024 * 1024, // optional
//   // }
// });

// export { upload };


















// // import multer from "multer";

// // const storage = multer.diskStorage({
// //   destination: function (req, file, cb) {
// //     cb(null, "./public/temp");
// //   },
// //   filename: function (req, file, cb) {
// //     cb(null, file.originalname);
// //   }
// // });

// // export const upload = multer({
// //   storage: storage,
// // });














// // import multer from "multer";

// // const storage = multer.diskStorage({
// //   destination: function (req, file, cb) {
// //     cb(null, "./public/temp")// may be we need to make specfic folder on this
// //   },
// //   filename: function (req, file, cb) {
// //     //const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
// //     cb(null, file.originalname)
// //   }
// // })

// // export const upload = multer({
// //     storage,
// // })