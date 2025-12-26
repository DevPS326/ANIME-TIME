import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import VideoPlayer from "./VideoPlayer";

const Player = () => {
  const { animeId, episodeId } = useParams();
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    const fetchVideoUrl = async () => {
      try {
        const response = await fetch(
          `/api/v2/episode/sources?animeId=${animeId}&episodeId=${episodeId}`
        );
        const data = await response.json();
        setVideoUrl(data.sources[0].url);
      } catch (error) {
        console.error("Error fetching video URL:", error);
      }
    };

    fetchVideoUrl();
  }, [animeId, episodeId]);

  return (
    <div className="player-wrapper">
      {videoUrl ? (
        <VideoPlayer src={videoUrl} />
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Player;
