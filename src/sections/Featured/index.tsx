import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FeatureSection1 from "@/assets/FeatureSection1.jpeg";
import FeatureSection2Image from "@/assets/FeatureSection2Image.jpg";
import FeatureSection3 from "@/assets/FeatureSection3.jpg";
import { Button } from "@/components/ui/button";

const featuredPosts = [
  {
    id: 1,
    image: FeatureSection1,
    title: "भरमौर में 'अंतर यात्रा' आत्म-चिंतन रिट्रीट, स्वयं से टूटते लोगों को अपने में लौटने का मंत्र",
    readMoreUrl:
      "https://ghoghad.com/antar-yatra-self-contemplation-retreat-in-bharmour-is-a-mantra-for-people-who-are-lost-from-themselves-to-return-to-themselves/",
    alt: "भरमौर में अंतर यात्रा आत्म-चिंतन रिट्रीट",
  },
  {
    id: 2,
    image: FeatureSection2Image,
    title: "A Reflection on Ethics, Empathy, and Our Shared Cultural Heritage",
    readMoreUrl:
      "https://sjknews.com/a-reflection-on-ethics-empathy-and-our-shared-cultural-heritage",
    alt: "A Reflection on Ethics, Empathy, and Our Shared Cultural Heritage",
  },
  {
    id: 3,
    image: FeatureSection3,
    title: "A horror honeymoon",
    readMoreUrl:
      "https://epaper.prakashkunj.com/articledetails/Jaipuredition/DPKNEWS_MAIN/page/4/article/DPKNEWS_MAIN_20250903_4_5/zoom",
    alt: "A horror honeymoon",
  },
];

const FeaturedSection = () => {
  const headRef = useRef(null);
  const isHeadInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section
      id="featured"
      className="bg-background py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        {/* Heading: Featured */}
        <motion.h2
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isHeadInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-12 md:mb-16"
        >
          Featured
        </motion.h2>

        {/* Featured Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {featuredPosts.map((post, index) => (
            <FeaturedCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface FeaturedCardProps {
  post: (typeof featuredPosts)[0];
  index: number;
}

const FeaturedCard = ({ post, index }: FeaturedCardProps) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.15,
      }}
      className="flex flex-col group"
    >
      {/* Image */}
      <div className="relative w-full mb-6 overflow-hidden rounded-2xl bg-muted border border-border/50 shadow-lg aspect-4/3">
        <motion.img
          src={post.image}
          alt={post.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Title + Read More */}
      <div className="flex flex-col flex-1 space-y-4">
        <h3 className="font-body text-xl md:text-2xl text-foreground/90 leading-relaxed line-clamp-3">
          {post.title}
        </h3>
        <Button size="lg" asChild className="w-fit">
          <a
            href={post.readMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform duration-200 hover:scale-105"
          >
            Read More
          </a>
        </Button>
      </div>
    </motion.div>
  );
};

export default FeaturedSection;
