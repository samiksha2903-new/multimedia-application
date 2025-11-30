import { HiOutlinePlay } from "react-icons/hi2";

const EmptyVideoComponent = () => {
  return (
    <div>
      <div className="p-2 bg-cyan-200 rounded-full">
        <HiOutlinePlay className="text-cyan-500" />
      </div>
      <p>No videos available</p>
      <p>There are no videos here available. Please try to search some thing else.</p>
    </div>
  )
}

export default EmptyVideoComponent