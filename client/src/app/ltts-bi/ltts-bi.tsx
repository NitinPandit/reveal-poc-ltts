import { IgrIconButton, IgrNavbar, IgrNavDrawer, IgrNavDrawerItem, IgrRipple } from 'igniteui-react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import styles from './ltts-bi.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function LttsBI() {
  const classes = createClassTransformer(styles);
  const navigate = useNavigate();
  const navDrawer = useRef<IgrNavDrawer>(null);

  return (
    <>
      <div className={classes("row-layout ltts-bi-container")}>
        <div className={classes("column-layout group")}>
          <IgrNavbar className={classes("navbar")}>
            <div style={{ display: 'contents' }} slot="start" onClick={() => navDrawer?.current?.toggle()}>
              <IgrIconButton variant="flat">
                <span className={classes("material-icons")}>
                  <span>menu</span>
                </span>
                <IgrRipple></IgrRipple>
              </IgrIconButton>
            </div>
            <div className={classes("row-layout group_1")}>
              <h6 className={classes("h6")}>
                <span>LTTS BI Powered Dashboards</span>
              </h6>
            </div>
            <div style={{ display: 'contents' }} slot="end">
              <IgrIconButton variant="flat">
                <span className={classes("material-icons")}>
                  <span>search</span>
                </span>
                <IgrRipple></IgrRipple>
              </IgrIconButton>
            </div>
            <div style={{ display: 'contents' }} slot="end">
              <IgrIconButton variant="flat">
                <span className={classes("material-icons")}>
                  <span>favorite</span>
                </span>
                <IgrRipple></IgrRipple>
              </IgrIconButton>
            </div>
            <div style={{ display: 'contents' }} slot="end">
              <IgrIconButton variant="flat">
                <span className={classes("material-icons")}>
                  <span>more_vert</span>
                </span>
                <IgrRipple></IgrRipple>
              </IgrIconButton>
            </div>
          </IgrNavbar>
          <div className={classes("row-layout group_2")}>
            <IgrNavDrawer position="relative" ref={navDrawer} className={classes("nav-drawer")}>
              {/* <div style={{ display: 'contents' }} onClick={() => navigate(`/ltts-bi/datasources`)}>
                <IgrNavDrawerItem>
                  <span slot="icon">
                    <span className={classes("material-icons icon")}>
                      <span>data_object</span>
                    </span>
                    <IgrRipple></IgrRipple>
                  </span>
                  <div slot="content">Manage Data Sources</div>
                </IgrNavDrawerItem>
              </div> */}
              <div style={{ display: 'contents' }} onClick={() => navigate(`/ltts-bi/dashboard-catalog`)}>
                <IgrNavDrawerItem>
                  <span slot="icon">
                    <span className={classes("material-icons icon")}>
                      <span>dashboard</span>
                    </span>
                    <IgrRipple></IgrRipple>
                  </span>
                  <div slot="content">Dashboard Catalog</div>
                </IgrNavDrawerItem>
              </div>
              <div style={{ display: 'contents' }} onClick={() => navigate(`/ltts-bi/dashboard-studio`)}>
                <IgrNavDrawerItem>
                  <span slot="icon">
                    <span className={classes("material-icons icon")}>
                      <span>dashboard_customize</span>
                    </span>
                    <IgrRipple></IgrRipple>
                  </span>
                  <div slot="content">Create Dashboard </div>
                </IgrNavDrawerItem>
              </div>
            </IgrNavDrawer>
            <div className={classes("view-container")}>
              <Outlet></Outlet>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
