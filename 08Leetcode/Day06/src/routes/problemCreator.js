const express = require("express");
const adminMiddleware = require("../middleware/adminMiddleware");
const userMiddleware = require("../middleware/userMiddleware");

const problemRouter = express.Router();
const {
  createProblem,
  updateProblem,
  deleteProblem,
  getProblemById,
  getAllProblem,
} = require("../controllers/userProblem");

//create
problemRouter.post("/create", adminMiddleware, createProblem);
problemRouter.put("/update/:id", adminMiddleware, updateProblem);
problemRouter.delete("/delete/:id", adminMiddleware, deleteProblem);

//uper ke 3 ke liye admin ka acess chahiye hoga

//fetch
problemRouter.get("problemById/:id", userMiddleware, getProblemById);
problemRouter.get("getAllProblem/", userMiddleware, getAllProblem);
problemRouter.get(
  "problemSolvedByUser /user",
  userMiddleware,
  solvedProblembyUser
);

module.exports = problemRouter;
