import { api } from "@/lib/api";
import type { GetAllBlogResponse, ReadBlogResponse } from "@/lib/types/blog";

const BLOG_BASE = "/api/v1/blog";
const GET_ALL = `${BLOG_BASE}/getAllBlog`;
const READ_BLOG = `${BLOG_BASE}/readBlog`;

export async function getAllBlogs(): Promise<GetAllBlogResponse> {
  const { data } = await api.get<GetAllBlogResponse>(GET_ALL);
  return data;
}

/**
 * Fetches a single blog by id. POST with body { blogId }.
 */
export async function readBlog(blogId: string): Promise<ReadBlogResponse> {
  const { data } = await api.post<ReadBlogResponse>(READ_BLOG, { blogId });
  return data;
}
