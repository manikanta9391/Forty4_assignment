const userModel=require('../Model/userModel')
const {createUserMethod,getAllUsersMethod,getUserByIdMethod,updateUserByIdMethod,deleteUserByIdMethod}=require('../Views/userViews')


const createUser=createUserMethod(userModel);
const getAllUsers=getAllUsersMethod(userModel);
const getUserById=getUserByIdMethod(userModel);
const updateUser=updateUserByIdMethod(userModel);
const deleteUser=deleteUserByIdMethod(userModel);


module.exports={createUser,getAllUsers,getUserById,updateUser,deleteUser}


