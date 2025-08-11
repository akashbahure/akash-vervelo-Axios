import { useState } from "react";
import { Button } from "@mantine/core";
import { usePosts, useAddPosts, useDeletePost } from "../hooks/useUsers";
import type { Post } from "../types";
import "../styles/UsersPage.css";



const PostPage2 = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const { data: posts = [], isLoading, isError, error } = usePosts();
  const addPostMutation = useAddPosts();
  const deletePostMutation = useDeletePost();

  const handleAddPost = () => {
    addPostMutation.mutate({ title: "Akash", body: "ak@gmail.com" });
  };

  const handleDeletePost = (id: number) => {
    deletePostMutation.mutate(id);
  };

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  if (isLoading) return <p style={{ textAlign: "center", color: "blue" }}>Loading...</p>;
  if (isError) return <p>{error?.message}</p>;

  return (
    <div className="users-container">
      <h2>Posts</h2>
      <Button onClick={handleAddPost} loading={addPostMutation.isPending}>
        Add Post
      </Button>

      <table className="users-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Body</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentPosts.map((u: Post) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.title}</td>
              <td>{u.body}</td>
              <td>
                <Button
                  onClick={() => handleDeletePost(u.id)}
                  loading={deletePostMutation.isPending}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={currentPage === index + 1 ? "active" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PostPage2;
