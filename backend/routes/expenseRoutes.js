const express = require("express");
const router = express.Router();

const {
  addExpense,
  getMyExpenses,
  getAllExpenses,
  deleteExpense,
  updateExpense,
  getSummary,
  getMonthlyExpenses,
  getYearlyExpenses,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");


router.post("/", protect, addExpense);

router.get("/my", protect, getMyExpenses);

router.put("/:id", protect, updateExpense);

router.delete("/:id", protect, deleteExpense);

router.get("/summary", protect, getSummary);


router.get(
  "/all",
  protect,
  admin,
  getAllExpenses
);


router.get(
  "/monthly",
  protect,
  getMonthlyExpenses
);


router.get(
  "/yearly",
  protect,
  getYearlyExpenses
);


module.exports = router;