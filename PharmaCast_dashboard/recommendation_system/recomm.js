const express = require("express");
const { spawn } = require("child_process");
const stack = require("./stack");

const app = express();
app.use(express.json());

// Function to call recomm.py
function callHuggingFaceModel(prompt) {
  return new Promise((resolve, reject) => {
    const python = spawn("python3", ["recomm.py", prompt]);

    let data = "";
    let error = "";

    python.stdout.on("data", (chunk) => {
      data += chunk.toString();
    });

    python.stderr.on("data", (chunk) => {
      error += chunk.toString();
    });

    python.on("close", (code) => {
      if (code !== 0 || error) {
        reject(error || "Python script failed");
      } else {
        resolve(data.trim());
      }
    });
  });
}

// API endpoint
app.post("/generate", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await callHuggingFaceModel(prompt);

    // If response is valid, store it in stack
    if (response && response !== "not found" && response !== "limit exceeded") {
      stack.push(response);
      return res.json({ result: response });
    } else {
      // Return topmost stack content if response invalid
      const fallback = stack.peek();
      return res.json({
        result: fallback || "No previous content available",
        note: "Returned from stack (Hugging Face unavailable)"
      });
    }
  } catch (err) {
    console.error("Error:", err);

    // Return topmost stack content if Python failed
    const fallback = stack.peek();
    return res.json({
      result: fallback || "No previous content available",
      note: "Returned from stack (Error occurred)"
    });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
