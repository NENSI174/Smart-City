// Types for feedback form
export interface FeedbackData {
  issueId: string;   // Must always be string
  rating: number;
  comment: string;
}

// Type for stored feedback
export interface FeedbackEntry {
  id: number;
  issueId: string;
  rating: number;
  satisfied: string;
  comment: string;
  date: string;
}

// Submit feedback function
export const submitFeedback = (data: FeedbackData) => {
  const storageKey = "feedbacks";

  // Get existing feedback safely
  let stored: FeedbackEntry[] = [];

  try {
    stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch (error) {
    console.error("LocalStorage error:", error);
    stored = [];
  }

  // Create new feedback object
  const newFeedback: FeedbackEntry = {
    id: stored.length ? stored[stored.length - 1].id + 1 : 1,
    issueId: String(data.issueId), // important fix
    rating: data.rating,
    satisfied: data.rating >= 4 ? "Yes" : "No",
    comment: data.comment,
    date: new Date().toLocaleString(),
  };

  // Save in localStorage
  stored.push(newFeedback);
  localStorage.setItem(storageKey, JSON.stringify(stored));

  // Return success
  return { success: true, issueId: data.issueId };
};


// Get feedback list
export const getFeedbacks = (): FeedbackEntry[] => {
  try {
    return JSON.parse(localStorage.getItem("feedbacks") || "[]");
  } catch {
    return [];
  }
};


// Get feedback by issue ID
export const getFeedbackByIssue = (issueId: string): FeedbackEntry[] => {
  const feedbacks = getFeedbacks();

  return feedbacks.filter(
    (f) => String(f.issueId) === String(issueId)
  );
};
