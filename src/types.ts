// Post interface
export interface Post {
    id: number;
    title: string;
    body: string;
  }
  
  // Input type when creating a new post
  export interface CreatePostInput {
    title: string;
    body: string;
  }
  