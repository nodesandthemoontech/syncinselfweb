export interface BlogTag {
  _id: string;
  name: string;
}

export interface BlogPosterImage {
  posterName: string;
  posterLink: string;
  posterType: string;
  _id: string;
}

export interface Blog {
  id: string;
  title: string;
  posterImage: BlogPosterImage;
  description: string;
  tags: BlogTag[];
  blogContent: string;
  status: string;
  comments: unknown[];
  createdAt: string;
  updatedAt: string;
}

export interface GetAllBlogResponse {
  message: string;
  data: Blog[];
}

/** Single blog from readBlog API; tags are tag IDs (string[]). */
export interface ReadBlogData {
  id: string;
  title: string;
  posterImage: BlogPosterImage;
  description: string;
  tags: string[];
  blogContent: string;
  status: string;
  comments: unknown[];
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface ReadBlogResponse {
  message: string;
  data: ReadBlogData;
}
