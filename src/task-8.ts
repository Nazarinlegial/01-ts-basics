import axios from "axios";

interface Post {
  id: number;
  title: string;
  body: string;
}

async function fetchPosts(): Promise<Post[]> {
  const response = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts",
  );
  return response.data;
}

fetchPosts()
  .then((posts) => {
    if (posts.length > 0) console.log(posts[0].title);
  })
  .catch((error: unknown) => console.error("Could not load posts", error));
