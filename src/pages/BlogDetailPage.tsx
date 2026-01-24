import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { readBlog } from "@/lib/blogApi";
import type { Blog, BlogTag, ReadBlogData } from "@/lib/types/blog";

const BlogDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const blogFromState = state?.blog as Blog | undefined;

  const [blogFromApi, setBlogFromApi] = useState<ReadBlogData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (blogFromState || !id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setBlogFromApi(null);
    readBlog(id)
      .then((res) => {
        if (!cancelled) {
          setBlogFromApi(res.data);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e?.message || "Failed to load blog");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, blogFromState]);

  const blog = blogFromState ?? blogFromApi;
  const showLoading =
    loading || (!!id && !blogFromState && !blogFromApi && !error);

  // Only show tag pills when tags are BlogTag[] (from list), not string[] (from readBlog)
  const tagPills: { id: string; name: string }[] =
    Array.isArray(blog?.tags) &&
    blog.tags.length > 0 &&
    typeof blog.tags[0] === "object" &&
    blog.tags[0] != null &&
    "name" in blog.tags[0]
      ? (blog!.tags as BlogTag[]).map((t) => ({ id: t._id, name: t.name }))
      : [];

  if (!id && !blog) {
    return (
      <main className="min-h-screen bg-background py-16 section-padding">
        <div className="container-padding max-w-3xl mx-auto text-center">
          <p className="font-body text-muted-foreground">Blog not found.</p>
          <Link to="/blogs" className="font-body text-primary mt-4 inline-block">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  if (showLoading) {
    return (
      <main className="min-h-screen bg-background py-16 section-padding">
        <div className="container-padding max-w-3xl mx-auto text-center">
          <p className="font-body text-muted-foreground">Loading…</p>
          <Link to="/blogs" className="font-body text-primary mt-4 inline-block">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background py-16 section-padding">
        <div className="container-padding max-w-3xl mx-auto text-center">
          <p className="font-body text-muted-foreground">{error}</p>
          <Link to="/blogs" className="font-body text-primary mt-4 inline-block">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="min-h-screen bg-background py-16 section-padding">
        <div className="container-padding max-w-3xl mx-auto text-center">
          <p className="font-body text-muted-foreground">Blog not found.</p>
          <Link to="/blogs" className="font-body text-primary mt-4 inline-block">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-16 md:py-24 section-padding">
      <article className="container-padding w-full max-w-3xl mx-auto">
        <Link
          to="/blogs"
          className="font-body text-sm text-primary hover:underline mb-8 inline-block"
        >
          ← Back to Blogs
        </Link>
        <header className="mb-8">
          {tagPills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tagPills.map((t) => (
                <span
                  key={t.id}
                  className="font-body text-xs text-primary border border-primary/30 rounded-full px-2.5 py-1"
                >
                  {t.name}
                </span>
              ))}
            </div>
          )}
          <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground">
            {blog.title}
          </h1>
          <p className="font-body text-muted-foreground mt-4">{blog.description}</p>
        </header>
        {blog.posterImage?.posterLink && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img
              src={blog.posterImage.posterLink}
              alt={blog.title}
              className="w-full h-auto"
            />
          </div>
        )}
        <div
          className="font-body text-foreground/90 prose prose-headings:font-heading max-w-none [&_img]:rounded-lg [&_a]:text-primary [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: blog.blogContent || "" }}
        />
      </article>
    </main>
  );
};

export default BlogDetailPage;
