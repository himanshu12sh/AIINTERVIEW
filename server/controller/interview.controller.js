

import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { AskAi } from "../services/openRouter.js";
import User from "../model/auth.model.js";
import Interview from "../model/interview.model.js";

export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume is required" });
    }

    const filePath = req.file.path;

    const fileBuffer = await fs.promises.readFile(filePath);
    const uint8Array = new Uint8Array(fileBuffer);

    const pdf = await pdfjsLib.getDocument({
      data: uint8Array,
      standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/",
    }).promise;

    let resumeText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const pageText = content.items.map((item) => item.str).join(" ");
      resumeText += pageText + "\n";
    }

    resumeText = resumeText.replace(/\s+/g, " ").trim();

    const messages = [
      {
        role: "system",
        content: `
Extract structured data from resume.

Return ONLY valid JSON:
{
  "role": "string",
  "experience": "string",
  "projects": ["string"],
  "skills": ["string"]
}
`,
      },
      {
        role: "user",
        content: resumeText,
      },
    ];

    const aiResponse = await AskAi(messages);

    let parsed;
    try {
      const clean = aiResponse.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(clean);
    } catch (err) {
      return res.status(500).json({
        message: "AI parsing failed",
        raw: aiResponse,
      });
    }

    await fs.promises.unlink(filePath);

    return res.json({
      role: parsed.role || "",
      experience: parsed.experience || "",
      skills: parsed.skills || [],
      projects: parsed.projects || [],
      resumeText,
    });
  } catch (error) {
    console.log("Analyze Resume Error:", error);

    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const createInterview = async (req, res) => {
  try {
   let { experience, role, mode, skills, projects, resumeText } = req.body;
experience = experience.trim()
role = role.trim()
mode = mode.trim()
     if (!experience || !role || !mode) {
      return res.status(400).json({ message: "Experience, Role, Mode are required" })
    }
  
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(400).json({ message: "No User Found!" });
    }
    // if (user.credits < 50) {
    //   return res
    //     .status(400)
    //     .json({ message: "Not Enough credits !. Please Purchase Credits" });
    // }

    const projectText =
      Array.isArray(projects) && projects.length ? projects.join(", ") : "None";
    const skillsText =
      Array.isArray(skills) && skills.length ? skills.join(", ") : "None";
    const safeResume = resumeText.trim() || "None";

    const userPrompt = `
    Role:${role}
    Experience:${experience}
    InterviewMode:${mode}
    Projects:${projectText}
    Skills:${skillsText},
    Resume:${safeResume}
    `;

    const messages = [
      {
        role: "system",
        content: `
You are a real human interviewer conducting a professional interview.

Speak in simple, natural English as if you are directly talking to the candidate.

Generate exactly 5 interview questions.

Strict Rules:
- Each question must contain between 15 and 25 words.
- Each question must be a single complete sentence.
- Do NOT number them.
- Do NOT add explanations.
- Do NOT add extra text before or after.
- One question per line only.
- Keep language simple and conversational.
- Questions must feel practical and realistic.

Difficulty progression:
Question 1 → easy  
Question 2 → easy  
Question 3 → medium  
Question 4 → medium  
Question 5 → hard  

Make questions based on the candidate’s role, experience,interviewMode, projects, skills, and resume details.
`,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ];

    const aiResponse = await AskAi(messages);

    const questionsArray = aiResponse
      .split("\n")
      .map((q) => q.trim())
      .filter((q) => q.length > 0)
      .slice(0, 5);
    if (questionsArray.length === 0) {
      return res
        .status(400)
        .json({ message: "Ai Does not returned any question" });
    }

  // user.credits = user.credits - 50;
      await user.save();

    const interview = await Interview.create({
      userId: user._id,
      role,
      experience,
      mode,
      resumeText: safeResume,
      questions: questionsArray.map((q, index) => ({
        question: q,
        difficulty: ["easy", "easy", "medium", "medium", "hard"][index],
        timeLimit: [60, 60, 90, 90, 120][index],
      })),
    });

    res.status(201).json({
      interviewId: interview._id,
      // creditsLeft: user.credits,
      userName: user.name,
      questions: interview.questions,
    });
  } catch (error) {
return res.status(400).json({ message: "Server Error", error: error.message })  }
};

export const submitAnswer = async (req, res) => {
  try {
    const { interviewId, answer, timeTaken, questionIndex } = req.body;
    const interview = await Interview.findById(interviewId);
    const question = await interview.questions[questionIndex];

    if (!answer) {
      ((question.score = 0),
        (question.feedback = "You Did not submitted answer"),
        (question.answer = ""));

      await interview.save();

      return res.json({ feedback: question.feedback });
    }
    if (timeTaken > question.timeLimit) {
      ((question.score = 0),
        (question.feedback =
          "You took more time to answer. Answer not evaluated!"),
        (question.answer = ""));

      await interview.save();

      return res.json({ feedback: feedback.question });
    }

    const messages = [
      {
        role: "system",
        content: `
You are a professional human interviewer evaluating a candidate's answer in a real interview.

Evaluate naturally and fairly, like a real person would.

Score the answer in these areas (0 to 10):

1. Confidence – Does the answer sound clear, confident, and well-presented?
2. Communication – Is the language simple, clear, and easy to understand?
3. Correctness – Is the answer accurate, relevant, and complete?

Rules:
- Be realistic and unbiased.
- Do not give random high scores.
- If the answer is weak, score low.
- If the answer is strong and detailed, score high.
- Consider clarity, structure, and relevance.

Calculate:
finalScore = average of confidence, communication, and correctness (rounded to nearest whole number).

Feedback Rules:
- Write natural human feedback.
- 10 to 15 words only.
- Sound like real interview feedback.
- Can suggest improvement if needed.
- Do NOT repeat the question.
- Do NOT explain scoring.
- Keep tone professional and honest.

Return ONLY valid JSON in this format:

{
  "confidence": number,
  "communication": number,
  "correctness": number,
  "finalScore": number,
  "feedback": "short human feedback"
}
`,
      },
      {
        role: "user",
        content: `
Question: ${question.question}
Answer: ${answer}
`,
      },
    ];
    const aiResponse = await AskAi(messages);

    const parsed = JSON.parse(aiResponse);

    question.answer = answer;
    question.confidence = parsed.confidence;
    question.communication = parsed.communication;
    question.correctness = parsed.correctness;
    question.finalscore = parsed.finalScore;
    question.score = parsed.finalScore;
    question.feedback = parsed.feedback;

    await interview.save();
    return res.status(201).json({ feedback: parsed.feedback });
  } catch (error) {
    return res.status(400).json({ message: `Server Error ${error}` });
  }
};

export const finishInterview = async (req, res) => {
  try {
    const { interviewId } = req.body;
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(400).json({ message: "Interview not completed" });
    }

    const totalQuestions = interview.questions.length;
    let totalConfidence = 0;
    let totalCorretness = 0;
    let totalCommunication = 0;
    let totalScore = 0;

    interview.questions.forEach((q) => {
      ((totalConfidence += q.confidence || 0),
        (totalCorretness += q.correctness || 0),
        (totalCommunication += q.communication || 0),
        (totalScore += q.score || 0));
    });

    const finalScore = totalQuestions ? totalScore / totalQuestions : 0;
    const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
    const avgCorrectness =
      totalQuestions ? totalCorretness / totalQuestions : 0;
    const avgCommunication =
      totalQuestions ? totalCommunication / totalQuestions : 0;

    interview.finalscore = finalScore;
    interview.status = "Completed";
    await interview.save();

    return res.status(200).json({
      finalScore: Number(finalScore.toFixed(1)),
      confidence: Number(avgConfidence.toFixed(1)),
      communication: Number(avgCommunication.toFixed(1)),
      correctness: Number(avgCorrectness.toFixed(1)),
      status: "Completed",
      questionWiseScore: interview.questions.map((q) => ({
        question: q.question,
        score: q.score || 0,
        feedback: q.feedback || "",
        confidence: q.confidence || 0,
        communication: q.communication || 0,
        correctness: q.correctness || 0,
      })),
    });
  } catch (error) {
    return res.status(400).json({ message: `Server Error ${error}` });
  }
};


export  const getInterviews=async(req,res)=>{
  try {
    const interviews=await Interview.find({userId:req.userId}).sort({createdAt:-1}).select("role experience mode finalscore status createdAt")

   return res.status(200).json(interviews)

  } catch (error) {
    return res.status(400).json({message:`Server error : ${error}`})
    
  }
}

export const getSpecificInterview = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id)  

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" })
    }

    const totalQuestions = interview.questions.length  

    let totalConfidence = 0;
    let totalCorrectness = 0;
    let totalCommunication = 0;

    interview.questions.forEach((q) => {
      totalConfidence += q.confidence || 0
      totalCorrectness += q.correctness || 0
      totalCommunication += q.communication || 0
    });

    const avgConfidence = totalQuestions ? totalConfidence / totalQuestions : 0;
    const avgCorrectness = totalQuestions ? totalCorrectness / totalQuestions : 0;
    const avgCommunication = totalQuestions ? totalCommunication / totalQuestions : 0;

    return res.status(200).json({          // fixed
      finalScore: interview.finalscore,    // fixed
      confidence: Number(avgConfidence.toFixed(1)),
      communication: Number(avgCommunication.toFixed(1)),
      correctness: Number(avgCorrectness.toFixed(1)),
      questionWiseScore: interview.questions,
    })

  } catch (error) {
    return res.status(400).json({ message: `Server error: ${error}` })
  }
}