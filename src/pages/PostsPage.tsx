import { useEffect, useState } from "react";
import { getPosts, createPost, deletePost } from "../Api/PostsApi";
import "../styles/UsersPage.css";
import { Button } from "@mantine/core";
import type { Post } from "../types"

const PostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = (await getPosts()) as Post[];
      setPosts(data);
    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleAddPost = async () => {
    try {
      const newUser = (await createPost({
        title: "Akash",
        body: "ak@gmail.com",
      })) as Post;
      setPosts((prev) => [...prev, newUser]);
    } catch {
      alert("Failed to create user");
    }
  };

  const handleDeletePost = async (id: number) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((u) => u.id !== id));
    } catch {
      alert("Failed to delete user");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = posts.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(posts.length / usersPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  if (loading) return <p style={{textAlign:"center",color:"blue"}} >Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="users-container">
      <h2>Posts</h2>
      <Button className="add-btn" onClick={handleAddPost}>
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
          {currentUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.title}</td>
              <td>{u.body}</td>
              <td>
                <Button
                  className="delete-btn"
                  onClick={() => handleDeletePost(u.id)}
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
            onClick={() => paginate(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PostsPage;
