const HomeSkeleton = () => {
  const skeletonHome = Array(9).fill(null);
  return (
    <div className="grid grid-cols-3 gap-4 p-2">
      {skeletonHome.map((_, indx) => (
        <div key={indx} className="">
          <div className="skeleton h-40 m-1 w-full"></div>
          <div className="skeleton h-3.5 m-1 w-28"></div>
          <div className="skeleton h-4 m-1 w-full"></div>
          <div className="skeleton h-4 m-1 w-full"></div>
        </div>
      ))}
    </div>
  );
};

export default HomeSkeleton;
