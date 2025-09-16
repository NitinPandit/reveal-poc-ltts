import { redirect } from 'react-router-dom';
import Home from './home/home';
import LttsBI from './ltts-bi/ltts-bi';
import { routes as lttsBIRoute } from './ltts-bi/ltts-bi-routes';

export const routes = [
  { index: true, loader: () => redirect('home') },
  { path: 'home', element: <Home />, text: 'home' },
  { path: 'ltts-bi', element: <LttsBI />, text: 'LttsBI', children: lttsBIRoute }
];
