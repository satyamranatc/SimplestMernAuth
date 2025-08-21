import {Router} from "express"
import UserModel from "./Models/UserModel.js"

let router = Router();


router.post("/signUp",async(req,res)=>{
    let newUser = new UserModel(req.body);
    await newUser.save();
    return res.json({"user":newUser})

})


router.post("/signIn",async (req,res)=>{

    let {email,password} = req.body;

    let existingUser = await UserModel.findOne({email:email})

    if(existingUser)
    {
        console.log(existingUser.password,password);
        if(existingUser.password == password)
        {
            
            return res.json({"user":{
                "avatar":existingUser.avatar,
                "name":existingUser.name,
                "email":existingUser.email,
            }})
        }
        else
        {
            return res.status(404).json({
                "message":"Password Not Found!"
        })
        }

    }
    return res.status(404).json({
        "message":"User Not Found!"
    })

})




export default router;