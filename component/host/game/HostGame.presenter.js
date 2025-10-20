import styles from "./HostGame.module.css";

export default function HostGamePresenter({
  settings,
  participants,
  blackPlayer,
  whitePlayer,
  chatMessages,
  onSettingsChange,
  onDragAndDrop,
  onSendMessage,
  onStartGame,
}) {
  return (
    <div className={styles.container}>
      {/* 좌측: 게임 설정 */}
      <div className={styles.leftPanel}>
        <h2>게임 설정</h2>
        <label>
          시간초:
          <input
            type="number"
            value={settings.timeLimit}
            onChange={(e) =>
              onSettingsChange({ timeLimit: parseInt(e.target.value, 10) })
            }
          />
        </label>
        <div>
          <h3>금수룰</h3>
          <label>
            <input
              type="checkbox"
              checked={settings.forbiddenRules.threeThree}
              onChange={(e) =>
                onSettingsChange({
                  forbiddenRules: {
                    ...settings.forbiddenRules,
                    threeThree: e.target.checked,
                  },
                })
              }
            />
            3-3 금지
          </label>
          <label>
            <input
              type="checkbox"
              checked={settings.forbiddenRules.fourFour}
              onChange={(e) =>
                onSettingsChange({
                  forbiddenRules: {
                    ...settings.forbiddenRules,
                    fourFour: e.target.checked,
                  },
                })
              }
            />
            4-4 금지
          </label>
          <label>
            <input
              type="checkbox"
              checked={settings.forbiddenRules.sixInRow}
              onChange={(e) =>
                onSettingsChange({
                  forbiddenRules: {
                    ...settings.forbiddenRules,
                    sixInRow: e.target.checked,
                  },
                })
              }
            />
            6목 금지
          </label>
        </div>
        <h3>참가자 관리</h3>
        <div className={styles.participantsList}>
          {participants.map((participant) => (
            <div
              key={participant}
              draggable
              onDragStart={() => onDragAndDrop(participant, "black")}
            >
              {participant.name}
            </div>
          ))}
        </div>
        <button onClick={onStartGame}>게임 시작</button>
      </div>

      {/* 우측: 대전 정보 및 채팅창 */}
      <div className={styles.rightPanel}>
        <div className={styles.matchInfo}>
          <h2>
            흑돌 {blackPlayer?.name || "미정"} vs 백돌{" "}
            {whitePlayer?.name || "미정"}
          </h2>
        </div>
        <div className={styles.chatBox}>
          <div className={styles.chatMessages}>
            {chatMessages.map((msg, index) => (
              <div key={index}>{msg}</div>
            ))}
          </div>
          <div className={styles.chatInputContainer}>
            <input
              className={styles.chatInput}
              type="text"
              placeholder="메시지를 입력하세요"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSendMessage(e.target.value);
                  e.target.value = "";
                }
              }}
            />
            <button
              className={styles.chatButton}
              onClick={() => {
                const input = document.querySelector(`.${styles.chatInput}`);
                onSendMessage(input.value);
                input.value = "";
              }}
            >
              전송
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
