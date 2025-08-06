import React, { useState, useRef } from "react";

interface ProfilePictureUploadProps {
  currentImageUrl?: string;
  onImageChange: (imageUrl: string) => void;
  className?: string;
}

export default function ProfilePictureUpload({
  currentImageUrl,
  onImageChange,
  className = "",
}: ProfilePictureUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Predefined avatar options
  const avatarOptions = [
    "https://cdn.builder.io/api/v1/image/assets%2F2c553a9d8cf24e6eae81a4a63962c5a4%2F1e8a746fd2a8c3db6032c32b68a1e8fcef585196",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
  ];

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB");
      return;
    }

    setIsUploading(true);

    try {
      // Convert to base64 for now (in production, you'd upload to a service like Supabase Storage)
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onImageChange(imageUrl);
        setShowOptions(false);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image. Please try again.");
      setIsUploading(false);
    }
  };

  const selectAvatar = (avatarUrl: string) => {
    onImageChange(avatarUrl);
    setShowOptions(false);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Current Profile Picture */}
      <div className="relative">
        <div
          className="w-9 h-9 rounded-lg bg-cover bg-center bg-no-repeat border-2 border-[rgba(255,240,156,0.66)] cursor-pointer hover:border-[#FFF09C] transition-colors"
          style={{
            backgroundImage: `url('${currentImageUrl || avatarOptions[0]}')`,
          }}
          onClick={() => setShowOptions(!showOptions)}
        />

        {/* Edit Icon Overlay */}
        <div
          className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#FFF09C] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#E6D84A] transition-colors"
          onClick={() => setShowOptions(!showOptions)}
        >
          <svg
            width="8"
            height="8"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13"
              stroke="#000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z"
              stroke="#000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Options Dropdown */}
      {showOptions && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-[#1E1E1E] border border-[#3A3A3B] rounded-lg shadow-lg z-50 p-4">
          <h3 className="text-white text-sm font-medium mb-3">
            Choose Profile Picture
          </h3>

          {/* Upload Custom Image */}
          <div className="mb-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full flex items-center gap-2 p-2 border border-[#464647] rounded hover:bg-white/5 transition-colors text-white text-sm"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 8L12 3L7 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 3V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {isUploading ? "Uploading..." : "Upload Custom Image"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Predefined Avatars */}
          <div className="space-y-2">
            <h4 className="text-[#8C8C8C] text-xs font-medium">
              Choose from options:
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {avatarOptions.map((avatarUrl, index) => (
                <button
                  key={index}
                  onClick={() => selectAvatar(avatarUrl)}
                  className={`w-12 h-12 rounded-lg bg-cover bg-center bg-no-repeat border-2 hover:border-[#FFF09C] transition-colors ${
                    currentImageUrl === avatarUrl
                      ? "border-[#FFF09C]"
                      : "border-[#464647]"
                  }`}
                  style={{
                    backgroundImage: `url('${avatarUrl}')`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setShowOptions(false)}
            className="w-full mt-3 p-2 text-[#8C8C8C] hover:text-white text-sm transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
