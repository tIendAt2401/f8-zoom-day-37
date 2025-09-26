import { useEffect, useState } from "react";
import DEFAULT_AVATAR from "../../assets/images/avatar.png";
import styles from "./Profile.module.scss";
function Profile() {
  const [previewUrl, setPreviewUrl] = useState(null);
  const handleChange = (e) => {
    const image = e.target.files[0];
    const previewUrl = URL.createObjectURL(image);
    setPreviewUrl(previewUrl);
  };
  useEffect(() => {
    return () => URL.revokeObjectURL(previewUrl);
  });
  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <div className={styles.topRow}>
          <label className={styles.avatarWrap}>
            <input
              type="file"
              hidden
              onChange={handleChange}
              accept="image/*"
            />
            <img className={styles.avatarImg} src={previewUrl || DEFAULT_AVATAR} alt="Avatar" />
          </label>
          <div className={styles.heading}>
            <span className={styles.role}>Lorem ipsum dolor sit amet.</span>
            <h1 className={styles.name}>Lorem, ipsum.</h1>
            <p className={styles.desc}>Lorem, ipsum.</p>
          </div>
        </div>
        <p className={styles.bio}>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sapiente id
          accusantium quo quisquam ipsa, tenetur excepturi optio facilis omnis
          eligendi provident, sint eaque repellat labore, reiciendis aliquid. Architecto cumque nam
          debitis dicta autem expedita modi, non ut voluptatibus placeat
          repellat impedit vel eaque soluta tempore!
        </p>
        <ul className={styles.listContact}>
            <li>
                <span className={styles.contact__icon}>✅</span>
                <span className={styles.contact__text}>Lorem ipsum dolor sit amet consectetur.</span>
            </li>
            <li>
                <span className={styles.contact__icon}>🎟️</span>
                <span className={styles.contact__text}>Lorem ipsum dolor sit amet consectetur.</span>
            </li>
            <li>
                <span className={styles.contact__icon}>⚠️</span>
                <span className={styles.contact__text}>Lorem ipsum dolor sit amet consectetur.</span>
            </li>
        </ul>
      </section>
    </div>
  );
}
export default Profile;
