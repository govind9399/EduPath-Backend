import axios from "axios";

export const fetchYouTubeMetadata = async (videoId) => {
  const API_KEY = process.env.YOUTUBE_API_KEY;

  const url = "https://www.googleapis.com/youtube/v3/videos";

  const response = await axios.get(url, {
    params: {
      part: "snippet,contentDetails,statistics",
      id: videoId,
      key: API_KEY,
    },
  });

  if (!response.data.items.length) {
    throw new Error("Invalid YouTube video ID");
  }

  const video = response.data.items[0];

  return {
    videoId,
    title: video.snippet.title,
    description: video.snippet.description,
    thumbnail: video.snippet.thumbnails.high.url,
    channelId: video.snippet.channelId,
    channelTitle: video.snippet.channelTitle,
    tags: video.snippet.tags || [],
    categoryId: video.snippet.categoryId,
    publishedAt: video.snippet.publishedAt,
    duration: video.contentDetails.duration,
    viewCount: Number(video.statistics.viewCount),
    likeCount: Number(video.statistics.likeCount || 0),
    commentCount: Number(video.statistics.commentCount || 0),
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
  };
};
