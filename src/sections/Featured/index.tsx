import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FeatureSection1 from "@/assets/FeatureSection1.jpeg";
import { Button } from "@/components/ui/button";

const FEATURED_READ_MORE_URL =
  "https://ghoghad.com/antar-yatra-self-contemplation-retreat-in-bharmour-is-a-mantra-for-people-who-are-lost-from-themselves-to-return-to-themselves/";

const FeaturedSection = () => {
  const headRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const isHeadInView = useInView(headRef, { once: true, margin: "-80px" });
  const isImageInView = useInView(imageRef, { once: true, margin: "-80px" });
  const isTextInView = useInView(textRef, { once: true, margin: "-80px" });

  return (
    <section
      id="featured"
      className="bg-background py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        {/* Heading: Featured (separate) */}
        <motion.h2
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isHeadInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-12 md:mb-16"
        >
          Featured
        </motion.h2>

        {/* Image + Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -40, scale: 0.98 }}
            animate={isImageInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -40, scale: 0.98 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center lg:justify-start order-1"
          >
            <div className="relative w-full max-w-lg">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border/50 shadow-lg">
                <img
                  src={FeatureSection1}
                  alt="भरमौर में अंतर यात्रा आत्म-चिंतन रिट्रीट"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Text + Read More */}
          <motion.div
            ref={textRef}
            initial={{ opacity: 0, y: 24 }}
            animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6 order-2"
          >
            <p className="font-body text-xl md:text-2xl lg:text-3xl text-foreground/90 leading-relaxed">
              भरमौर में &apos;अंतर यात्रा&apos; आत्म-चिंतन रिट्रीट, स्वयं से टूटते लोगों को अपने में लौटने का मंत्र
            </p>
            <Button size="lg" asChild>
              <a
                href={FEATURED_READ_MORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read More
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
