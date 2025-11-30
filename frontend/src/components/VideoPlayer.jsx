import { useEffect, useState } from "react";
import { formatViews, formatTime } from "../lib/formatFunction.js";
import { ThumbsUp, ThumbsDown, Share2, Bell, BellRing } from "lucide-react";
import { useLikeStore } from "../store/useLikeStore.js";
import { useSubscribeStore } from "../store/useSubscribeStore.js";
import { useViewStore } from "../store/useViewStore.js";
import { Button } from "./Button";
import { cn } from "../lib/utils";

const VideoPlayer = ({ data }) => {
  const [showDesc, setShowDesc] = useState(false);
  const { toggleVideoLike, getTotalLikesForVideo, isLiked } = useLikeStore();
  const { toggleSubscription, totalSubscribersCount } = useSubscribeStore();
  const { addView } = useViewStore();

  const likes = useLikeStore((state) => state.likes);
  const isSubscribed = useSubscribeStore((state) => state.isSubscribed);
  const totalSubscribers = useSubscribeStore((state) => state.totalSubscribers);

  useEffect(() => {
    if (data?._id) {
      getTotalLikesForVideo(data._id);
      addView(data._id);
    }
  }, [data?._id]);

  useEffect(() => {
    if (data?.owner?._id) {
      totalSubscribersCount(data.owner._id);
    }
  }, [data?.owner?._id]);

  const handleLike = async () => {
    await toggleVideoLike(data._id);
  };

  const handleSubscribe = async () => {
    await toggleSubscription(data.owner._id);
  };

  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Video Player */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-lg">
        <video
          className="h-full w-full object-contain"
          src={data.videoFile}
          controls
          controlsList="nodownload"
          autoPlay
        ></video>
      </div>

      {/* Video Info */}
      <div className="space-y-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold line-clamp-2">{data.title}</h1>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Channel Info */}
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden border border-border">
              <img
                src={data.owner?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                alt={data.owner?.username}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-base md:text-lg">{data.owner?.username}</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                {formatViews(totalSubscribers)} subscribers
              </p>
            </div>
            <Button 
              onClick={handleSubscribe}
              variant={isSubscribed ? "secondary" : "default"}
              className={cn(
                "ml-4 rounded-full font-medium",
                isSubscribed && "bg-secondary hover:bg-secondary/80"
              )}
            >
              {isSubscribed ? (
                <>
                  <BellRing className="mr-2 h-4 w-4" />
                  Subscribed
                </>
              ) : (
                <>
                  <Bell className="mr-2 h-4 w-4" />
                  Subscribe
                </>
              )}
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-secondary rounded-full p-1">
              <Button 
                variant="ghost" 
                size="sm" 
                className={cn("rounded-l-full gap-2 px-4 hover:bg-background/50", isLiked && "text-primary")}
                onClick={handleLike}
              >
                <ThumbsUp className={cn("h-5 w-5", isLiked && "fill-current")} />
                <span className="font-medium">{formatViews(likes)}</span>
              </Button>
              <div className="w-px h-6 bg-border mx-1" />
              <Button 
                variant="ghost" 
                size="sm" 
                className="rounded-r-full px-4 hover:bg-background/50"
              >
                <ThumbsDown className="h-5 w-5" />
              </Button>
            </div>
            
            <Button variant="secondary" size="sm" className="rounded-full gap-2">
              <Share2 className="h-5 w-5" />
              Share
            </Button>
          </div>
        </div>

        {/* Description */}
        <div 
          className={cn(
            "bg-secondary/50 rounded-xl p-3 text-sm cursor-pointer hover:bg-secondary/70 transition-colors",
            !showDesc && "line-clamp-2"
          )}
          onClick={() => setShowDesc(!showDesc)}
        >
          <div className="font-medium mb-1">
            {formatViews(data.views)} views • {formatTime(data.createdAt)}
          </div>
          <p className={cn("whitespace-pre-wrap", !showDesc && "line-clamp-2")}>
            {data.description}
          </p>
          <button className="mt-1 font-medium text-primary text-xs">
            {showDesc ? "Show less" : "...more"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
