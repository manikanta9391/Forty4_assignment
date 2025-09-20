

const createUserMethod = (elementaryModel) => {
  return async function (req, res) {
    try {
      const { name, email, phone, company, address } = req.body;
      if (!name || !email || !phone) {
        return res.status(400).json({ message: "Name, email, and phone are required." });
      }

      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format." });
      }

      const exists = await elementaryModel.findOne({ email });
      if (exists) {
        return res.status(409).json({ message: "User with this email already exists." });
      }

      const newUser = await elementaryModel.create({
        name,
        email,
        phone,
        company: company || "",
        address: {
          street: address?.street || "",
          city: address?.city || "",
          zipcode: address?.zipcode || "",
          geo: {
            lat: address?.geo?.lat || 0,
            lng: address?.geo?.lng || 0,
          },
        },
      });

      res.status(201).json({
        message: "User created successfully",
        user: newUser,
      });

    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
};
const getAllUsersMethod = (elementaryModel) => {
  return async function (req, res) {
    try {
      const users = await elementaryModel.find();

      if (!users || users.length === 0) {
        return res.status(404).json({
          status: "fail",
          message: "No users found",
        });
      }

      
      const usersWithInitials = users.map(user => {
        const nameParts = user.name.split(" ");
        let initials = "";
        if (nameParts.length === 1) {
          initials = nameParts[0][0].toUpperCase();
        } else {
          initials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
        }

        return {
          ...user.toObject(), 
          initials,
        };
      });

      res.status(200).json({
        status: "success",
        users: usersWithInitials,
      });
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };
};


const getUserByIdMethod=(elementaryModel)=>{
     return async function (req,res) {
        try{
            const id=req.params.id;
           const user=await elementaryModel.findOne({_id:id});
           if (!user) {
        return res.status(404).json({
          status: "fail",
          message: "No user found",
        });
      }
       res.status(200).json({
        status: "success",
        user, 
      });

        }
        catch(err){
            res.status(500).json({
                message:err.message
            })
        }
    }
}

const updateUserByIdMethod=(elementaryModel)=>{
     return async function (req,res) {
        try{
            const id=req.params.id;
            const updateData=req.body;
            const user = await elementaryModel.findByIdAndUpdate({_id:id}, updateData, { new: true, runValidators: true });
             console.log(user)
           if (!user) {
            return res.status(404).json({
             status: "fail",
             message: "user not found",
        });
      }
       res.status(200).json({
        status: "success",
        user, 
      });

        }
        catch(err){
            res.status(500).json({
                message:err.message
            })
        }
    }
}


const deleteUserByIdMethod = (UserModel) => {
  return async function (req, res) {
    try {
      const id = req.params.id;

      const user = await UserModel.findByIdAndDelete({_id:id});

      if (!user) {
        return res.status(404).json({
          status: "fail",
          message: "User not found",
        });
      }

      res.status(200).json({
        status: "success",
        message: `User ${user.name} has been deleted`,
      });
    } catch (err) {
      res.status(500).json({
        status: "error",
        message: err.message,
      });
    }
  };
};

;



module.exports = {createUserMethod,getAllUsersMethod,getUserByIdMethod,updateUserByIdMethod,deleteUserByIdMethod};
