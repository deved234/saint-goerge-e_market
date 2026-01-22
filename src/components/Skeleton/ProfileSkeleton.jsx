import "./styles/ProfileSkeleton.css";

const ProfileSkeleton = () => {
  return (
    <div className="admin-content-page">
      <div className="profile-header">
        <div className="skeleton Profile-skeleton-title"></div>
        <div className="skeleton Profile-skeleton-btn"></div>
      </div>

      <div className="profile-form-layout">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="Profile-skeleton-field">
            <div className="skeleton Profile-skeleton-label"></div>
            <div className="skeleton Profile-skeleton-input"></div>
          </div>
        ))}
      </div>

      <div className="skeleton Profile-skeleton-delete"></div>
    </div>
  );
};

export default ProfileSkeleton;
