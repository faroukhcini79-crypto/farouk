const Person= require("../Models/personSchema")


const getPerson = async(req,res)=>{
try{
    const newPerson = await Person.find()
    res.staus(200).json({msg:"find all users",newPerson})
}
catch(err){
res.status(500).json({msg:"err in the find",err})
}

}


module.exports={getPerson}