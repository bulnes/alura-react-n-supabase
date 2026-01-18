export interface PostsForm {
  title: string;
  description: string;
  image: File | null;
  tags: string[];
}
