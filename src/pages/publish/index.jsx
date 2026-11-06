import styles from "./Publish.module.css";
import Sidebar from "../../components/Sidebar";
import { useRef, useState } from "react";
import { IconArrowUp } from "../../components/Icons/IconArrowUp";
import Button from "../../components/Button";
import { IconPublish } from "../../components/Icons/IconPublish";
import { IconTrash } from "../../components/Icons/IconTrash";
import { useNavigate } from "react-router";
import Typography from "../../components/Typography";
import FormSection from "../../components/FormSection";
import InputField from "../../components/InputField";

function PublishPage() {
  const [imgPreview, setImgPreview] = useState(null);
  const [imgName, setImgName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;
    setImgPreview(URL.createObjectURL(file));
    setImgName(file.name);
  };

  const handleRemoveImage = () => {
    setImgPreview(null);
    setImgName("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();

      const newTag = tagInput.toLowerCase().trim();

      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
        setTagInput("");
      }
    }
  };

  const handleRemoveTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let finalTags = [...tags];
    const pendingTag = tagInput.toLowerCase().trim();

    if (pendingTag && !finalTags.includes(pendingTag)) {
      finalTags.push(pendingTag);
      setTags(finalTags);
      setTagInput("");
    }

    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
      image: imgPreview,
      tags: finalTags,
      createdAt: new Date().toISOString(),
    };

    console.log(newProject);

    navigate("/");
  };

  return (
    <div className={styles.container}>
      <Sidebar />
      <div className={styles.wrapper}>
        <form onSubmit={handleSubmit}>
          <FormSection legend="Informações da publicação">
            <div className={styles.imageContainer}>
              {imgPreview ? (
                <img
                  src={imgPreview}
                  alt="Preview do projeto"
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
                <Button variant="remove" onClick={handleRemoveImage}>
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
              ></textarea>

              <InputField
                htmlFor="tags"
                type="text"
                placeholder={
                  tags.length === 0
                    ? "Digite e pressione Enter"
                    : "Adicionar outra..."
                }
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={30}
              >
                Tags
              </InputField>
            </div>
          </FormSection>
          {tags.length > 0 && (
            <div className={styles.tagsWrapper}>
              {tags.map((tag, index) => (
                <Typography key={index} className={styles.tagBadge}>
                  {tag}
                  <Button
                    type="button"
                    onClick={() => handleRemoveTag(index)}
                    variant="remove"
                  >
                    x
                  </Button>
                </Typography>
              ))}
            </div>
          )}

          <div className={styles.buttonGroup}>
            <Button variant="outlineRed" type="button">
              Descartar
              <IconTrash />
            </Button>
            <Button variant="outlineGreen" type="submit">
              Publicar
              <IconPublish />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PublishPage;
