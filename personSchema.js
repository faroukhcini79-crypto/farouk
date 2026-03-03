const mongoose = require("mongoose")



const personSchema= new mongoose.Schema({
    name:String,
    email:{type:String,required:true},
    age:Number
})

const Person =mongoose.model("Person",personSchema)

module.export=Person