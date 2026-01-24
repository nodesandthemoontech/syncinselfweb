import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SyncInSelfLogo from "@/assets/SyncInSelfLogo.png";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  // Connection nodes for sync lines - Balanced network
  const nodes = [
    // Top row
    { id: 1, x: "10%", y: "20%", delay: 0 },
    { id: 2, x: "25%", y: "18%", delay: 0.2 },
    { id: 3, x: "40%", y: "22%", delay: 0.4 },
    { id: 4, x: "60%", y: "20%", delay: 0.6 },
    { id: 5, x: "75%", y: "24%", delay: 0.8 },
    { id: 6, x: "90%", y: "22%", delay: 1 },
    // Middle row
    { id: 7, x: "15%", y: "45%", delay: 0.1 },
    { id: 8, x: "30%", y: "48%", delay: 0.3 },
    { id: 9, x: "50%", y: "45%", delay: 0.5 },
    { id: 10, x: "70%", y: "48%", delay: 0.7 },
    { id: 11, x: "85%", y: "46%", delay: 0.9 },
    // Bottom row
    { id: 12, x: "12%", y: "75%", delay: 0.15 },
    { id: 13, x: "28%", y: "78%", delay: 0.35 },
    { id: 14, x: "50%", y: "75%", delay: 0.55 },
    { id: 15, x: "72%", y: "78%", delay: 0.75 },
    { id: 16, x: "88%", y: "76%", delay: 0.95 },
  ];

  // Connection paths between nodes - Subtle network
  const connections = [
    // Horizontal connections - Top row
    { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 6 },
    // Horizontal connections - Middle row
    { from: 7, to: 8 }, { from: 8, to: 9 }, { from: 9, to: 10 }, { from: 10, to: 11 },
    // Horizontal connections - Bottom row
    { from: 12, to: 13 }, { from: 13, to: 14 }, { from: 14, to: 15 }, { from: 15, to: 16 },
    // Vertical connections - Key columns
    { from: 2, to: 8 }, { from: 3, to: 9 }, { from: 4, to: 9 }, { from: 5, to: 10 },
    { from: 8, to: 13 }, { from: 9, to: 14 }, { from: 10, to: 15 },
    // Some diagonal connections for pattern
    { from: 1, to: 7 }, { from: 6, to: 11 }, { from: 7, to: 12 }, { from: 11, to: 16 },
  ];

  const getNodePosition = (nodeId: number) => {
    const node = nodes.find((n) => n.id === nodeId);
    return node ? { x: node.x, y: node.y } : { x: "50%", y: "50%" };
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-muted overflow-hidden">
      {/* Calm background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted via-muted/95 to-muted" />

      {/* Animated Sync Connection Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-50">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(145, 9%, 40%)" stopOpacity="0.8" />
              <stop offset="50%" stopColor="hsl(205, 12%, 47%)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(145, 9%, 40%)" stopOpacity="0.8" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {connections.map((conn, index) => {
            const from = getNodePosition(conn.from);
            const to = getNodePosition(conn.to);
            return (
              <motion.line
                key={`${conn.from}-${conn.to}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="url(#lineGradient)"
                strokeWidth="1.5"
                strokeDasharray="5,5"
                filter="url(#glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{
                  duration: 2,
                  delay: index * 0.1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </svg>

        {/* Animated Connection Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className="absolute w-2.5 h-2.5 rounded-full"
            style={{
              left: node.x,
              top: node.y,
              background: "hsl(145, 9%, 40%)",
              boxShadow: "0 0 10px hsl(145, 9%, 40%)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 3,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] lg:w-[1000px] lg:h-[1000px]"
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl opacity-10"
            style={{
              background: "radial-gradient(circle, hsl(145 9% 50% / 0.3) 0%, hsl(205 12% 55% / 0.15) 50%, transparent 70%)",
            }}
          />
        </motion.div>
      </div>

      {/* Main Content — mobile: shifted up, compact; desktop: original */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-0 -translate-y-6 sm:-translate-y-8 lg:translate-y-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0.5 sm:gap-2 lg:gap-8 items-center">
          {/* Left on desktop; second on mobile (logo first on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1 space-y-1 sm:space-y-2 md:space-y-6 lg:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="font-heading text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-semibold tracking-tight text-foreground"
            >
              SyncInSelf
            </motion.h1>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="font-heading text-lg sm:text-xl md:text-3xl lg:text-5xl font-medium leading-tight tracking-tight text-foreground space-y-0.5 sm:space-y-2"
            >
              <p>Understand your emotions.</p>
              <p className="text-primary">Before they understand you.</p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="font-body text-sm sm:text-base md:text-lg lg:text-2xl text-muted-foreground leading-snug sm:leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              SyncInSelf helps humans decode their emotions through stories, psychology, and research-backed insights — so clarity replaces confusion.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
              className="flex flex-row flex-wrap justify-center lg:justify-start gap-2 sm:gap-4 pt-1 sm:pt-4"
            >
              <Button size="lg" className="text-sm sm:text-base px-5 sm:px-12 py-2 sm:py-3 h-auto min-w-0 sm:min-w-[180px] flex-1 sm:flex-initial" asChild>
                <Link to="/#blogs">Read Stories</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-sm sm:text-base px-5 sm:px-12 py-2 sm:py-3 h-auto min-w-0 sm:min-w-[180px] flex-1 sm:flex-initial border-border hover:bg-accent/50"
                asChild
              >
                <Link to="/#contact">Contact Us</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right on desktop; first on mobile — logo shifted up, ~3x bigger */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 flex items-center justify-center lg:justify-end -translate-y-12 sm:-translate-y-16 lg:translate-y-0"
          >
            <motion.img
              src={SyncInSelfLogo}
              alt="SyncInSelf Logo"
              className="w-full max-w-56 sm:max-w-80 md:max-w-lg lg:max-w-xl h-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
