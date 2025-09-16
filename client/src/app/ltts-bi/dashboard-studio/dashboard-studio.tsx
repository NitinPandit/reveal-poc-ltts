import { RvRevealView } from 'reveal-sdk-wrappers-react';
import { RevealViewOptions } from 'reveal-sdk-wrappers';
import styles from './dashboard-studio.module.css';
import createClassTransformer from '../../style-utils';
import '/src/app/base-view-styles.css';
import { useEffect } from 'react';
// import environment variables from process.env instead of importing .env file directly
// import environment variables from import.meta.env for Vite compatibility
const revealServerURL = import.meta.env.VITE_REVEAL_SERVER_URL as string;
const apiServerURL = import.meta.env.VITE_API_SERVER_URL as string;

declare let $: any;


export default function DashboardStudio() {
  const classes = createClassTransformer(styles);


  // Define the dashboard name to load
  const dashboardName = "Sales"; // Set this to your desired dashboard name or path

  $.ig.RevealSdkSettings.setBaseUrl(revealServerURL);
  setRevealTheme();

  function setRevealTheme() {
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
  useEffect(() => {
    var revealView = new $.ig.RevealView("#revealView");
    revealView.startInEditMode=true;

    revealView.onDataSourcesRequested = (callback:any) => {
    var postgresDataSource = new $.ig.RVPostgresDataSource();
    postgresDataSource.id = "PostgresDS";
    postgresDataSource.title = "My PostgreSQL";
    postgresDataSource.subtitle = "This is a PostgreSQL data source";

    callback(new $.ig.RevealDataSources([postgresDataSource], [], false));
};

//    $.ig.RVDashboard.loadDashboard(dashboardName, (dashboard:any) => {
//     revealView.dashboard = dashboard;
// });

  }, [])
  return (
    <div id="revealView" style={{ height: "100vh", width: "100%", position: "relative" }}></div>
  );
}
