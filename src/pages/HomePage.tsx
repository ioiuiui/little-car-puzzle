import { motion } from "framer-motion";
import { GameLayout } from "../components/layout/GameLayout";
import { BigButton } from "../components/ui/BigButton";

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  return (
    <GameLayout>
      <main className="space-y-6 rounded-[2rem] border-4 border-white bg-white/80 p-6 text-center shadow-toy backdrop-blur-sm">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-bold text-sky-700"
        >
          幼兒園大班到小一
        </motion.p>
        <motion.h1
          initial={{ scale: 0.92 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
          className="font-display text-5xl font-extrabold text-navyText"
        >
          小小工程車任務隊
        </motion.h1>
        <p className="text-xl font-bold text-navyText">幫助工程車完成任務，收集閃亮星星！</p>
        <BigButton label="開始任務" onClick={onStart} />
      </main>
    </GameLayout>
  );
}
