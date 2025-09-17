const { CommandStartedEvent } = require('mongodb');
const mongoose=require('mongoose')
require ('dotenv').config();
const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)

.then(()=>{ console.log("succeflly connected")})
.catch((error)=>{
    console.log("failed to connect")
});
}

module.exports=dbConnect