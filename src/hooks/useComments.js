import { useEffect, useState } from "react";
import { useAuth } from "./useAuth";
import { API_BASE_URL } from "../config/api";

function getToken() {
  return (
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token")
  );
}

export const useComments = (commentId, enabled = true) => {
  const { logout } = useAuth();

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!commentId || !enabled) {
      return;
    }

    let active = true;
    async function getComment() {
      setLoading(true);
      try {
        const token = getToken();
        const response = await fetch(
          `${API_BASE_URL}/comments/post/${commentId}`,
          {
            headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
          },
        );

        if (response.status === 401) {
          logout("Sua sessão expirou. Faça login novamente.");
          return false;
        }

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (active) {
          const list = Array.isArray(data) ? data : (data?.comments ?? []);
          setComments(list.filter(Boolean));
        }
      } catch (error) {
        console.error("Erro ao buscar comentários:", error);
        if (active) {
          setComments([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    getComment();

    return () => {
      active = false;
    };
  }, [commentId, enabled, logout]);

  async function createComment(commentData) {
    const trimmed = commentData?.trim();
    if (!commentId || !trimmed || isSubmitting) return false;

    setIsSubmitting(true);
    try {
      const token = getToken();
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch(
        `${API_BASE_URL}/comments/post/${commentId}`,
        {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ text: trimmed }),
        },
      );

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return false;
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const newComment = await response.json();
      setComments((prev) => [newComment, ...prev]);
      return true;
    } catch (error) {
      console.error("Erro ao criar novo comentário", error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function updateComment(commentId, updateData) {
    try {
      const token = getToken();
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };
      const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
        method: "PATCH",
        headers: headers,
        body: JSON.stringify(updateData),
      });

      if (response.status === 401) {
        logout("Sua sessão expirou. Faça login novamente.");
        return;
      }

      if (!response.ok) throw new Error("Erro ao atualizar comentário.");

      const updatedComment = await response.json();
      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === commentId ? updatedComment : comment,
        ),
      );
      return true;
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      return false;
    }
  }

  async function deleteComment(commentId) {
    try {
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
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

      if (!response.ok) throw new Error("Erro ao apagar comentário.");

      setComments((prevComments) =>
        prevComments.filter((comment) => comment.id !== commentId),
      );
      return true;
    } catch (error) {
      console.error("Erro ao deletar:", error);
      return false;
    }
  }

  return {
    comments,
    loading,
    isSubmitting,
    createComment,
    updateComment,
    deleteComment,
  };
};
