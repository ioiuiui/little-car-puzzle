import { motion } from "framer-motion";

interface AudioButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

export function AudioButton({
  onClick,
  label = "聽提示",
  disabled
}: AudioButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={{ rotate: -2, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="rounded-full border-4 border-white bg-coralPlay px-4 py-2 text-lg font-extrabold text-white shadow-toy transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      aria-label={label}
    >
      🔊 {label}
    </motion.button>
  );
}
