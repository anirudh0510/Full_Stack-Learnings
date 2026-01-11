const express = require("express");

const problemRouter = express.Router();

//create
problemRouter.post("/create", problemCreate);
//update
problemRouter.patch("/:id", problemUpdate);
//delete
problemRouter.delete("/:id", problemDelete);

//uper ke 3 ke liye admin ka acess chahiye hoga

//fetch
problemRouter.get("/:id", problemFetch);
problemRouter.get("/", getAllProblem);

problemRouter.get("/user", solvedProblem);
