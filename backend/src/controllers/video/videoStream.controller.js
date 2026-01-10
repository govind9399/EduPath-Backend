import fs from "fs";
import path from "path";

export const streamVideo = (req, res) => {
  try {
    // Regex match group
    const videoRelativePath = req.params[0];
    const videoPath = path.join(process.cwd(), videoRelativePath);

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (!range) {
      return res.status(416).send("Range header required");
    }

    const start = Number(range.replace(/\D/g, ""));
    const end = Math.min(start + 1024 * 1024, fileSize - 1);

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": end - start + 1,
      "Content-Type": "video/mp4",
    });

    fs.createReadStream(videoPath, { start, end }).pipe(res);
  } catch (error) {
    console.error("STREAM ERROR:", error);
    res.sendStatus(500);
  }
};
