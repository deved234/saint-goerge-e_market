import "./styles/CategoryCircleSkeleton.css";

const CategoryCircleSkeleton = () => {
  return (
    <div className="circle-item skeleton">
      <div className="circle-img-wrapper">
        <div className="circle-img-skeleton"></div>
      </div>
      <div className="circle-text-skeleton"></div>
    </div>
  );
};

export default CategoryCircleSkeleton;
