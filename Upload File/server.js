import express from "express";
import multer from "multer";

const app=express();
app.use(express.static("public"));

const upload=multer({dest: "uploads/"});

app.post('/uploads', upload.single('file'), (req, res)=>{
    console.log(req.file);
    res.send("File uploaded successfully");
});



app.listen(3000, ()=>{
    console.log("Server is running on port 3000 http://localhost:3000");
});