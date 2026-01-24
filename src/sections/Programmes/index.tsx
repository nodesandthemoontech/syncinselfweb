import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import AntaryatraPage from "@/assets/AntaryatraPage.jpeg";

const ANTARYATRA_URL = "https://nodesandthemoon.com/antaryatra";

const ProgrammesSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const isImageInView = useInView(imageRef, { once: true, margin: "-80px" });
  const isContentInView = useInView(contentRef, { once: true, margin: "-80px" });

  return (
    <section
      id="programmes"
      ref={sectionRef}
      className="bg-muted/20 py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 md:mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            Our Programmes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Antaryatra image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -40, scale: 0.98 }}
            animate={isImageInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -40, scale: 0.98 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center lg:justify-start order-1"
          >
            <div className="relative w-full max-w-md">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted border border-border/50 shadow-lg">
                <img
                  src={AntaryatraPage}
                  alt="Antaryatra — A SyncInSelf Experience in the Himalayas"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Condensed content */}
          <motion.div
            ref={contentRef}
            initial={{ opacity: 0, y: 24 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-5 order-2"
          >
            <p className="font-heading text-sm uppercase tracking-[0.2em] text-primary">
              A SyncInSelf Experience
            </p>
            <h3 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              Antaryatra
            </h3>
            <p className="font-body text-muted-foreground">
              19–23 March · Himalayas · A SyncInSelf retreat
            </p>

            <p className="font-heading text-lg text-foreground/90">
              When life keeps moving. But you feel tired.
            </p>
            <p className="font-body text-muted-foreground">
              Life looks fine on the outside. Inside, something feels quietly tired—not broken, not dramatic. Just tired in a way sleep, holidays, or motivation don't really fix. Antaryatra exists for this feeling.
            </p>

            <p className="font-heading text-base text-foreground/90">
              Not a place to change yourself. A place to put things down.
            </p>
            <p className="font-body text-muted-foreground">
              It isn't about becoming someone new. It's about giving yourself a few days where you don't have to carry everything alone. No fixing. No proving. No pretending. You come here to feel a little lighter.
            </p>

            <p className="font-body text-muted-foreground">
              For people who carry responsibility quietly, are strong for others, keep things running, rarely complain—and haven't paused in a long time.
            </p>

            <p className="font-body text-muted-foreground">
              <span className="font-heading text-foreground/90">Bharmour Chaurasi, Himachal Pradesh</span> · 19–23 March · Entry by application & conversation.
            </p>

            <Button size="lg" className="mt-2" asChild>
              <a
                href={ANTARYATRA_URL}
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

export default ProgrammesSection;
