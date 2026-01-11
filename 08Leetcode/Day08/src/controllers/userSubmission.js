const Problem = require("../Models/problem");
const Submission = require("../Models/submission");
const {
  getLanguageById,
  submitBatch,
  submitToken,
} = require("../utils/problemUtility");

const submitCode = async (req, res) => {
  try {
    const userId = req.result._id;
    const problemId = req.params.id;

    const { code, language } = req.body;
    if (!userId || !code || !problemId || !language)
      return res.send.status(400).send("Some field missing");

    //fetch the problem from database first
    const problem = await Problem.findById(problemId);
    //testcases(hidden)
    const submittedResult = await Submission.create({
      userId,
      problemId,
      code,
      language,
      status: "pending",
      testCasesTotal: problem.hiddenTestCases.length,
    });
    //Judge0 ko code submit karana hai
    const languageId = getLanguageById(language);
    // I am creating Batch submission
    const submissions = problem.hiddenTestCases.map((testcase) => ({
      source_code: code,
      language_id: languageId,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    const submitResult = await submitBatch(submissions);

    const resultToken = submitResult.map((value) => value.token);

    const testResult = await submitToken(resultToken);

    //submittedResult ko update marungs
    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = "accepted";
    let errorMessage = null;

    for (const test of testResult) {
      if (test.status_id == 3) {
        testCasesPassed++;
        runtime = runtime + parseFloat(test.time);
        memory = Math.max(memory, test.memory);
      } else {
        if (test.status_id === 4) {
          status == "error";
          errorMessage = test.stderr;
        } else {
          status == "wrong";
          errorMessage = test.stderr;
        }
      }
    }

    //store the result in database
    submittedResult.status = status;
    submittedResult.testCasesPassed = testCasesPassed;
    submittedResult.errorMessage = errorMessage;
    submittedResult.runtime = runtime;
    submittedResult.memory = memory;

    await submittedResult.save();

    //problem id ko insertvkarendge user schema ke problemsolved main if it is not present there
    if (!req.result.problemSolved.includes(problemId)) {
      req.result.problemSolved.push(problemId);
      await req.result.save();
    }

    res.status(201).send(submittedResult);
  } catch (err) {
    res.status(500).send("Internal Server Error" + err);
  }
};
const runCode = async (req, res) => {
  try {
    const userId = req.result._id;
    const problemId = req.params.id;

    const { code, language } = req.body;
    if (!userId || !code || !problemId || !language)
      return res.send.status(400).send("Some field missing");

    //fetch the problem from database first
    const problem = await Problem.findById(problemId);
    //Judge0 ko code submit karana hai
    const languageId = getLanguageById(language);
    // I am creating Batch submission
    const submissions = problem.visibleTestCases.map((testcase) => ({
      source_code: code,
      language_id: languageId,
      stdin: testcase.input,
      expected_output: testcase.output,
    }));

    const submitResult = await submitBatch(submissions);

    const resultToken = submitResult.map((value) => value.token);

    const testResult = await submitToken(resultToken);

    res.status(201).send(testResult);
  } catch (err) {
    res.status(500).send("Internal Server Error" + err);
  }
};

module.exports = { submitCode, runCode };
