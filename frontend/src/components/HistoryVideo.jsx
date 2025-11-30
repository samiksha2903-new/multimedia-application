import { useNavigate } from "react-router-dom";
import { X, MoreVertical } from "lucide-react";
import { useUserStore } from "../store/useUserStore";
import { formatDuration, formatViews } from "../lib/formatFunction";
import { Button } from "./Button";

const HistoryVideo = ({ data }) => {
   const navigate = useNavigate();
   const { deleteOneVideoFromHistory } = useUserStore();

   const handleClick = () => {
    navigate(`/watch/${data._id}`);
  }
  
  return (
    <div className="flex gap-4 p-2 rounded-xl hover:bg-secondary/50 transition-colors group cursor-pointer">
        <div onClick={handleClick} className="relative h-32 w-56 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            <img src={data.thumbnail} alt="thumbnail" className="h-full w-full object-cover" />
            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                {formatDuration(data.duration)}
            </div>
        </div>
        <div className="flex-1 min-w-0 relative">
            <div className="flex justify-between items-start gap-2">
                <div onClick={handleClick} className="flex-1">
                    <h3 className="font-semibold text-lg line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
                        {data.title}
                    </h3>
                    <div className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                        <span className="hover:text-foreground transition-colors">{data?.owner?.username}</span>
                        <span>•</span>
                        <span>{formatViews(data.views)} views</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {data.description}
                    </p>
                </div>
                <div className="flex items-start">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="opacity-0 group-hover:opacity-100 transition-opacity -mr-2"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteOneVideoFromHistory(data._id);
                        }}
                    >
                        <X className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity -mr-2">
                        <MoreVertical className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HistoryVideo