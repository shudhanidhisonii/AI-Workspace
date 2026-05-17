
import model from "../config/gem.js";

export const summarizeNote = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        message: "Content is required",
      });
    }

    const result = await model.generateContent(
      `Summarize this:\n${content}`
    );

    const response = result.response.text();

    res.status(200).json({
      summary: response,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};