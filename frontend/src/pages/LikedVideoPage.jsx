import { useEffect } from "react";
import { useLikeStore } from "../store/useLikeStore";
import LikedVidCard from "../components/LikedVidCard";
import { Loader2, Play, Shuffle } from "lucide-react";
import Errorcomponent from "../components/Errorcomponent";
import { Button } from "../components/Button";

const LikedVideoPage = () => {
  const { isFetching, isError, allVideos, allLikedVideos } = useLikeStore();

  const firstVideo = allVideos?.at(0)?.likedVideos;
  const thumbnail = firstVideo?.thumbnail || "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop";
  const totalVideos = allVideos?.length || 0;

  useEffect(() => {
    allLikedVideos();
  }, []);

  if (isFetching) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[50vh]">
        <Loader2 className="animate-spin text-primary h-10 w-10" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[50vh]">
        <Errorcomponent />
      </div>
    );
  }

  if (!totalVideos || totalVideos === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center min-h-[50vh]">
        <p className="text-muted-foreground">No liked videos found</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto p-4 md:p-6 h-[calc(100vh-4rem)] overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* Left Side - Playlist Info */}
        <div className="lg:w-[360px] flex-shrink-0 flex flex-col gap-6 p-6 rounded-xl bg-gradient-to-b from-secondary/80 to-background border border-border h-fit">
            <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
                <img src={thumbnail} alt="Playlist thumbnail" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-4">
                <div>
                    <h1 className="text-2xl font-bold">Liked Videos</h1>
                    <div className="text-sm text-muted-foreground mt-1">
                        <span className="font-medium text-foreground">You</span> • {totalVideos} videos
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button className="flex-1 gap-2 rounded-full">
                        <Play className="h-4 w-4 fill-current" />
                        Play all
                    </Button>
                    <Button variant="secondary" className="flex-1 gap-2 rounded-full">
                        <Shuffle className="h-4 w-4" />
                        Shuffle
                    </Button>
                </div>
            </div>
        </div>

        {/* Right Side - Video List */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-2">
            {allVideos.map((vid, index) => (
                <LikedVidCard key={vid._id} data={vid} index={index} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default LikedVideoPage;
