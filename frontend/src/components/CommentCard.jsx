import { Trash2 } from "lucide-react";
import { formatTime } from "../lib/formatFunction";
import { useCommentStore } from "../store/useCommentStore";

import { useEffect, useState } from "react";
import { Button } from "./Button";


const CommentCard = ({ data }) => {

  const [isAuthorized, setIsAuthorized] = useState(false);
  const { deleteComment } = useCommentStore();
  
  // Safe access to localStorage
  const authUserStr = localStorage.getItem("auth-storage");
  const authUser = authUserStr ? JSON.parse(authUserStr) : null;
  const user = authUser?.state?.authUser?.data?._id;
  
  useEffect(() => {
    if (user && data.owner && user === data.owner) {
      setIsAuthorized(true);
    }
  }, [user, data.owner]);
  
  const handleDelete = (commentId) => {
    deleteComment(commentId, data.owner);
  }

  return (
    <div className="flex gap-4 group">
      <div className="h-10 w-10 rounded-full overflow-hidden bg-secondary flex-shrink-0">
        <img
          src={data.user_details?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.user_details?.username}`}
          alt="profile"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{data.user_details?.username}</span>
                <span className="text-xs text-muted-foreground">
                    {formatTime(data.createdAt)}
                </span>
            </div>
            {isAuthorized && (
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(data._id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
            )}
        </div>
        <p className="text-sm mt-1 text-foreground/90">{data.content}</p>
      </div>
    </div>
  );
};

export default CommentCard;
