import { motion } from "framer-motion";

interface GameLayoutProps {
  children: React.ReactNode;
}

export function GameLayout({ children }: GameLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#93c5fd_0%,#bae6fd_35%,#fde68a_100%)] px-4 py-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="cloud-float absolute left-[8%] top-10 h-10 w-24 rounded-full bg-white/70 blur-[1px]" />
        <div className="cloud-float-delay absolute right-[10%] top-24 h-12 w-28 rounded-full bg-white/75 blur-[1px]" />
        <div className="cloud-float absolute left-[18%] top-28 h-8 w-20 rounded-full bg-white/60 blur-[1px]" />
        <div className="speed-line absolute left-4 top-40 w-20" />
        <div className="speed-line absolute right-8 top-72 w-16" />
        <div className="sparkle absolute left-[20%] top-[22%]" />
        <div className="sparkle absolute right-[18%] top-[34%]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, type: "spring", stiffness: 120, damping: 15 }}
        className="relative z-10 mx-auto w-full max-w-4xl"
      >
        {children}
      </motion.div>
    </div>
  );
}
