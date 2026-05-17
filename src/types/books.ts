export type BookStatus = "read" | "reading" | "planned";

export type Book = {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  rating: 0 | 1 | 2 | 3 | 4 | 5;
  status: BookStatus;
  dateStarted?: string;
  dateFinished?: string;
  notes?: string;
  tags: string[];
};

