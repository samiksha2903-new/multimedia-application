import { useEffect } from 'react';
import { Loader2 } from "lucide-react";
import { useDashboardStore } from '../store/useDashboardStore';
import Errorcomponent from '../components/Errorcomponent';
import VideoAnalytics from '../components/VideoAnalytics';
import { Button } from "../components/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs";

const MyContentPage = () => {
  const { isFetching, isError, allContent } = useDashboardStore();
  const getContent = useDashboardStore(state => state.getAllContent);

  useEffect(() => {
    getContent();
  }, []);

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

  return (
    <div className='max-w-7xl mx-auto px-4 py-8 space-y-6'>
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Channel Content</h1>
            <Button>Upload New Video</Button>
        </div>
        
        <Tabs defaultValue="videos" className="w-full">
            <div className="border-b border-border mb-4">
                <TabsList className="bg-transparent p-0 h-auto">
                    {["Videos", "Tweets"].map((tab) => (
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
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                    <VideoAnalytics data={allContent} />
                </div>
            </TabsContent>

            <TabsContent value="tweets">
                <div className="text-center py-20 text-muted-foreground">
                    <p>No tweets found.</p>
                </div>
            </TabsContent>
        </Tabs>
    </div>
  )
}

export default MyContentPage