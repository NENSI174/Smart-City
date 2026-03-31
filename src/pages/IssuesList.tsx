import { useEffect, useState } from "react";
import API from "../api/axios";

export default function IssuesList() {

  
    const [issues, setIssues] = useState<Issue[]>([]);


  interface Issue {
    id: number;
    title: string;
    description: string;
    status: string;
    votes: number;
  }

  useEffect(() => {
    API.get("/issues")
      .then((res) => {
        setIssues(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div>

      <h2>All Issues</h2>

      {issues.map((issue) => (
        <div key={issue.id}>

          <h3>{issue.title}</h3>
          <p>{issue.description}</p>
          <p>Status: {issue.status}</p>
          <p>Votes: {issue.votes}</p>

        </div>
      ))}

    </div>
  );
}