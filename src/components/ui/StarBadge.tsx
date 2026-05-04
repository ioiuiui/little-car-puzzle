import { motion } from "framer-motion";

interface StarBadgeProps {
  stars: number;
}

export function StarBadge({ stars }: StarBadgeProps) {
  return (
    <motion.div
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 1.4, repeat: Infinity, repeatType: "reverse" }}
      className="rounded-full border-4 border-white bg-yellow-300 px-4 py-2 text-xl font-extrabold text-navyText shadow-toy"
      aria-live="polite"
    >
      ⭐ {stars}
    </motion.div>
  );
}
