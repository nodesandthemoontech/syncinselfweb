import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import DiduSmile from "@/assets/DiduSmile.jpeg";

const OurStorySection = () => {
  // Separate refs for staggered animations
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });
  const isContentInView = useInView(contentRef, { once: true, margin: "-100px" });
  const isImageInView = useInView(imageRef, { once: true, margin: "-100px" });

  return (
    <section
      id="our-story"
      className="bg-muted/30 py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        {/* Section heading: Our Story (separate from content) */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 md:mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Our Story
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground italic mt-2">
            A human beginning, not a brand one.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side: Founder Image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={isImageInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isImageInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted border border-border/50 shadow-lg"
              >
                <img
                  src={DiduSmile}
                  alt="Swati - Founder of SyncInSelf"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Subtle decorative element */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isImageInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl -z-10"
              />
            </div>
          </motion.div>

          {/* Right Side: Body content */}
          <div className="space-y-5 md:space-y-6">
            {/* Body Content */}
            <motion.div
              ref={contentRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="space-y-5 font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              >
                SyncInSelf was born from a simple, deeply personal question: What if we could understand our emotions before they overwhelm us? This question didn't come from a business plan or market research—it came from years of navigating my own emotional landscape, feeling lost in moments of confusion, and gradually learning to find clarity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              >
                My journey with emotions has been both personal and academic. Through studying psychology and research, I discovered frameworks that helped me make sense of my own experiences. But I also noticed something: most resources felt either too clinical or too surface-level. There was a gap between what we know about emotions intellectually and how we actually experience them in our daily lives.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              >
                SyncInSelf exists to bridge that gap. It's a space where stories meet science, where lived experience meets research-backed insights. Here, we don't just talk about emotions—we explore them through real narratives, psychological understanding, and the kind of reflection that leads to genuine clarity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
              >
                This initiative is a child of NodesAndTheMoon, born from the same philosophy of creating tools and spaces that help humans understand themselves better. SyncInSelf isn't trying to fix you or sell you a solution. It's simply here to offer stories, insights, and frameworks that might help you decode your own emotional world—so clarity can replace confusion, one understanding at a time.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                className="text-foreground/90 font-medium"
              >
                Because understanding your emotions shouldn't feel like solving a puzzle. It should feel like coming home to yourself.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
