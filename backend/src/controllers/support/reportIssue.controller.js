import { Report } from "../../models/support/reportIssues.model.js";

export const report = async (req, res) => {
  try {
    const { email, title, type, description } = req.body;

    const photopath = req.file ? req.file.path : null;
    // create report records
    const report = new Report({
      email,
      title,
      type,
      description,
      photo: photopath,
    });
    await report.save();
    return res
      .status(201)
      .json({ message: "Issue reported sccessfully", report: Report });
  } catch (error) {
    res.status(500);
    console.log(error);
  }
};
