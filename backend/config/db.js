const mongoose = require ("mongoose");

const connetDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB Connected");
    } catch (error){
        console.error(error.message);
        process.exit(1);
    };
};

module.exports = connetDB;