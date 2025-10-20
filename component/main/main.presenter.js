import styles from "./main.module.css";

export default function MainPresenter({ navigateToHost, navigateToGamer }) {
  return (
    <div className={styles.mainContainer}>
      <h1>오목 대전</h1>
      <button className={styles.button} onClick={navigateToHost}>호스트로 들어가기</button>
      <button className={styles.button} onClick={navigateToGamer}>게이머로 들어가기</button>
    </div>
  );
}
