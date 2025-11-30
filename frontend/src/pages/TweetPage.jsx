import { Button } from "../components/Button";
import { ThumbsUp, MessageSquare } from "lucide-react";

const TweetPage = () => {
  // Mock tweets
  const tweets = [
    {
      id: 1,
      content: "Just uploaded a new video! Check it out 🚀",
      createdAt: "2 hours ago",
      likes: 45,
      user: {
        username: "StreamerX",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
      }
    },
    {
      id: 2,
      content: "What kind of content do you want to see next?",
      createdAt: "1 day ago",
      likes: 120,
      user: {
        username: "StreamerX",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
      }
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold mb-6">Community Posts</h1>
      
      {/* Create Tweet Input */}
      <div className="bg-card border border-border rounded-xl p-4 space-y-4">
        <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-muted overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Me" />
            </div>
            <textarea 
                className="flex-1 bg-transparent resize-none outline-none min-h-[80px] placeholder:text-muted-foreground"
                placeholder="What's on your mind?"
            />
        </div>
        <div className="flex justify-end">
            <Button size="sm">Post</Button>
        </div>
      </div>

      {/* Tweets List */}
      <div className="space-y-4">
        {tweets.map((tweet) => (
          <div key={tweet.id} className="bg-card border border-border rounded-xl p-4 space-y-3">
            <div className="flex gap-3 items-center">
                <div className="h-10 w-10 rounded-full bg-muted overflow-hidden">
                    <img src={tweet.user.avatar} alt={tweet.user.username} />
                </div>
                <div>
                    <div className="font-semibold text-sm">{tweet.user.username}</div>
                    <div className="text-xs text-muted-foreground">{tweet.createdAt}</div>
                </div>
            </div>
            
            <p className="text-sm">{tweet.content}</p>
            
            <div className="flex gap-4 pt-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    {tweet.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Reply
                </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TweetPage;
