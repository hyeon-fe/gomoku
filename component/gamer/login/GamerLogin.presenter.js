import styles from "./GamerLogin.module.css";

export default function GamerLoginPresenter({
  gamerName,
  roomNumber,
  handleGamerNameChange,
  handleRoomNumberChange,
  handleLogin,
}) {
  return (
    <div className={styles.container}>
      <h1>게이머 로그인</h1>
      <label className={styles.label}>
        게이머 이름:
        <input
          className={styles.input}
          type="text"
          value={gamerName}
          onChange={handleGamerNameChange}
        />
      </label>
      <label className={styles.label}>
        방 번호:
        <input
          className={styles.input}
          type="text"
          value={roomNumber}
          onChange={handleRoomNumberChange}
        />
      </label>
      <button className={styles.button} onClick={handleLogin}>
        로그인
      </button>
    </div>
  );
}
