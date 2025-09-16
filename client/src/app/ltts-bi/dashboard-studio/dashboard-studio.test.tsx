import { expect, test } from 'vitest';
import { render } from '@testing-library/react';
import DashboardStudio from './dashboard-studio';
import 'element-internals-polyfill';

test('renders DashboardStudio component', () => {
  const wrapper = render(<DashboardStudio />);
  expect(wrapper).toBeTruthy();
});