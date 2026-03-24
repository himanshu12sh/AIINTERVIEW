import axios from "axios";

export const AskAi = async (messages) => {
  try {
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      throw new Error("Message Array is empty");
    }

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-4o-mini",
        messages: messages,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const content=response?.data?.choices?.[0]?.message?.content

    if(!content || !content.trim()){
        throw new Error("AI returned Empty response");
    }

    return content

  } catch (error) {
    console.log("Ask API Error:", error?.response?.data || error.message);
    throw error;
  }
};