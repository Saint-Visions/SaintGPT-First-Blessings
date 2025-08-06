import React, { useState, useRef, DragEvent } from "react";
import { useFeatureGate } from "../../contexts/PlanContext";

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  acceptedTypes?: string[];
  maxFileSize?: number; // in MB
  maxFiles?: number;
  className?: string;
}

export default function FileUpload({
  onFileUpload,
  acceptedTypes = [
    ".txt",
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
    ".csv",
    ".json",
    ".md",
    ".rtf",
    ".odt",
    ".ods",
    ".odp",
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".svg",
    ".mp3",
    ".wav",
    ".mp4",
    ".webm",
    ".avi",
    ".mov",
  ],
  maxFileSize = 10, // 10MB default
  maxFiles = 5,
  className = "",
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: number;
  }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { canUse, remainingUsage, upgrade, isLimited } =
    useFeatureGate("files");

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxFileSize * 1024 * 1024) {
      return `File "${file.name}" is too large. Maximum size is ${maxFileSize}MB.`;
    }

    // Check file type
    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
    if (!acceptedTypes.includes(fileExtension)) {
      return `File type "${fileExtension}" is not supported.`;
    }

    return null;
  };

  const handleFiles = async (files: FileList) => {
    if (!canUse && isLimited) {
      alert("File upload requires unlimited plan. Upgrade to upload files.");
      if (confirm("Would you like to upgrade to unlimited file uploads?")) {
        upgrade();
      }
      return;
    }

    const fileArray = Array.from(files).slice(0, maxFiles);
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate each file
    fileArray.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(error);
      } else {
        validFiles.push(file);
      }
    });

    // Show errors if any
    if (errors.length > 0) {
      alert("Upload errors:\n" + errors.join("\n"));
    }

    // Upload valid files
    if (validFiles.length > 0) {
      setIsUploading(true);

      try {
        // Simulate file processing with progress
        for (const file of validFiles) {
          setUploadProgress((prev) => ({ ...prev, [file.name]: 0 }));

          // Simulate upload progress
          for (let progress = 0; progress <= 100; progress += 10) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            setUploadProgress((prev) => ({ ...prev, [file.name]: progress }));
          }
        }

        onFileUpload(validFiles);
        setUploadProgress({});
      } catch (error) {
        console.error("File upload error:", error);
        alert("Failed to upload files. Please try again.");
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFiles(files);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openFileDialog = () => {
    if (!canUse && isLimited) {
      alert("File upload requires unlimited plan. Upgrade to upload files.");
      return;
    }
    fileInputRef.current?.click();
  };

  return (
    <div className={`relative ${className}`}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(",")}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200
          ${
            isDragging
              ? "border-[#FFF09C] bg-[#FFF09C]/10"
              : canUse
                ? "border-[#464647] hover:border-[#FFF09C] hover:bg-white/5"
                : "border-gray-600 bg-gray-800/50 cursor-not-allowed"
          }
        `}
      >
        {/* Upload Icon */}
        <div className="mb-4">
          <svg
            className={`w-12 h-12 mx-auto ${canUse ? "text-[#8C8C8C]" : "text-gray-600"}`}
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
        </div>

        {/* Upload text */}
        <div className="space-y-2">
          <h3
            className={`text-lg font-medium ${canUse ? "text-white" : "text-gray-500"}`}
          >
            {isDragging ? "Drop files here" : "Upload Files"}
          </h3>
          <p
            className={`text-sm ${canUse ? "text-[#8C8C8C]" : "text-gray-600"}`}
          >
            {canUse ? (
              <>
                Drag and drop files here, or click to browse
                <br />
                <span className="text-xs">
                  Supports: {acceptedTypes.slice(0, 5).join(", ")} and more
                  <br />
                  Max {maxFiles} files, {maxFileSize}MB each
                </span>
              </>
            ) : (
              <>
                File upload requires unlimited plan
                <br />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    upgrade();
                  }}
                  className="text-[#FFF09C] underline hover:text-[#E6D84A] transition-colors"
                >
                  Upgrade to upload files
                </button>
              </>
            )}
          </p>
        </div>

        {/* Upload progress */}
        {isUploading && Object.keys(uploadProgress).length > 0 && (
          <div className="mt-4 space-y-2">
            {Object.entries(uploadProgress).map(([fileName, progress]) => (
              <div key={fileName} className="text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-white truncate max-w-xs">
                    {fileName}
                  </span>
                  <span className="text-[#8C8C8C]">{progress}%</span>
                </div>
                <div className="w-full bg-[#3A3A3B] rounded-full h-2">
                  <div
                    className="bg-[#128455] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Feature limitation notice */}
        {!canUse && isLimited && (
          <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center">
            <div className="text-center p-4">
              <svg
                className="w-8 h-8 mx-auto mb-2 text-[#FFF09C]"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-[#FFF09C] text-sm font-medium">
                Upgrade Required
              </p>
              <p className="text-[#8C8C8C] text-xs">
                File uploads are available with unlimited plan
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
