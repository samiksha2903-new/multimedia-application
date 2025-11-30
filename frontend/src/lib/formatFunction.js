export const formatViews = (views) => {
    if (views >= 1e3 && views <= 1e6) return (views / 1e3).toFixed(1) + "K";
    if (views >= 1e6 && views <= 1e7) return (views / 1e6).toFixed(1) + "M";
    if (views >= 1e7) return (views / 1e7).toFixed(1) + "Cr";
    return views.toString();
  };


 // Date() is a js object that converts iso time into miliseconds number.
 export  const formatTime = (publishedAt) => {
    try {
      const now = new Date(); // current time
      const publishedTime = new Date(publishedAt); // published time of video.

      if (isNaN(publishedTime.getTime())) {
        throw new Error("Invalid date format");
      }

      const diffInmiliSec = Math.floor((now - publishedTime) / 1000);

      if (diffInmiliSec < 60) return "just now";
      if (diffInmiliSec < 3600)
        return `${Math.floor(diffInmiliSec / 60)} minutes ago`;
      if (diffInmiliSec < 86400)
        return `${Math.floor(diffInmiliSec / 3600)} hours ago`;
      if (diffInmiliSec < 2592000)
        return `${Math.floor(diffInmiliSec / 86400)} days ago`;
      if (diffInmiliSec < 31536000)
        return `${Math.floor(diffInmiliSec / 2592000)} months ago`;
      return `${Math.floor(diffInmiliSec / 31536000)} years ago`;
    } catch (error) {
      console.log("Error parsing date : ", error.message);
      return "Invalid Date";
    }
  };

  export const formatDuration = (rawSeconds) => {
    const totalSeconds = Math.floor(rawSeconds); // Remove decimal/milliseconds
  
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
  
    const formattedMinutes = hours > 0 ? String(minutes).padStart(2, '0') : String(minutes);
    const formattedSeconds = String(seconds).padStart(2, '0');
  
    return hours > 0
      ? `${hours}:${formattedMinutes}:${formattedSeconds}`
      : `${formattedMinutes}:${formattedSeconds}`;
  };
  
  
  