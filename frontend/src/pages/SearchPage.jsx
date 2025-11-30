import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import VideoListing from "../components/VideoListing";
import { Loader2 } from "lucide-react";

// Placeholder for search functionality if not in store
// You might need to implement a search service or update the store
const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [loading, setLoading] = useState(false);
  const [results] = useState([]);


  // Mocking search for now or assuming a fetch function exists
  // In a real app, you'd call an API endpoint here
  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      setLoading(true);
      try {
        // Replace with actual API call
        // const res = await axios.get(`/api/v1/videos?query=${query}`);
        // setResults(res.data.data);
        
        // For now, let's just pretend we are searching or use existing videos if available in store
        // This part depends on how the backend search is implemented
        console.log("Searching for:", query);
        // setResults([]); 
      } catch (error) {
        console.error("Search failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Search Results for "{query}"</h1>
      
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <VideoListing videos={results} />
      )}
    </div>
  );
};

export default SearchPage;
