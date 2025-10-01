import styles from "./ExpensiveChild.module.scss";
import avatar from "../../../../assets/images/avatar.png";
import { memo } from "react";
function ExpensiveChild({ items }) {
  console.log("Render ExpensiveChild");
  return (
    <>
      <div className={styles.header}>
        <h3 className={styles.title}>Expensize Child</h3>
        <p className={styles.sub}>List User: {items.length}</p>
      </div>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.avatarItem}>
              <img src={avatar} alt="Avatar" className={styles.avatar} />
            </div>
            <div className={styles.meta}>
              <span className={styles.name}>{item.name}</span>
              <span className={styles.email}>{item.email}</span>
            </div>
          </li>
        ))}
        {items.lenght === 0 && (
          <li className={`${styles.item} ${styles.empty}`}>
            <div className={styles.avatarItem}>
              <img src={avatar} alt="Avata" className={styles.avatar} />
            </div>
            <div className={styles.meta}>
              <span className={styles.name}>No data</span>
              <span className={styles.email}>—</span>
            </div>
          </li>
        )}
      </ul>
    </>
  );
}
export default memo(ExpensiveChild)