import { expect, test } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import LttsBI from './ltts-bi';
import 'element-internals-polyfill';

test('renders LttsBI component', () => {
  const wrapper = render(<LttsBI />, { wrapper: MemoryRouter });
  expect(wrapper).toBeTruthy();
});