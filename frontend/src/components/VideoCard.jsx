
import { useNavigate } from "react-router-dom";
import { formatDuration, formatTime, formatViews } from "../lib/formatFunction";
import { useVideoStore } from "../store/useVideoStore";
import { useViewStore } from "../store/useViewStore";
import { useUserStore } from "../store/useUserStore";
import { MoreVertical } from "lucide-react";
import { Button } from "./Button";

const VideoCard = ({ data }) => {
  const navigate = useNavigate();
  const { getVideoById } = useVideoStore();
  const { addView } = useViewStore();
  const { addToWatchHistory } = useUserStore();

  const handleClick = () => {
    addView(data._id);
    addToWatchHistory(data._id);
    getVideoById(data._id);
    navigate(`/watch/${data._id}`);
  };

  return (
    <div 
      onClick={handleClick} 
      className="group flex flex-col gap-3 cursor-pointer"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-muted shadow-lg shadow-black/20 group-hover:shadow-primary/20 transition-all duration-300">
        <img
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={data.thumbnail}
          alt={data.title}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
           <div className="w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-75">
             <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
           </div>
        </div>
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-md text-white text-xs font-medium rounded-md border border-white/10">
          {formatDuration(data.duration)}
        </div>
      </div>

      {/* Info */}
      <div className="flex gap-3 items-start px-1">
        <div className="flex-shrink-0">
          <img
            src={data.video_user_details?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
            alt="avatar"
            className="h-10 w-10 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-colors duration-300"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {data.title}
          </h3>
          <div className="mt-1.5 text-sm text-muted-foreground flex flex-col gap-0.5">
            <div className="hover:text-foreground transition-colors font-medium">
              {data.video_user_details?.username}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <span>{formatViews(data.views)} views</span>
              <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground"></span>
              <span>{formatTime(data.createdAt)}</span>
            </div>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-muted-foreground hover:text-primary">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default VideoCard;
