const express = require("express")
const router = express.Router()
const{getPerson,}=require("../controllers/UserControllers")


router.get("/read", getPerson)
// router.post("/create",createPerson)
// router.put("/update/:id",updatePerson)
// router.delete("/delete/:id",deletePerson)





module.exports=router