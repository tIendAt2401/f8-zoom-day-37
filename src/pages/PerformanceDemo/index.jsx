import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./PerformanceDemo.module.scss";
import CounterDisplay from "./components/CounterDisplay";
import ActionButtons from "./components/ActionButtons";
import ExpensiveChild from "./components/ExpensiveChild";
function PerformanceDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((res) => res.json())
      .then((items) => setItems(items));
  }, []);
  const handleIncrement = useCallback(
    () => setCount((prevCount) => prevCount + 1),
    []
  );
  const handleReset = useCallback(() => setCount(0), []);
  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: `User${prev.length + 1}`,
        email: `User${prev.length + 1}$gmail.com`,
      },
    ]);
  };
  const handleChangeName = () => {
    if (items.length === 0) return;
    const randomIndex = Math.floor(Math.random() * items.length);
    const randomname = items[randomIndex].name;
    setName(randomname);
  };
  // Tính toán nặng
  // Tính toán nặng: tìm item có tên dài nhất
  const expensiveCalculation = useMemo(() => {
    console.log("Calculating longest name...");
    let longest = "";
    items.forEach((item) => {
      // Thêm delay giả lập tính toán nặng
      for (let i = 0; i < 100000; i++) {
      if (item.name.length > longest.length) {
        longest = item.name;
      }
    }
    });
    return longest;
  }, [items]);

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Perfommance Demo</h1>
        <p className={styles.sub}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde,
          excepturi!
        </p>
        <div className={styles.toolBar}>
          <button
            type="button"
            className={`${styles.tbBtn} ${styles.tbPrimary}`}
            onClick={handleIncrement}
          >
            Increment Count
          </button>
          <button
            type="button"
            className={`${styles.tbBtn} ${styles.tbSeconday}`}
            onClick={handleChangeName}
          >
            Change Name
          </button>
          <button
            type="button"
            className={`${styles.tbBtn} ${styles.tbNeutral}`}
            onClick={handleAddItem}
          >
            Add Item
          </button>
        </div>
      </header>
      <div className={styles.grid}>
        <section className={`${styles.counterBlock} ${styles.gridItem}`}>
          <CounterDisplay count={count} />
          <div className={styles.names}>
            <p className={styles.meta}>
              User: <span>{name}</span>
            </p>
            <p className={styles.meta}>
              Length{" "}
              <span>{expensiveCalculation}</span>
            </p>
          </div>
          <ActionButtons onIncrement={handleIncrement} onReset={handleReset} />
        </section>
        <section className={`${styles.rightBlock} ${styles.gridItem}`}>
          {items && <ExpensiveChild items={items} />}
        </section>
      </div>
    </section>
  );
}
export default PerformanceDemo;
