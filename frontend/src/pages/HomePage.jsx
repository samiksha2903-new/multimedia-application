import { useEffect } from 'react';
import HomeSkeleton from '../components/skeletons/HomeSkeleton';
import { useVideoStore } from '../store/useVideoStore';
import Errorcomponent from '../components/Errorcomponent';
import VideoListing from '../components/VideoListing';

const HomePage = () => {
  const { videos, isError, isVideoFetching } = useVideoStore();

  const getAllVideosData = useVideoStore(state => state.getAllVideos);

  useEffect(() => {
    if (!videos) {
      getAllVideosData();
    }
  }, []);

  if (isVideoFetching) {
      return (
        <HomeSkeleton />
      )  
  }

  if (isError) {
    return (
      <Errorcomponent />
    )
  }

  return (
    <div>
      <VideoListing videos={videos} />
    </div>
  )
}

export default HomePage;