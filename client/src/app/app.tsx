import { IgrButton, IgrRipple } from 'igniteui-react';
import { Outlet, useNavigate } from 'react-router-dom';
import styles from './app.module.css';
import createClassTransformer from './style-utils';
import '/src/app/base-view-styles.css';

export default function App() {
  const classes = createClassTransformer(styles);
  const navigate = useNavigate();

  return (
    <>
      <div className={classes("row-layout master-view-container")}>
        <div className={classes("column-layout group")}>
          <div className={classes("row-layout group_1")}>
            <img src="/src/assets/Ltts%20logo.png" onClick={() => navigate(`/home`)} className={classes("image")} />
            <div className={classes("row-layout group_2")}>
              <IgrButton variant="flat" type="button" onClick={() => navigate(`/ltts-bi`)} className={classes("button")}>
                <span>Dashboards</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
              <IgrButton variant="flat" type="button" className={classes("button")}>
                <span className={classes("material-icons")}>
                  <span>keyboard_arrow_down</span>
                </span>
                <span>Industry</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
              <IgrButton variant="flat" type="button" className={classes("button")}>
                <span className={classes("material-icons")}>
                  <span>keyboard_arrow_down</span>
                </span>
                <span>Services</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
              <IgrButton variant="flat" type="button" className={classes("button")}>
                <span className={classes("material-icons")}>
                  <span>keyboard_arrow_down</span>
                </span>
                <span>Insights</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
            </div>
            <div className={classes("row-layout group_3")}>
              <IgrButton variant="outlined" type="button" className={classes("button")}>
                <span className={classes("material-icons")}>
                  <span>keyboard_arrow_down</span>
                </span>
                <span>IN</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
              <IgrButton type="button" className={classes("button")}>
                <span>Contact</span>
                <IgrRipple></IgrRipple>
              </IgrButton>
            </div>
          </div>
          <div className={classes("row-layout group")}>
            <div className={classes("view-container")}>
              <Outlet></Outlet>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
