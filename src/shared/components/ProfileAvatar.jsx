import { useState } from "react";

const ProfileAvatar = ({ userProfile, size = "w-11 h-11", className = "" }) => {
  const [imageError, setImageError] = useState(false);

  if (!userProfile) {
    return null;
  }

  const initial = (userProfile.name?.trim() || userProfile.email?.trim() || "U")
    .charAt(0)
    .toUpperCase();

  const avatarStyles = `${size} rounded-full overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-border/60 shadow-sm ring-2 ring-background ring-offset-0`;

  return (
    <div className={`relative flex-shrink-0 ${className}`}>
      <div className={avatarStyles}>
        {userProfile.picture && !imageError ? (
          <img
            src={userProfile.picture}
            alt={`${userProfile.name || "User"} profile`}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold text-base tracking-tight">
              {initial}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileAvatar;
