import { useEffect, useRef, useState } from 'react'
import styles from './FocusDemo.module.scss'
import clsx from 'clsx';
import CustomInput from '../../components/CustomInput';
const inputsConfig = [
    {
        label: "Input 1",
        placeholder : "Hãy nhập gì đó...."
    },
    {
        label: "Input 2",
        placeholder : "Hãy nhập gì đó...."
    },
]
function FocusDemo() {
    const [values, setValues] = useState([]);
    const [fetchValues, setFetchedValues] = useState([]);
    const [showFetched, setShowFetched] = useState(false);
    const counterRef = useRef(0);
    const inputRefs= useRef([]);
    useEffect(() => {
        console.log("Refs:", inputRefs.current);
        
    }, [])
    const handleChange = (e, index) => {
        const newValues= [...values];
        newValues[index]=e.target.value;
        setValues(newValues);
    }
    const handleClear = () => {
        inputRefs.current[0].blur();
        inputRefs.current[1].blur();
        setShowFetched(false);
        setValues([]);
    }
    const handleGetValues = () => {
        const values = inputRefs.current.map((ref) => ref.getValue());
        setFetchedValues(values);
        setShowFetched(!showFetched);
    }
    return (
        <section className={styles.page}>
            <div className={styles.header}>
                <h2 className={styles.title}>Focus Demo</h2>
                <p className={styles.sub}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                <div className={styles.toolBar}>
                    <button
                        className={clsx(styles.tbBtn, styles.tbPrimaty)}
                        onClick={() => inputRefs.current[0].focus()}
                    >
                        Focus Input1
                    </button>
                    <button
                        className={clsx(styles.tbBtn, styles.tbPrimaty)}
                        onClick={() => inputRefs.current[1].focus()}
                    >
                        Focus Input2
                    </button>
                    <button
                        className={clsx(styles.tbBtn, styles.tbSecondary)}
                        onClick={handleClear}
                    >
                        Clear All
                    </button>
                    <button
                        className={clsx(styles.tbBtn, styles.tbNeutral)}
                        onClick={handleGetValues}
                    >
                        Get Values
                    </button>
                </div>
                <section className={styles.card}>
                    <h3 className={styles.heading}>forwadRef</h3>
                    <div className={styles.grid}>
                        <div className={styles.left}>
                            {
                                inputsConfig.map((config, index) => (
                                    <CustomInput
                                        key={index}
                                        label={config.label}
                                        placeholder= {config.placeholder}
                                        value= {values[index] ?? ""}
                                        onChange = {(e) => handleChange(e, index)}
                                        ref = {(el) => {
                                            inputRefs.current[index] = el;
                                        }}
                                    />
                                ))
                            }
                        </div>
                        <div className={styles.right}>
                            <div className={styles.counterBox}>
                                <div className={styles.counterTitle}>
                                    Render Counter
                                </div>
                                <div className={styles.counterValue}>
                                    {++counterRef.current}
                                </div>
                            </div>
                            <ul className={styles.notes}>
                                {
                                    showFetched && fetchValues.length !== 0 && fetchValues.filter((values) => values.trim() !== "").map((value, index)=> (
                                        <li key={index}>{value}</li>
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </section>
    )
}
export default FocusDemo;