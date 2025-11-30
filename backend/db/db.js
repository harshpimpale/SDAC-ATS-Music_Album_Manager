const mongoose = require('mongoose');

const connectDB = mongoose.connect("mongodb://localhost:27017/movieAlbum")
.then(()=>{
    console.log("DB Connected....");
})
.catch((err)=>{
    console.log("Errr :"+err);
});

module.exports = connectDB;