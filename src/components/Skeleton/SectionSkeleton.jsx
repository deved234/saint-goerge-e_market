import "./styles/SectionSkeleton.css";

const SectionSkeleton = ({ lines = 3, rowCount = 2 }) => {
  return (
    <div className="section-skeleton">
      <div className="title-skeleton"></div>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`text-skeleton ${i === lines - 1 ? "short" : ""}`}></div>
      ))}
      {Array.from({ length: rowCount }).map((_, i) => (
        <div key={i} className={`row-skeleton ${i === rowCount - 1 ? "short" : ""}`}></div>
      ))}
    </div>
  );
};

export default SectionSkeleton;
