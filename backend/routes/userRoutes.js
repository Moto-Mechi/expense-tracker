const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Expense = require("../models/Expense");

const {
  getAllUsers,
  getUserStats
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");



// GET ALL USERS
router.get(
  "/",
  protect,
  admin,
  getAllUsers
);



// GET USER STATS
router.get(
  "/stats",
  protect,
  admin,
  getUserStats
);



// UPDATE USER
router.put(
  "/:id",
  protect,
  admin,
  async(req,res)=>{

    try{

      const {name,email,role}=req.body;


      const user = await User.findByIdAndUpdate(

        req.params.id,

        {
          name,
          email,
          role
        },

        {
          new:true
        }

      );


      if(!user){

        return res.status(404).json({

          message:"User not found"

        });

      }


      res.json(user);


    }
    catch(error){

      res.status(500).json({

        message:error.message

      });

    }

  }
);




// GET SINGLE USER DETAILS
router.get(
  "/:id",
  protect,
  admin,
  async(req,res)=>{

    try{


      const user = await User.findById(req.params.id);


      if(!user){

        return res.status(404).json({

          message:"User not found"

        });

      }



      const transactions = await Expense.find({

        user:req.params.id

      });



      const income = transactions

      .filter(item=>item.type==="income")

      .reduce(
        (total,item)=> total + item.amount,
        0
      );



      const expense = transactions

      .filter(item=>item.type==="expense")

      .reduce(
        (total,item)=> total + item.amount,
        0
      );




      res.json({

        user:{

          id:user._id,

          name:user.name,

          email:user.email,

          role:user.role

        },


        summary:{

          income,

          expense,

          balance:income-expense

        },


        transactions


      });



    }
    catch(error){

      res.status(500).json({

        message:error.message

      });

    }

  }

);




// DELETE USER
router.delete(
  "/:id",
  protect,
  admin,
  async(req,res)=>{


    try{


      await User.findByIdAndDelete(req.params.id);


      res.json({

        message:"User deleted"

      });


    }
    catch(error){


      res.status(500).json({

        message:error.message

      });


    }

  }

);



module.exports = router;