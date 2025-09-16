import { expect, test, vi } from 'vitest';
import { render } from '@testing-library/react';
import Datasources from './datasources';
import 'element-internals-polyfill';

// Mock API response
const mockResponse = {
  json: () => new Promise((resolve) => resolve({}))
};
global.fetch = vi.fn().mockResolvedValue(mockResponse);

test('renders Datasources component', () => {
  const wrapper = render(<Datasources />);
  expect(wrapper).toBeTruthy();
});