const { getLanguageById, submitBatch } = require("../utils/problemUtility");

const createProblem = async (req, res) => {
  const {
    title,
    description,
    difficulty,
    tags,
    visibleTestCases,
    hiddenTestCases,
    startCode,
    referenceSolution,
    problemCreator,
  } = req.body;
};

//Now judge0 will be used to check the solution given by user. Do read its documentation for good understanding how it works and all
try {
  for (const { language, completeCode } of referenceSolution) {
    //source_code:
    //language_id:
    //stdin:
    //expectedOutput:
    const languageId = getLanguageById(language);

    //i will create a batch for test cases and then give , because i have only 50 limit per day in judge0 in free plan
    const submissions = visibleTestCases.map((input, output) => ({
      source_code: completeCode,
      language_id: languageId,
      stdin: input,
      expected_output: output,
    }));

    const submitResult = await submitBatch(submissions);
  }
} catch (err) {}
