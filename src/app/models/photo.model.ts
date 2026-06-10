export interface Photo {
  id: string;
  urls: {
    small: string;
    regular: string;
    full: string;
    thumb: string;
  };
  user: {
    name: string;
    username: string;
  };
  alt_description: string | null;
  description: string | null;
  width: number;
  height: number;
  likes: number;
  created_at: string;
}
