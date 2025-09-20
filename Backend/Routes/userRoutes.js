const express=require('express')
const userRouter=express.Router()
const {createUser,getAllUsers,getUserById,updateUser,deleteUser}=require('../Controller/userController')



userRouter.post('/createNewUser',createUser)
userRouter.get('/getAllUsers',getAllUsers)
userRouter.get('/userById/:id',getUserById)
userRouter.put('/update/:id',updateUser)
userRouter.delete('/delteUser/:id',deleteUser)




module.exports=userRouter