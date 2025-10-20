"use client";

import { useState } from "react";
import HostLoginPresenter from "./HostLogin.presenter";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function HostLoginContainer({ onLoginSuccess }) {
  const router = useRouter();
  const [masterCode, setMasterCode] = useState("");
  const [roomNumber, setRoomNumber] = useState("");

  const handleMasterCodeChange = (e) => {
    setMasterCode(e.target.value);
  };

  const handleRoomNumberChange = (e) => {
    setRoomNumber(e.target.value);
  };

  const handleLogin = () => {
    if (masterCode.trim() === "") {
      alert("마스터 코드를 입력하세요.");
      return;
    }

    if (masterCode === "1") {
      Swal.fire({
        title: "접속 성공!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        sessionStorage.setItem("isHostLoggedIn", true);
        sessionStorage.setItem("roomNumber", roomNumber);
        router.replace("/host/game");
      });
    } else {
      Swal.fire({
        title: "접속 실패!",
        text: "마스터 코드를 다시 확인해주세요.",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
  };

  return (
    <HostLoginPresenter
      masterCode={masterCode}
      roomNumber={roomNumber}
      handleMasterCodeChange={handleMasterCodeChange}
      handleRoomNumberChange={handleRoomNumberChange}
      handleLogin={handleLogin}
    />
  );
}
