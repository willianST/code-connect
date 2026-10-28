import styles from "./Publish.module.css";
import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import { IconArrowUp } from "../../components/Icons/IconArrowUp";
import Button from "../../components/Button";
import { IconPublish } from "../../components/Icons/IconPublish";
import { IconTrash } from "../../components/Icons/IconTrash";
import { useNavigate } from "react-router";

function PublishPage() {
  const [imgPreview, setImgPreview] = useState(null);
  const [imgName, setImgName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
      image: imgPreview,
      tags: tags.split(",").map((tags) => tags.trim()),
      createdAt: new Date().toISOString(),
    };

    console.log(newProject);

    navigate("/");
  };

  const handleImageChange = (e) => {
    const file = e.target.file[0];
    if (file) {
      setImgPreview(URL.createObjectURL(file));
      setImgName(file.name);
    }
  };

  return (
    <div className={styles.container}>
      <Sidebar />
      <form onSubmit={handleSubmit}>
        <div className={styles.imageContainer}>
          {imgPreview ? (
            <img
              src={imgPreview}
              alt="Preview do projeto"
              className={styles.previewImage}
            />
          ) : (
            <div className={styles.placeholderBox}></div>
          )}
        </div>

        <label htmlFor="input-image" className={styles.uploadButton}>
          Carregar imagem
          <IconArrowUp />
        </label>
        <input
          id="input-image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {imgName && <span className={styles.imageName}>{imgName}</span>}

        <div className={styles.inputGroup}>
          <label>Nome do projeto</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="React zero to hero"
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Descrição</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Escreva uma descrição..."
          ></textarea>
        </div>

        <div className={styles.inputGroup}>
          <label>Tags</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="React"
          />
        </div>

        <div className={styles.buttonGroup}>
          <Button type="button">
            Descartar
            <IconTrash />
          </Button>
          <Button type="submit">
            Publicar
            <IconPublish />
          </Button>
        </div>
      </form>
    </div>
  );
}

export default PublishPage;
