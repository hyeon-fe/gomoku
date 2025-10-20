import styles from "./HostLogin.module.css";

export default function HostLoginPresenter({
  masterCode,
  roomNumber,
  handleMasterCodeChange,
  handleRoomNumberChange,
  handleLogin,
}) {
  return (
    <div className={styles.loginContainer}>
      <label className={styles.label}>
        마스터 코드:
        <input
          className={styles.input}
          type="text"
          value={masterCode}
          onChange={handleMasterCodeChange}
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
