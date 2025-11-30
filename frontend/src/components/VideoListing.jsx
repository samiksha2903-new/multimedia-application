
import VideoCard from "../components/VideoCard.jsx";

const VideoListing = ({ videos }) => {
  if (!videos || videos.length === 0) {
    return (
      <div className="h-full w-full flex flex-col justify-center items-center mt-20 gap-4 text-muted-foreground">
        <div className="text-6xl">📹</div>
        <h3 className="text-xl font-semibold">No videos found</h3>
        <p>Try searching for something else or check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {videos.map((vid, index) => (
        <div key={vid._id} className="animate-in fade-in zoom-in duration-500" style={{ animationDelay: `${index * 50}ms` }}>
          <VideoCard data={vid} />
        </div>
      ))}
    </div>
  );
};

export default VideoListing;
