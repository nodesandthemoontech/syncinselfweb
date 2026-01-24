import { Link } from "react-router-dom";
import type { Blog } from "@/lib/types/blog";

interface BlogCardProps {
  blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => (
  <article className="group">
      <Link
        to={`/blog/${blog.id}`}
        state={{ blog }}
        className="block h-full rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-border transition-colors duration-200"
      >
        <div className="aspect-[16/10] overflow-hidden bg-muted">
          <img
            src={blog.posterImage?.posterLink}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
        <div className="p-5 md:p-6">
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {blog.tags.slice(0, 3).map((t) => (
                <span
                  key={t._id}
                  className="font-body text-xs text-primary border border-primary/30 rounded-full px-2.5 py-1"
                >
                  {t.name}
                </span>
              ))}
            </div>
          )}
          <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {blog.title}
          </h3>
          <p className="font-body text-sm md:text-base text-muted-foreground mt-2 line-clamp-3">
            {blog.description}
          </p>
          <span className="inline-block mt-4 font-body text-sm text-primary font-medium">
            Read more →
          </span>
        </div>
      </Link>
    </article>
);

export default BlogCard;
