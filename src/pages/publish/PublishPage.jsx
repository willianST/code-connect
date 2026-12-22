import styles from "./Publish.module.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconPublish } from "../../components/Icons/IconPublish";
import { IconTrash } from "../../components/Icons/IconTrash";
import { IconArrowUp } from "../../components/Icons/IconArrowUp";
import { Button } from "../../components/Button";
import { Typography } from "../../components/Typography";
import { FormSection } from "../../components/FormSection";
import { InputField } from "../../components/InputField";
import { PageContainer } from "../../components/PageContainer";
import { compressImage } from "../../utils/compressImage";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { usePosts } from "../../hooks/usePosts";
import { IconArrowBack } from "../../components/Icons/IconArrowBack";
import { focusFirstError } from "../../utils/focusFirstError";
import { FieldError } from "../../components/FieldError";
import { API_BASE_URL } from "../../config/api";
import { LoadingState } from "../../components/LoadingState";

export function PublishPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const isEditing = Boolean(id);

  const statePost =
    isEditing && String(state?.post?.id) === id ? state.post : null;

  const [fetchedPost, setFetchedPost] = useState(null);
  const [fetchedForId, setFetchedForId] = useState(null);
  const [error, setError] = useState("");

  const needsFetch = isEditing && !statePost && fetchedForId !== id;

  useEffect(() => {
    if (!needsFetch) return;

    let active = true;

    async function fetchPostById() {
      try {
        const response = await fetch(`${API_BASE_URL}/blog-posts/${id}`);
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Publicação não encontrada."
              : "Não foi possível carregar a publicação.",
          );
        }

        const data = await response.json();

        if (active) {
          setFetchedPost(data);
          setFetchedForId(id);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Erro ao carregar a publicação.");
          setFetchedForId(id);
        }
      }
    }
    fetchPostById();

    return () => {
      active = false;
    };
  }, [id, needsFetch]);

  const activePost = !isEditing
    ? null
    : (statePost ?? (fetchedForId === id ? fetchedPost : null));

  if (needsFetch) {
    return <LoadingState>Carregando publicação...</LoadingState>;
  }

  if (isEditing && error) {
    return (
      <div>
        <Typography variant="h2" className={styles.errorMessage}>
          {error}
        </Typography>
        <Link to="/profile">Voltar para o perfil</Link>
      </div>
    );
  }

  return (
    <PublishStructure
      key={isEditing ? `edit-${id}-${activePost?.id ?? "ready"}` : "new-post"}
      postToEdit={activePost}
    />
  );
}

export const PublishStructure = ({ postToEdit }) => {
  const { createPost, updatePost } = usePosts();
  const [imgFile, setImgFile] = useState(null);
  const [imgName, setImgName] = useState("");
  const [title, setTitle] = useState(postToEdit?.title ?? "");
  const [description, setDescription] = useState(postToEdit?.body ?? "");
  const [markdown, setMarkdown] = useState(postToEdit?.markdown ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const markdownRef = useRef(null);
  const imgBoxRef = useRef(null);
  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  const { id } = useParams();

  const isEditing = Boolean(id);

  const existingImage = postToEdit?.cover || postToEdit?.image || "";

  const imgPreview = useMemo(() => {
    if (!imgFile) return null;
    return URL.createObjectURL(imgFile);
  }, [imgFile]);

  useEffect(() => {
    return () => {
      if (imgPreview) URL.revokeObjectURL(imgPreview);
    };
  }, [imgPreview]);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setImgName(file.name);
      const img = await compressImage(file);
      setImgFile(img);
      setErrors((prev) => (prev.image ? { ...prev, image: "" } : prev));
    } catch (error) {
      console.error("Erro ao processar imagem:", error);
    }
  };

  const handleRemoveImage = () => {
    setImgFile(null);
    setImgName("");
  };

  const handleDiscard = () => {
    if (isEditing) {
      navigate("/profile");
      return;
    }

    setTitle("");
    setDescription("");
    setMarkdown("");
    handleRemoveImage();
    setErrors({});
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const nextErrors = {};

    if (!isEditing && !imgFile) {
      nextErrors.image = "Selecione uma imagem de capa.";
    }

    if (!title.trim()) {
      nextErrors.title = "Informe o nome do projeto.";
    }

    if (!description.trim()) {
      nextErrors.description = "Escreva uma descrição.";
    }

    if (!markdown.trim()) {
      nextErrors.markdown = "Adicione o código ou conteúdo em markdown.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const refsMap = {
        image: imgBoxRef,
        title: titleRef,
        description: descriptionRef,
        markdown: markdownRef,
      };

      focusFirstError({ nextErrors, refsMap });
      return;
    }

    setErrors({});

    setIsSubmitting(true);
    try {
      if (isEditing) {
        const updated = await updatePost(id, {
          title: title.trim(),
          body: description.trim(),
          markdown: markdown.trim(),
        });
        if (updated) {
          navigate("/profile");
        }
        return;
      }

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("body", description.trim());
      formData.append("markdown", markdown.trim());
      formData.append("image", imgFile);

      const success = await createPost(formData);

      if (success) {
        navigate("/profile");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageContainer wrapperClassName={styles.wrapperPublish}>
      <form onSubmit={handleSubmit}>
        <FormSection legend="Informações da publicação">
          <div
            ref={imgBoxRef}
            className={`${styles.imageContainer} ${errors.image ? styles.inputError : ""}`}
            tabIndex={-1}
          >
            {isEditing ? (
              existingImage && (
                <img
                  src={existingImage}
                  alt={title || "Imagem do post"}
                  className={styles.previewImage}
                />
              )
            ) : imgFile ? (
              <img
                src={imgPreview}
                alt="Preview da imagem"
                className={styles.previewImage}
              />
            ) : (
              <button
                type="button"
                className={styles.placeholderBox}
                onClick={handleButtonClick}
                aria-label="Selecionar imagem de capa"
              >
                <IconArrowUp aria-hidden="true" />
              </button>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          <FieldError message={errors.image} />

          {imgName && (
            <Typography className={styles.imageName}>
              {imgName}
              <Button
                variant="remove"
                type="button"
                aria-label="Remover imagem"
                onClick={handleRemoveImage}
              >
                x
              </Button>
            </Typography>
          )}

          <div className={styles.inputGroupBox}>
            <InputField
              htmlFor="name"
              type="text"
              placeholder="React zero to hero"
              className={errors.title ? styles.inputError : ""}
              ref={titleRef}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors((prev) =>
                  prev.title ? { ...prev, title: "" } : prev,
                );
              }}
            >
              Nome do projeto
            </InputField>
            <FieldError message={errors.title} />

            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              value={description}
              ref={descriptionRef}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) =>
                  prev.description ? { ...prev, description: "" } : prev,
                );
              }}
              placeholder="Escreva uma descrição..."
              className={errors.description ? styles.inputError : ""}
              maxLength={250}
            />
            <FieldError message={errors.description} />

            <label htmlFor="markdown">Código</label>
            <textarea
              id="markdown"
              value={markdown}
              ref={markdownRef}
              onChange={(e) => {
                setMarkdown(e.target.value);
                setErrors((prev) =>
                  prev.markdown ? { ...prev, markdown: "" } : prev,
                );
              }}
              placeholder="Digite seu código"
              className={errors.markdown ? styles.inputError : ""}
              maxLength={5000}
            />
            <FieldError message={errors.markdown} />
          </div>
        </FormSection>

        <div className={styles.buttonGroup}>
          <Button
            variant="outlineRed"
            type="button"
            onClick={handleDiscard}
            disabled={isSubmitting}
          >
            {isEditing ? "Voltar" : "Descartar"}
            {isEditing ? (
              <IconArrowBack aria-hidden="true" />
            ) : (
              <IconTrash aria-hidden="true" />
            )}
          </Button>
          <Button
            variant="outlineGreen"
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting
              ? isEditing
                ? "Salvando..."
                : "Publicando..."
              : isEditing
                ? "Atualizar"
                : "Publicar"}
            <IconPublish aria-hidden="true" />
          </Button>
        </div>
      </form>
    </PageContainer>
  );
};
