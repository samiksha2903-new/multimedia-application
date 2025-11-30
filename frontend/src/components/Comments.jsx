import CommentCard from "./CommentCard";
import { useEffect, useState } from "react";
import { useCommentStore } from "../store/useCommentStore";
import { useParams } from "react-router-dom";
import { Button } from "./Button";
import { Input } from "./Input";
import { Send } from "lucide-react";

const Comments = ({ data }) => {
  const { videoId } = useParams();
  const { addComment, getVideoComments } = useCommentStore();
  const [formData, setFormData] = useState({
    content: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.content.trim()) return;
    
    await addComment(videoId, formData);
    setFormData({ content: "" });
  }

  useEffect(() => {
    getVideoComments(videoId);
  }, [videoId]); // Changed dependency to videoId to avoid infinite loop if getVideoComments updates state that triggers re-render

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <h3 className="text-xl font-bold">{data?.length || 0} Comments</h3>
      </div>

      <div className="flex gap-4">
        <div className="h-10 w-10 rounded-full bg-secondary flex-shrink-0 overflow-hidden">
           <img 
             src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`} 
             alt="current user" 
             className="h-full w-full object-cover"
           />
        </div>
        <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <Input 
            type="text" 
            name="content" 
            value={formData.content} 
            onChange={handleChange} 
            className="flex-1" 
            placeholder="Add a comment..." 
          />
          <Button type="submit" disabled={!formData.content.trim()}>
            <Send className="h-4 w-4 mr-2" />
            Comment
          </Button>
        </form>
      </div>

      <div className="space-y-4">
        {data && data.map((content, indx) => (
            <CommentCard key={content._id || indx} data={content}/>
        ))}
      </div>
    </div>
  )
}

export default Comments