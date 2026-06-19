const Expense = require("../models/Expense");


const addExpense = async (req, res) => {
  try {
    const {
  title,
  amount,
  category,
  type,
  date,
} = req.body;

const expense = await Expense.create({

  title,
  amount,
  category,
  type,
  date,

  user: req.user.role === "admin" && req.body.user
        ? req.body.user
        : req.user.id,

});
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("user", "name email");

    res.json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteExpense = async (req, res) => {
  try {

    let expense;

    if (req.user.role === "admin") {

      expense = await Expense.findById(req.params.id);

    } else {

      expense = await Expense.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

    }


    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }


    await expense.deleteOne();


    res.json({
      message: "Expense deleted successfully",
    });


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const updateExpense = async (req, res) => {
  try {

    let expense;


    if (req.user.role === "admin") {

      expense = await Expense.findById(req.params.id);

    } else {

      expense = await Expense.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

    }


    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }


    const updatedExpense =
      await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );


    res.json(updatedExpense);


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
const getSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    });

    const totalIncome = expenses
      .filter((e) => e.type === "income")
      .reduce((sum, e) => sum + e.amount, 0);

    const totalExpense = expenses
      .filter((e) => e.type === "expense")
      .reduce((sum, e) => sum + e.amount, 0);

    const balance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      balance,
      totalTransactions: expenses.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const mongoose = require("mongoose");

const getMonthlyExpenses = async (req, res) => {

try{

const expenses = await Expense.aggregate([

{
$match:{
user:new mongoose.Types.ObjectId(req.user.id),
type:"expense"
}
},

{
$group:{
_id:{
month:{
$month:"$date"
}
},
total:{
$sum:"$amount"
}
}
},

{
$sort:{
"_id.month":1
}
}

]);


res.json(expenses);


}catch(error){

res.status(500).json({
message:error.message
});

}

};

const getYearlyExpenses = async (req,res)=>{

try{


const expenses = await Expense.aggregate([

{
$match:{
user:new mongoose.Types.ObjectId(req.user.id),
type:"expense"
}
},

{
$group:{

_id:{
year:{
$year:"$date"
}
},

total:{
$sum:"$amount"
}

}

}

]);


res.json(expenses);


}catch(error){

res.status(500).json({
message:error.message
});

}

};


module.exports = {
  addExpense,
  getMyExpenses,
  getAllExpenses,
  deleteExpense,
  updateExpense,
  getSummary,
  getMonthlyExpenses,
  getYearlyExpenses,
};