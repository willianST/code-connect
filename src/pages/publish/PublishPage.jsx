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
import { useNavigate } from "react-router";
import { usePosts } from "../../hooks/usePosts";

export const PublishPage = () => {
  const { createPost } = usePosts();
  const [imgFile, setImgFile] = useState(null);
  const [imgName, setImgName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const imgPreview = useMemo(() => {
    return imgFile ? URL.createObjectURL(imgFile) : null;
  }, [imgFile]);

  useEffect(() => {
    return () => {
      if (imgFile) URL.revokeObjectURL(imgFile);
    };
  }, [imgFile]);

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
    } catch (error) {
      console.error("Erro ao processar imagem:", error);
    }
  };

  const handleRemoveImage = () => {
    setImgFile(null);
    setImgName("");
  };

  const handleDiscard = () => {
    setTitle("");
    setDescription("");
    handleRemoveImage();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imgFile) {
      alert("Por favor, selecione uma imagem de capa.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", description);
    formData.append("markdown", description);
    formData.append("image", imgFile);

    const success = await createPost(formData);

    if (success) {
      navigate("/");
    }
  };

  return (
    <PageContainer wrapperClassName={styles.wrapperPublish}>
      <form onSubmit={handleSubmit}>
        <FormSection legend="Informações da publicação">
          <div className={styles.imageContainer}>
            {imgFile ? (
              <img
                src={imgPreview}
                alt="Preview da imagem"
                className={styles.previewImage}
              />
            ) : (
              <div
                className={styles.placeholderBox}
                onClick={handleButtonClick}
              >
                <IconArrowUp />
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />

          {imgName && (
            <Typography className={styles.imageName}>
              {imgName}
              <Button
                variant="remove"
                type="button"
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            >
              Nome do projeto
            </InputField>

            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escreva uma descrição..."
            />
          </div>
        </FormSection>

        <div className={styles.buttonGroup}>
          <Button variant="outlineRed" type="button" onClick={handleDiscard}>
            Descartar
            <IconTrash />
          </Button>
          <Button variant="outlineGreen" type="submit">
            Publicar
            <IconPublish />
          </Button>
        </div>
      </form>
    </PageContainer>
  );
};
