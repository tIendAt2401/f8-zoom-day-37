import withLoading from "../HOC/withLoading";
import styles from "./ProductList.module.scss";
function ProductList() {
  const products = ["iPhone", "Samsung", "Xiaomi"];
  return (
    <div className={styles.page}>
      <h3 className={styles.title}>Products</h3>
      <ul className={styles.list}>
        {products.map((product) => (
          <div key={product} className={styles.item}>
            {product}
          </div>
        ))}
      </ul>
    </div>
  );
}
const ProductListWithLoading = withLoading(ProductList);

export default ProductListWithLoading;
