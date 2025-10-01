import { useState } from 'react'
import styles from './HOCDemo.module.scss'
import UserProfileWithLoading from '../../components/UserProfile';
import ProductListWithLoading from '../../components/ProductList';
function HOCDemo(){
    const [userLoading, setUserLoading] = useState(false);
    const [productLoading, setProductLoading] = useState(false);
    console.log("Render HOC Demo");
    return (
        <div className={styles.page}>
            <h2 className={styles.title}>HOC Demo</h2>
            <p className={styles.sub}>HOC Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <section className={styles.section}>
                <button className={styles.button} onClick={() => setUserLoading(!userLoading)}>
                    Toggle Loading User
                </button>
                <UserProfileWithLoading isLoading={userLoading}/>
            </section>
            <section className={styles.section}>
                <button className={styles.button} onClick={() => setProductLoading(!productLoading)}>
                    Toggle Loading Product
                </button>
                <ProductListWithLoading isLoading={productLoading}/>
            </section>
        </div>
    )
    
}
export default HOCDemo;