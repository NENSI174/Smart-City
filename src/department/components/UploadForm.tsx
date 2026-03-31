import React, { useState } from "react";

const YourComponent = () => {

  // DEFINE STATE HERE (top of component)
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2_000_000) {
      alert("File too large (max 2MB)");
      return;
    }

    setImageFile(file); // works
  };

  return (
    <input type="file" onChange={handleImageUpload} />
  );
};

export default YourComponent;