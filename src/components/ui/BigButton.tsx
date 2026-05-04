import { motion } from "framer-motion";

interface BigButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function BigButton({ label, onClick, disabled }: BigButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97, y: 2 }}
      className="cartoon-button w-full rounded-kid border-4 border-white bg-sunPop px-5 py-4 text-2xl font-extrabold text-navyText shadow-toy transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {label}
    </motion.button>
  );
}
