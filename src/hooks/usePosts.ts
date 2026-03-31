import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

async function fetchPosts(): Promise<Post[]> {
  const { data } = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return data;
}

export function usePosts() {
  return useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
}
