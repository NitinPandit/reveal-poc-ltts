import styles from './home.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function Home() {
  const classes = createClassTransformer(styles);

  return (
    <>
      <div className={classes("row-layout home-container")}>
        <img src="/src/assets/Ltts%20slider1.png" className={classes("image")} />
      </div>
    </>
  );
}
