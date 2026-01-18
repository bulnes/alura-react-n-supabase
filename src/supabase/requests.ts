import { PostsTable } from "../tipagem/PostsTable";
import { supabase } from "./supabase-client";

const TABLE_NAME = "Posts";
const BUCKET_NAME = "images";

export async function getAllPosts() {
  const { data, error } = await supabase.from(TABLE_NAME).select("*");

  if (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
  return data;
};

export async function getPost(id: string) {
  // 'single' ensures we get a single object instead of an array
  const { data, error } = await supabase.from(TABLE_NAME).select("*").eq("id", id).single();

  if (error) {
    console.error("Error fetching post:", error);
    return null;
  }
  return data;
}

export async function uploadImage(file: File) {
  const fileName = `${Date.now()}_${file.name}`;

  // Uploads an image to Supabase Storage
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file);

  if (error || !data) {
    console.error("Error uploading image:", error);
    return null;
  }

  // Get the public URL of the uploaded image
  const { data: { publicUrl } } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(data.path);

  return publicUrl;
}

export async function createNewPost(postData: Omit<PostsTable, "id" | "created_at">) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert([postData]);

  if (error) {
    console.error("Error creating new post:", error);
    return null;
  }

  return data;
}

export async function updatePost(id: string, updatedData: Omit<PostsTable, "id" | "created_at">) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(updatedData)
    .eq("id", id);

  if (error) {
    console.error("Error updating post:", error);
    return null;
  }

  return data;
}

export async function deletePost(id: string) {
  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting post:", error);
    return false;
  }

  return true;
}
