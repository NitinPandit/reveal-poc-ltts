import { redirect } from 'react-router-dom';
import DashboardStudio from './dashboard-studio/dashboard-studio';
import Datasources from './datasources/datasources';
import DashboardCatalog from './dashboard-catalog/dashboard-catalog';

export const routes = [
  { index: true, loader: () => redirect('dashboard-studio') },
  { path: 'dashboard-studio', element: <DashboardStudio />, text: 'DashboardStudio' },
  { path: 'datasources', element: <Datasources />, text: 'datasources' },
  { path: 'dashboard-catalog', element: <DashboardCatalog />, text: 'dashboardCatalog' }
];
