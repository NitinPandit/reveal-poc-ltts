import { RvRevealView } from 'reveal-sdk-wrappers-react';
import { RevealViewOptions } from 'reveal-sdk-wrappers';
import styles from './dashboard-catalog.module.css';
import createClassTransformer from '../../style-utils';
import '/src/app/base-view-styles.css';
import { IgrCombo } from 'igniteui-react';
import { useState } from 'react';
import { useGetDashboards } from '../../hooks/dashboards-hook';

export default function DashboardCatalog() {
  const classes = createClassTransformer(styles);
  const { dashboards: DashboardNames } = useGetDashboards();

  const options: RevealViewOptions = {
    visualizations: {
      menu: {
        copy: false,
        duplicate: false
      }
    }
  };




  const [selectedDashboardName, setSelectedDashboardName] = useState<string | undefined>();
  // import environment variables from process.env instead of importing .env file directly
  // import environment variables from import.meta.env for Vite compatibility
  const revealServerURL = import.meta.env.VITE_REVEAL_SERVER_URL as string;
  const apiServerURL = import.meta.env.VITE_API_SERVER_URL as string;

  $.ig.RevealSdkSettings.setBaseUrl(revealServerURL);
  setRevealTheme();

  function setRevealTheme() {

    console.log(DashboardNames);

    const style = window.getComputedStyle(document.body);
    const theme = new $.ig.RevealTheme();
    theme.regularFont = style.getPropertyValue('--ig-font-family')?.trim() || 'sans-serif';
    theme.mediumFont = theme.regularFont;
    theme.boldFont = theme.regularFont;

    const color = style.getPropertyValue('--ig-surface-500').trim() || '#fff';
    const [r, g, b] = [1, 3, 5].map(i => parseInt(color.substring(i, i + 2), 16));
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    theme.isDark = brightness < 128;
    theme.fontColor = theme.isDark ? 'white' : 'black';
    theme.dashboardBackgroundColor = style.getPropertyValue('--ig-gray-100').trim();
    theme.visualizationBackgroundColor = style.getPropertyValue('--ig-surface-500').trim();

    $.ig.RevealSdkSettings.theme = theme;
  }

  return (
    <>
      <div className={classes("row-layout dashboard-catalog-container")}>
        <div className={classes("column-layout group")}>
          <IgrCombo outlined={true} data={DashboardNames} label="Select Dashboard Name" singleSelect={true} onChange={(e) => setSelectedDashboardName(e.detail.newValue[0])} className={classes("single-select-combo")}></IgrCombo>
          <div className={classes("group_1")}>
            <RvRevealView options={options} dashboard={selectedDashboardName ?? ""}></RvRevealView>
          </div>
        </div>
      </div>
    </>
  );
}
