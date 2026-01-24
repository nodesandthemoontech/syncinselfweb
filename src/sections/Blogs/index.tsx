import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getAllBlogs } from "@/lib/blogApi";
import type { Blog } from "@/lib/types/blog";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";

const HOME_BLOGS_LIMIT = 3;

const BlogsSection = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    getAllBlogs()
      .then((res) => setBlogs(res.data || []))
      .catch((err) => setError(err?.message || "Could not load blogs."))
      .finally(() => setLoading(false));
  }, []);

  const displayBlogs = blogs.slice(0, HOME_BLOGS_LIMIT);

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="bg-background py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Blogs & Articles
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground mt-4 max-w-2xl mx-auto">
            Stories, psychology, and research-backed insights to help you decode your emotions.
          </p>
        </motion.div>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center py-16"
          >
            <div className="font-body text-muted-foreground">Loading...</div>
          </motion.div>
        )}

        {!loading && error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 font-body text-muted-foreground"
          >
            {error}
          </motion.div>
        )}

        {!loading && !error && displayBlogs.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {displayBlogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                >
                  <BlogCard blog={blog} />
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex justify-center mt-12"
            >
              <Button variant="outline" size="lg" className="px-8" asChild>
                <Link to="/blogs">See all</Link>
              </Button>
            </motion.div>
          </>
        )}

        {!loading && !error && blogs.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center font-body text-muted-foreground py-16"
          >
            No blogs yet. Check back soon.
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default BlogsSection;
