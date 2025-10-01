
import DataFetcher from '../../components/DataFetcher'
import styles from './RenderPropsDemo.module.scss'
import Loading from '../../components/Loading'
function RenderPropsDemo(){
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Render Props Demo</h1>
                <p className={styles.subTitle}>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eveniet, ad!
                </p>
            </div>
            <section className={styles.section}>
                <DataFetcher url={"https://jsonplaceholder.typicode.com/posts?_limit=5"}>
                    {
                        ({data, loading, error})=> {
                            if(loading){
                                return (
                                    <div className={styles.loading}>
                                        <Loading/>
                                    </div>
                                )
                            }
                            if(error) {
                                return (
                                    <div className={styles.error}>
                                        Error : {error}
                                    </div>
                                )
                            }
                            return (
                                <div className={styles.block}>
                                    <h3 className={styles.blockTitle}>
                                        Post
                                    </h3>
                                    <div className={styles.list}>
                                        {
                                            data.map((post) => (
                                                <div key={post.id} className={styles.item}>
                                                    {post.title}
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>
                            )
                        }
                    }
                </DataFetcher>
            </section>
            <section className={styles.section}>
                <DataFetcher url={"https://jsonplaceholder.typicode.com/users?_limit=5"}>
                    {
                        ({data, loading, error})=> {
                            console.log(data);
                            
                            if(loading){
                                return (
                                    <div className={styles.loading}>
                                        <Loading/>
                                    </div>
                                )
                            }
                            if(error) {
                                return (
                                    <div className={styles.error}>
                                        Error : {error}
                                    </div>
                                )
                            }
                            return (
                                <div className={styles.block}>
                                    <h3 className={styles.blockTitle}>
                                        User
                                    </h3>
                                    <div className={styles.list}>
                                        {
                                            data.map((post) => (
                                                <div key={post.id} className={styles.item}>
                                                    {post.name}
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div>
                            )
                        }
                    }
                </DataFetcher>
            </section>
        </div>
    )
}
export default RenderPropsDemo;