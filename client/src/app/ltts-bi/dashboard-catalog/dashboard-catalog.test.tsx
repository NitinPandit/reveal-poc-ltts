import { expect, test } from 'vitest';
import { render } from '@testing-library/react';
import DashboardCatalog from './dashboard-catalog';
import 'element-internals-polyfill';

test('renders DashboardCatalog component', () => {
  const wrapper = render(<DashboardCatalog />);
  expect(wrapper).toBeTruthy();
});