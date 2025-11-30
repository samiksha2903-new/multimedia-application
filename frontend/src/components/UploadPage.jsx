

export default function UploadPage({ onFileSelect }) {
  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) onFileSelect(uploadedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) onFileSelect(droppedFile);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="w-[600px] h-[400px] border-2 border-dashed border-gray-600 flex flex-col items-center justify-center rounded-lg bg-gray-800"
    >
      <div className="text-5xl">⬆️</div>
      <p className="mt-4">Drag and drop video file to upload</p>
      <p className="text-gray-400 text-sm">
        Your video will be private until you publish it.
      </p>
      <label className="mt-6">
        <input
          type="file"
          accept="video/*"
          className="hidden"
          onChange={handleFileChange}
        />
        <span className="px-4 py-2 bg-gray-700 rounded-md cursor-pointer hover:bg-gray-600">
          Select file
        </span>
      </label>
    </div>
  );
}
