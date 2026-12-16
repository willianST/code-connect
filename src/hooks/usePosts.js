import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./useAuth";
import { API_BASE_URL } from "../config/api";

function getToken() {
  return (
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token")
  );
}

export const usePosts = (userId = null) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();

  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      try {
        const token = getToken();
        const response = await fetch(`${API_BASE_URL}/blog-posts`, {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        });

        if (response.status === 401) {
          logout("Sua sessão expirou. Faça login novamente.");
          return false;
        }
        const data = await response.json();
        if (!active) return;

        if (userId) {
          const userPosts = data.filter((post) => post.author?.id === userId);
          setPosts(userPosts);
        } else {
          setPosts(data);
        }
      } catch (error) {
        console.error("Erro ao buscar posts:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    fetchPosts();

    return () => {
      active = false;
    };
  }, [userId, logout]);

  async function createPost(postData) {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/blog-posts`, {
        method: "POST",
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
        body: postData,
      });

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return false;
      }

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
      const token = getToken();
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch(`${API_BASE_URL}/blog-posts/${postId}`, {
        method: "PATCH",
        headers: headers,
        body: JSON.stringify(updateData),
      });

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return false;
      }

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
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/blog-posts/${postId}`, {
        method: "DELETE",
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      });

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return false;
      }

      if (!response.ok) throw new Error("Erro ao apagar post");

      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
      return true;
    } catch (error) {
      console.error("Erro ao apagar:", error);
      return false;
    }
  }

  async function addLikes(postId) {
    try {
      const token = getToken();
      const response = await fetch(
        `${API_BASE_URL}/blog-posts/${postId}/like`,
        {
          method: "POST",
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        },
      );

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return false;
      }

      if (!response.ok) {
        throw new Error(`Erro ao dar like (status ${response.status})`);
      }

      const updatedPost = await response.json();
      return updatedPost;
    } catch (error) {
      console.error("Erro ao dar like:", error);
      return null;
    }
  }

  const getPost = useCallback(async function getPost(slug) {
    try {
      const response = await fetch(`${API_BASE_URL}/blog-posts/slug/${slug}`);

      if (!response.ok) throw new Error("Erro ao entrar no post");
      return await response.json();
    } catch (error) {
      console.error("Erro ao entrar:", error);
      return null;
    }
  }, []);

  return {
    posts,
    loading,
    createPost,
    deletePost,
    updatePost,
    addLikes,
    getPost,
  };
};
