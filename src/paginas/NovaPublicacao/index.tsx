import { useNavigate } from "react-router-dom";
import FormularioProjeto from "../../componentes/FormularioProjeto";
import { createNewPost, uploadImage } from "../../supabase/requests";
import { PostsForm } from "../../tipagem/PostsForm";

export default function NovaPublicacao() {
  const navigate = useNavigate();

  async function createPost(post: PostsForm) {
    let imageUrl = "";

    // Upload image
    if (post.image instanceof File) {
      const uploadedUrl = await uploadImage(post.image);
      imageUrl = uploadedUrl || imageUrl;
    }

    // Create post
    const postData = {
      ...post,
      image: imageUrl,
    };

    await createNewPost(postData);

    navigate("/");
  }

  return (
    <div>
      <FormularioProjeto onSubmit={createPost} />
    </div>
  );
}
