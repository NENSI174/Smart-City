// src/components/types/issue.ts

export interface Issue {
  id: number;
  title: string;
  description: string;
  category: string;
  severity:string;
  status: string;
  priority: string;
  location: string;
  user_id: number;
  image_url?: string;
  created_at: string;  
}