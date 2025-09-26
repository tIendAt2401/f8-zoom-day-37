import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import styles from './DefaultLayout.module.scss'
import SideBar from "./components/Sidebar";
function DefaultLayout() {
    return (
        <div className={styles.layout}>
            <Header/>
            <SideBar/>
            <main className={styles.main}>
                <div className={styles.container}>
                    <Outlet/>
                </div>
            </main>
            <Footer/>
        </div>
    )
}
export default DefaultLayout;