import { useEffect, useState } from "react";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface Issue {
  id: number;
  title: string;
  status: string;
  description?: string;
}

const Complaints = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [newTitle, setNewTitle] = useState<string>("");
  const [newDescription, setNewDescription] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const fetchIssues = async () => {
    const token = localStorage.getItem("token");
  
    const res = await fetch(`${BASE_URL}/api/issues`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    const data = await res.json();
    setIssues(data);
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  if (loading) return <p>Loading issues...</p>;

  const addIssue = () => {
    if (!newTitle) return alert("Title is required");

    fetch(`${BASE_URL}/api/issues`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, description: newDescription }),
    })
      .then(() => {
        setNewTitle("");
        setNewDescription("");
        fetchIssues();
      })
      .catch((err) => console.error(err));
  };

  const deleteIssue = (id: number) => {
    fetch(`${BASE_URL}/api/issues/${id}`, {
      method: "DELETE",
    })
      .then(() => fetchIssues())
      .catch((err) => console.error(err));
  };

  const closeIssue = (issue: Issue) => {
    fetch(`${BASE_URL}/api/issues/${issue.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...issue, status: "Closed" }),
    })
      .then(() => fetchIssues())
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>City Issues (CRUD)</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={newTitle}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setNewTitle(e.target.value)
          }
        />
        <input
          placeholder="Description"
          value={newDescription}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setNewDescription(e.target.value)
          }
        />
        <button onClick={addIssue}>Add Issue</button>
      </div>

      <ul>
        {issues.map((issue) => (
          <li key={issue.id}>
            <strong>{issue.title}</strong> - {issue.status}
            <br />
            {issue.description || "N/A"}
            <br />
            <button onClick={() => closeIssue(issue)}>Close</button>
            <button onClick={() => deleteIssue(issue.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Complaints;