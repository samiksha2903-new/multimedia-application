import RecommendCard from "./RecommendCard"

const RecommendedVideos = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Recommended</h3>
      <div className="flex flex-col gap-3">
        {data.map((vid, indx) => (
          <RecommendCard key={vid._id || indx} data={vid} />
        ))}
      </div>
    </div>
  )
}

export default RecommendedVideos