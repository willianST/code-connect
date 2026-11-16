import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:3000";

function getToken() {
  localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token");
}

export const usePosts = (userId = null) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(`${BASE_URL}/blog-posts`, {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        });

        const data = await response.json();
        if (userId) {
          const userPosts = data.filter((post) => post.author?.id === userId);
          setPosts(userPosts);
        } else {
          setPosts(data);
        }
      } catch (error) {
        console.error("Erro ao buscar posts:", error);
      }
    }
    fetchPosts();
  }, [userId]);

  async function createPost(postData) {
    try {
      const response = await fetch(`${BASE_URL}/blog-posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) throw new Error("Erro ao criar post");

      const newPost = await response.json();
      setPosts((prevPosts) => [newPost, ...prevPosts]);
      return true;
    } catch (error) {
      console.error("Erro ao criar:", error);
      return false;
    }
  }

  async function updatePost(postId, updateData) {
    try {
      const response = await fetch(`${BASE_URL}/blog-posts/${postId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) throw new Error("Erro ao atualizar post");

      const updatedPost = await response.json();

      setPosts((prevPosts) =>
        prevPosts.map((post) => (post.id === postId ? updatedPost : post)),
      );
      return true;
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      return false;
    }
  }

  async function deletePost(postId) {
    try {
      const response = await fetch(`${BASE_URL}/blog-posts/${postId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) throw new Error("Erro ao apagar post");

      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
      return true;
    } catch (error) {
      console.error("Erro ao apagar:", error);
      return false;
    }
  }

  return { posts, createPost, deletePost, updatePost };
};
