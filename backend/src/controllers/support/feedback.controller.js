  // import { Feedback } from "../models/support/feedback.model.js";
 import { Feedback } from "../../models/support/feedback.model.js";
export const feedback = async (req, res) => {
  try {
       const response = req.body;
       await Feedback.create(response);
     console.log(res.body)
    res.status(201).json({
      message: "Feedback submitted successfully",
    });
  } catch (error) {
    console.error("Feedback error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};
