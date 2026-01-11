const express = require("express");
const adminMiddleware = require("../middleware/adminMiddleware");

const problemRouter = express.Router();
const createProblem = require("../controllers/userProblem");

//create
problemRouter.post("/create", adminMiddleware, createProblem);
//update
// problemRouter.patch("/:id", updateProblem);
// //delete
// problemRouter.delete("/:id", deleteProblem);

// //uper ke 3 ke liye admin ka acess chahiye hoga

// //fetch
// problemRouter.get("/:id", getProblemById);
// problemRouter.get("/", getAllProblem);
// problemRouter.get("/user", solvedProblembyUser);

module.exports = problemRouter;
