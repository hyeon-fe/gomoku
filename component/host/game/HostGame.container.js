"use client";

import { useEffect, useState } from "react";
import HostGamePresenter from "./HostGame.presenter";
import { ably } from "@/lib/ably";

export default function HostGameContainer() {
  const [roomNumber, setRoomNumber] = useState();
  const [settings, setSettings] = useState({
    timeLimit: 0,
    forbiddenRules: {
      threeThree: false,
      fourFour: false,
      sixInRow: false,
    },
  });
  const [participants, setParticipants] = useState([]);
  const [blackPlayer, setBlackPlayer] = useState(null);
  const [whitePlayer, setWhitePlayer] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);

  const handleSettingsChange = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleDragAndDrop = (player, color) => {
    if (color === "black") setBlackPlayer(player);
    if (color === "white") setWhitePlayer(player);
  };

  const handleSendMessage = (message) => {
    setChatMessages((prev) => [...prev, message]);
  };

  const startGame = () => {
    if (!blackPlayer || !whitePlayer) {
      alert("흑돌과 백돌 플레이어를 모두 지정하세요.");
      return;
    }
    alert("게임이 시작되었습니다!");
  };

  // 컴포넌트 마운트 시 방 번호 설정
  useEffect(() => {
    setRoomNumber(sessionStorage.getItem("roomNumber"));
  }, []);

  // ably 참가자 로그인 닉네임 중복 체크
  useEffect(() => {
    const channel = ably.channels.get(`room-${roomNumber}`);

    const loginGamerNameCheck = (message) => {
      console.log("Join request received:", message.data);
      const { name, browserId } = message.data;
      // 중복 닉네임 및 브라우저 ID 확인
      const isDuplicate = participants.some(
        (participant) =>
          participant.name === name || participant.browserId === browserId
      );

      if (isDuplicate) {
        // 이름 또는 브라우저 ID 중복 처리 로직
        channel.publish("join-response", {
          checked: false,
          reason:
            "중복된 닉네임 또는 브라우저 ID입니다. 다른 닉네임을 사용하세요.",
        });
        return;
      }

      setParticipants((prev) => [...prev, { name, browserId }]);
      channel.publish("join-response", { checked: true });
    };

    channel.subscribe("join-request", loginGamerNameCheck);
    return () => {
      channel.unsubscribe("join-request", loginGamerNameCheck);
    };
  }, [roomNumber, participants]);

  return (
    <HostGamePresenter
      settings={settings}
      participants={participants}
      blackPlayer={blackPlayer}
      whitePlayer={whitePlayer}
      chatMessages={chatMessages}
      onSettingsChange={handleSettingsChange}
      onDragAndDrop={handleDragAndDrop}
      onSendMessage={handleSendMessage}
      onStartGame={startGame}
    />
  );
}
