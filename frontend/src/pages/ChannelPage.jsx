import { Button } from "../components/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs"; // We need to create Tabs component
import VideoListing from "../components/VideoListing";
import { useUserStore } from "../store/useUserStore"; // Assuming user store has profile data
import { useParams } from "react-router-dom";


// Mock Tabs component for now if not exists, or I will create it next
const ChannelPage = () => {
  const { username } = useParams();
  
  // Mock data - replace with actual data fetching
  const channelData = {
    username: username || "User",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
    coverImage: "https://images.unsplash.com/photo-1626544827763-d516dce335ca?q=80&w=1200&auto=format&fit=crop",
    subscribers: 1200,
    videos: [], // Populate with video objects
    tweets: []
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Cover Image */}
      <div className="h-48 md:h-64 w-full rounded-xl overflow-hidden bg-muted relative">
        <img 
          src={channelData.coverImage} 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start px-4">
        <div className="h-32 w-32 rounded-full border-4 border-background -mt-16 overflow-hidden bg-background relative z-10">
          <img 
            src={channelData.avatar} 
            alt="Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 space-y-2 mt-2">
          <h1 className="text-3xl font-bold">{channelData.username}</h1>
          <div className="text-muted-foreground flex gap-2 text-sm">
            <span>@{channelData.username}</span>
            <span>•</span>
            <span>{channelData.subscribers} subscribers</span>
            <span>•</span>
            <span>{channelData.videos.length} videos</span>
          </div>
          <p className="text-sm max-w-2xl text-muted-foreground">
            Welcome to my channel! I create videos about coding, design, and technology.
          </p>
        </div>

        <div className="mt-4 md:mt-0">
          <Button>Subscribe</Button>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="videos" className="w-full">
        <div className="border-b border-border mb-4">
            <TabsList className="bg-transparent p-0 h-auto">
                {["Videos", "Playlists", "Tweets", "Subscribed"].map((tab) => (
                    <TabsTrigger
                        key={tab}
                        value={tab.toLowerCase()}
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
                    >
                        {tab}
                    </TabsTrigger>
                ))}
            </TabsList>
        </div>

        <TabsContent value="videos">
            <VideoListing videos={channelData.videos} />
        </TabsContent>
        
        <TabsContent value="tweets">
            <div className="text-center text-muted-foreground py-10">No tweets yet.</div>
        </TabsContent>

        <TabsContent value="playlists">
             <div className="text-center text-muted-foreground py-10">No playlists created.</div>
        </TabsContent>

        <TabsContent value="subscribed">
             <div className="text-center text-muted-foreground py-10">No subscriptions visible.</div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChannelPage;
