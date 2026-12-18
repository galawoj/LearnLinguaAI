import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;

// Models the frontend is allowed to use (protects the API key from abuse).
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o", "gpt-4-turbo"];
const MAX_MESSAGES = 50;

if (!API_KEY) {
  console.warn("WARNING: API_KEY environment variable is not set!");
}

// Parse JSON request bodies (without this req.body is undefined).
app.use(express.json({ limit: "100kb" }));

app.get("/", (_req: Request, res: Response) => {
  res.send("LearnLinguaAI backend is running");
});

async function chatHandler(req: Request, res: Response) {
  const { model, messages } = req.body ?? {};

  if (!ALLOWED_MODELS.includes(model)) {
    res.status(400).json({ error: `Model not allowed: ${model}` });
    return;
  }
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES
  ) {
    res.status(400).json({ error: "Invalid 'messages' field" });
    return;
  }
  if (!API_KEY) {
    res.status(500).json({ error: "Server is missing API_KEY" });
    return;
  }

  try {
    // Forward only the request BODY (model + messages) to OpenAI.
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      { model, messages },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 60000,
      }
    );
    res.json(response.data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      console.error("OpenAI API error:", error.response.status, error.response.data);
      res.status(error.response.status).json(error.response.data);
    } else {
      console.error("Error fetching data from OpenAI API:", error);
      res.status(502).json({ error: "Error fetching data from OpenAI API" });
    }
  }
}

// Azure API Management may forward requests to "/", "/api" or "/backend/api",
// so handle all of these paths.
app.post(["/", "/api", "/backend/api"], chatHandler);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
