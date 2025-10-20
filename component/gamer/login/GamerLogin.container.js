"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ably } from "@/lib/ably";
import GamerLoginPresenter from "./GamerLogin.presenter";
import { v4 as uuidv4 } from "uuid";

export default function GamerLoginContainer() {
  const router = useRouter();
  const [gamerName, setGamerName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [browserId] = useState(() => uuidv4());

  const handleGamerNameChange = (e) => {
    setGamerName(e.target.value);
  };
  const handleRoomNumberChange = (e) => {
    setRoomNumber(e.target.value);
  };

  // 게이머 로그인 시도 전송
  const handleLogin = async () => {
    if (gamerName.trim() === "") {
      Swal.fire({
        title: "접속 실패!",
        text: "게이머 이름을 입력해주세요.",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    } else if (roomNumber.trim() === "") {
      Swal.fire({
        title: "접속 실패!",
        text: "방 번호를 입력해주세요.",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    try {
      const channel = ably.channels.get(`room-${roomNumber}`);
      // 방에 접속 시도
      channel.publish("join-request", { name: gamerName, browserId });
      console.log("Join request sent with browserId:", browserId);
    } catch (error) {
      Swal.fire({
        title: "접속 실패!",
        text: "방에 접속할 수 없습니다. 방 번호를 다시 확인해주세요.",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // ably 참가자 로그인 응답 처리
  useEffect(() => {
    const channel = ably.channels.get(`room-${roomNumber}`);

    const loginGamer = async (message) => {
      console.log("Join response received:", message.data);
      try {
        const { checked, reason } = message.data;
        if (!checked) {
          Swal.fire({
            title: "접속 실패!",
            text: reason || "방에 접속할 수 없습니다.",
            icon: "error",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
        // 접속 성공 처리
        sessionStorage.setItem("gamerName", gamerName);
        sessionStorage.setItem("roomNumber", roomNumber);
        sessionStorage.setItem("browserId", browserId);
        router.replace(`/gamer/game`);
      } catch (error) {
        // 접속 실패 처리
        Swal.fire({
          title: "접속 실패!",
          text: "방에 접속할 수 없습니다. 방 넘버를 다시 확인해주세요.",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    };
    channel.subscribe("join-response", loginGamer);

    return () => {
      channel.unsubscribe("join-response", loginGamer);
    };
  }, [router]);

  return (
    <GamerLoginPresenter
      gamerName={gamerName}
      roomNumber={roomNumber}
      handleGamerNameChange={handleGamerNameChange}
      handleRoomNumberChange={handleRoomNumberChange}
      handleLogin={handleLogin}
    />
  );
}
