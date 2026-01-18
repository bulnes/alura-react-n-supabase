import { useEffect, useState } from "react";
import Card from "../../componentes/Card";
import { deletePost, getAllPosts } from "../../supabase/requests";
import { PostsTable } from "../../tipagem/PostsTable";
import "./styles.css";

export default function PaginaInicial() {
  const [postagens, setPostagens] = useState<PostsTable[]>([]);

  async function deletePostElement(id: string) {
    const isAccepted = window.confirm(
      "Tem certeza que deseja deletar esta postagem?"
    );
    if (!isAccepted) return;

    const isDeleted = await deletePost(id);
    if (isDeleted) {
      setPostagens(postagens.filter((postagem) => postagem.id !== id));
    }
  }

  useEffect(() => {
    async function loadPosts() {
      const data = await getAllPosts();
      setPostagens(data);
    }
    loadPosts();
  }, []);

  return (
    <div>
      <ul className="lista-cards">
        {postagens.map((postagem) => (
          <li key={postagem.id}>
            <Card
              id={postagem.id}
              imagemUrl={postagem.image}
              titulo={postagem.title}
              resumo={postagem.description}
              onDelete={() => deletePostElement(postagem.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
