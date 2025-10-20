"use client";

import { useRouter } from "next/navigation";
import MainPresenter from "./main.presenter";

export default function MainContainer() {
  const router = useRouter();

  const navigateToHost = () => {
    router.push("/host/login");
  };

  const navigateToGamer = () => {
    router.push("/gamer/login");
  };

  return (
    <MainPresenter
      navigateToHost={navigateToHost}
      navigateToGamer={navigateToGamer}
    />
  );
}
