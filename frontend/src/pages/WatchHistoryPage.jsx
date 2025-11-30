import { useEffect } from "react";
import Errorcomponent from "../components/Errorcomponent";
import HistoryVideo from "../components/HistoryVideo";
import { useUserStore } from "../store/useUserStore";
import { Loader2, Trash2, History } from "lucide-react";
import { Button } from "../components/Button";

const WatchHistoryPage = () => {
  const { watchHistory, isError, isFetching, getWatchHistory, deleteAllVideos} = useUserStore()

  useEffect(() => {
    getWatchHistory();
  }, []);

  const handleDelete = () => {
    deleteAllVideos();
  }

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

  if (!watchHistory || watchHistory.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center min-h-[50vh] gap-4 text-muted-foreground">
        <History className="h-16 w-16 opacity-20" />
        <p className="text-lg font-medium">No watch history found</p>
        <p className="text-sm">Videos you watch will appear here</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Watch History</h1>
        <Button 
          variant="destructive" 
          onClick={handleDelete}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Clear all watch history
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-4">
          {watchHistory.map((data) => (
            <HistoryVideo key={data._id} data={data}/>
          ))}
        </div>
        
        {/* Sidebar area for history stats or filters could go here */}
        <div className="hidden lg:block w-80 space-y-6">
            <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold mb-2">History Type</h3>
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-secondary/50 rounded-lg cursor-pointer">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        Watch history
                    </div>
                    <div className="flex items-center gap-2 p-2 hover:bg-secondary/50 rounded-lg cursor-pointer text-muted-foreground">
                        <div className="h-2 w-2 rounded-full bg-transparent border border-muted-foreground" />
                        Community posts
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default WatchHistoryPage;