import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getAllBlogs } from "@/lib/blogApi";
import type { Blog } from "@/lib/types/blog";
import BlogCard from "@/components/BlogCard";

const BlogsPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllBlogs()
      .then((res) => setBlogs(res.data || []))
      .catch((err) => setError(err?.message || "Could not load blogs."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-background py-16 md:py-24 section-padding">
      <div className="container-padding w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Blogs & Articles
          </h1>
          <p className="font-body text-lg text-muted-foreground mt-4 max-w-2xl">
            All stories, psychology, and research-backed insights to help you decode your emotions.
          </p>
        </motion.div>

        {loading && (
          <div className="flex justify-center py-20 font-body text-muted-foreground">
            Loading...
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-20 font-body text-muted-foreground">{error}</div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {blogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <p className="text-center font-body text-muted-foreground py-20">
            No blogs yet. Check back soon.
          </p>
        )}
      </div>
    </main>
  );
};

export default BlogsPage;
