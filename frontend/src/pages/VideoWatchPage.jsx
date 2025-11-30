import VideoPlayer from "../components/VideoPlayer";
import { useVideoStore } from "../store/useVideoStore";
import { Loader2 } from "lucide-react";
import Errorcomponent from "../components/Errorcomponent";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import RecommendedVideos from "../components/RecommendedVideos";
import Comments from "../components/Comments";
import { useCommentStore } from "../store/useCommentStore";

const VideoWatchPage = () => {
  const { videoId } = useParams();
  const { videoById, isError, isVideoFetching, getVideoById, videos } = useVideoStore();
  const { allComments, deleteComment } = useCommentStore();
  const getAllVideosData = useVideoStore(state => state.getAllVideos);
  const getAllVideoComments = useCommentStore((state) => state.getVideoComments);

  useEffect(() => {
    if (videoId) {
      getVideoById(videoId);
      getAllVideoComments(videoId);
    }
  }, [videoId, deleteComment]);

  useEffect(() => {
    if (!videos) {
      getAllVideosData();
    }
  }, []);

  if (isVideoFetching) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[50vh]">
        <Loader2 className="animate-spin text-primary h-10 w-10" />
      </div>
    );
  }

  if (isError || !videoById) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[50vh]">
        <Errorcomponent message={!videoById ? "Video not found" : undefined} />
      </div>
    );
  }
  
  return (
    <div className="max-w-[1800px] mx-auto px-4 md:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Video + Comments */}
        <div className="lg:col-span-2 space-y-6">
          <VideoPlayer data={videoById} />
          <div className="hidden lg:block">
             <Comments data={allComments} />
          </div>
        </div>

        {/* Right Side: Recommended Videos */}
        <div className="space-y-6">
          <RecommendedVideos data={videos} />
          <div className="lg:hidden">
             <Comments data={allComments} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoWatchPage;
