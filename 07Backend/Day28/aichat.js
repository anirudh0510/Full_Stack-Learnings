const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: "AIzaSyAt4_VWYAiw9jVn5pj-DrJTXUHGeuRNrk8",
});

async function main(msg) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: msg,
  });
  return response.text;
}

module.exports = main;
