const User = require("../models/User");
const Expense = require("../models/Expense");


const getAllUsers = async (req, res) => {

  try {

    const users = await User.find()
      .select("-password");


    res.json(users);


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};



const getUserStats = async (req,res)=>{

try{


const users = await User.find();



const result = await Promise.all(

users.map(async(user)=>{


const expenses = await Expense.find({
  user:user._id
});



const income = expenses
.filter(e=>e.type==="income")
.reduce((sum,e)=>sum+e.amount,0);



const expense = expenses
.filter(e=>e.type==="expense")
.reduce((sum,e)=>sum+e.amount,0);



return {

id:user._id,

name:user.name,

email:user.email,

income,

expense,

balance: income-expense

};


})

);



res.json(result);



}catch(error){

res.status(500).json({

message:error.message

});

}

};



module.exports = {

getAllUsers,

getUserStats

};