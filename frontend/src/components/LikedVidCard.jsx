import { MoreVertical, Clock, Bookmark } from "lucide-react";
import { formatTime, formatViews } from "../lib/formatFunction";
import { useNavigate } from "react-router-dom";
import { Button } from "./Button";

const LikedVidCard = ({ data, index }) => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-4 p-2 rounded-xl hover:bg-secondary/50 transition-colors group cursor-pointer items-center">
      <div className="text-muted-foreground w-6 text-center hidden md:block">
        {index + 1}
      </div>
      
      <div onClick={() => navigate(`/watch/${data?.likedVideos?._id}`)} className="relative h-24 w-40 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <img
          src={data.likedVideos.thumbnail}
          alt="thumbnail"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex justify-between items-start gap-4">
        <div onClick={() => navigate(`/watch/${data?.likedVideos?._id}`)} className="flex-1">
          <h3 className="font-semibold text-base line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {data?.likedVideos?.title}
          </h3>
          <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-1">
            <span className="hover:text-foreground transition-colors">{data?.likedVideos?.owner_details?.username}</span>
            <span>•</span>
            <span>{formatViews(data?.likedVideos?.views)} views</span>
            <span>•</span>
            <span>{formatTime(data?.likedVideos?.createdAt)}</span>
          </div>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LikedVidCard;
