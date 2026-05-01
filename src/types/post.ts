import { User } from "./user";
import { Comment } from "./comment";

export type Post = {
  id: string;
  content: string;
  author: User;
  createdAt: string;
  likes: number;
  retweets: number;
  comments: Comment[];
  liked?: boolean;
  retweeted?: boolean;
};
