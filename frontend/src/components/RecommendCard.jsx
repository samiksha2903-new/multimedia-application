import { formatTime, formatViews } from '../lib/formatFunction';
import { useNavigate } from "react-router-dom";

const RecommendCard = ({ data }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/watch/${data._id}`);
  }

  return (
    <div 
        onClick={handleClick} 
        className='flex gap-3 cursor-pointer group hover:bg-secondary/50 p-2 rounded-xl transition-colors'
    >
        <div className='relative h-24 w-40 flex-shrink-0 rounded-lg overflow-hidden bg-muted'>
            <img 
                className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-300' 
                src={data.thumbnail} 
                alt="thumbnail" 
            />
        </div>
        <div className='flex flex-col gap-1 min-w-0'>
            <h4 className='font-semibold text-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors'>
                {data.title}
            </h4>
            <div className='text-xs text-muted-foreground'>
                <p className='hover:text-foreground transition-colors'>
                    {data.video_user_details?.username}
                </p>
                <p>
                    {formatViews(data.views)} views • {formatTime(data.createdAt)}
                </p>
            </div>
        </div>
    </div>
  )
}

export default RecommendCard