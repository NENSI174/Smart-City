import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AddIssue: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [priority, setPriority] = useState("Medium"); 
  const [image, setImage] = useState<File | null>(null);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const formData = new FormData();

formData.append("title", title);
formData.append("description", description);
formData.append("location", location);
formData.append("priority", priority);

if (image) {
  formData.append("image", image);
}

    try {
      const res = await fetch(`${BASE_URL}/api/issues`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        alert("Issue Added Successfully!");
        navigate("/");
      } else {
        console.log(await res.json());
      }
    } catch (error) {
      console.error("Error adding issue:", error);
    }
  };

  return (
    <div>
      <h2>Add New Issue</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddIssue;