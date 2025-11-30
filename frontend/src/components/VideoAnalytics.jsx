import { useNavigate } from "react-router-dom"
import { Eye, MessageSquare, ThumbsUp, Calendar, Lock, Globe } from "lucide-react";
import { formatViews } from "../lib/formatFunction";

const VideoAnalytics = ({ data }) => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/watch/${id}`);
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <p>No videos found.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
          <tr>
            <th className="px-6 py-3 w-[40%]">Video</th>
            <th className="px-6 py-3">Visibility</th>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Views</th>
            <th className="px-6 py-3">Comments</th>
            <th className="px-6 py-3">Likes</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id} className="bg-card border-b border-border hover:bg-muted/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-4 cursor-pointer group" onClick={() => handleClick(item._id)}>
                  <div className="relative h-16 w-28 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img 
                      src={item.thumbnail} 
                      alt="thumbnail" 
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </p>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  {item.isPublished ? (
                    <>
                      <Globe className="h-4 w-4" />
                      <span>Public</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>Private</span>
                    </>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {item.formattedDate || new Date(item.createdAt).toLocaleDateString()}
                </div>
              </td>
              <td className="px-6 py-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  {formatViews(item.views)}
                </div>
              </td>
              <td className="px-6 py-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  {item.commentCount || 0}
                </div>
              </td>
              <td className="px-6 py-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" />
                  {item.likesCount || 0}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VideoAnalytics;
