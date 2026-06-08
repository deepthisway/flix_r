"use client";

import LoveQuiz from "@/components/LoveQuiz";
import { useRouter } from "next/navigation";

export default function GamePage() {
  const router = useRouter();

  const handleQuizFinish = () => {
    // Navigate straight to the final planned step: the gift picker!
    router.push("/gifts");
  };

  return <LoveQuiz onCompleteNextSection={handleQuizFinish} />;
}
