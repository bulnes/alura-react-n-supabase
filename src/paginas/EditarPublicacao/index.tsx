import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormularioProjeto from "../../componentes/FormularioProjeto";
import { getPost, updatePost, uploadImage } from "../../supabase/requests";
import { PostsForm } from "../../tipagem/PostsForm";
import { PostsTable } from "../../tipagem/PostsTable";

export default function EditarPublicacao() {
  const [projeto, setProjeto] = useState<PostsTable>();
  const { id } = useParams();
  const navigate = useNavigate();

  async function atualizarProjeto(post: PostsForm) {
    let imageUrl = projeto?.image || "";

    // Upload image
    if (post.image instanceof File) {
      const uploadedUrl = await uploadImage(post.image);
      imageUrl = uploadedUrl || imageUrl;
    }

    // Update post
    const postData = {
      ...post,
      image: imageUrl,
    };

    await updatePost(id!, postData);

    navigate("/");
  }

  useEffect(() => {
    if (!id) return;

    async function getFormData() {
      const data = await getPost(id!);
      setProjeto(data);
    }

    getFormData();
  }, [id]);

  return (
    <div>
      {projeto ? (
        <FormularioProjeto
          onSubmit={atualizarProjeto}
          projetoInicial={projeto}
        />
      ) : (
        <p>Carregando...</p>
      )}
    </div>
  );
}
