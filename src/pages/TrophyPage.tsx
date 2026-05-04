import { motion } from "framer-motion";
import { GameLayout } from "../components/layout/GameLayout";
import { BigButton } from "../components/ui/BigButton";

interface TrophyPageProps {
  stars: number;
  totalStars: number;
  onRestart: () => void;
}

export function TrophyPage({ stars, totalStars, onRestart }: TrophyPageProps) {
  return (
    <GameLayout>
      <main className="space-y-6 rounded-[2rem] border-4 border-white bg-white/85 p-6 text-center shadow-toy backdrop-blur-sm">
        <motion.p
          animate={{ y: [0, -8, 0], rotate: [0, -4, 4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="text-7xl"
          aria-hidden
        >
          🏆
        </motion.p>
        <h1 className="font-display text-5xl font-extrabold text-navyText">任務完成！</h1>
        <p className="text-2xl font-extrabold text-emerald-700">你拿到 {stars}/{totalStars} 顆星星！</p>
        <BigButton label="再玩一次" onClick={onRestart} />
      </main>
    </GameLayout>
  );
}
