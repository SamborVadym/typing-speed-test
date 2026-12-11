import { formatTime } from '../../src/utils/format';

describe('formatTime', () => {
  it('shows hours and minutes', () => {
    const timestamp = new Date(2026, 0, 1, 9, 5).getTime();
    expect(formatTime(timestamp)).toMatch(/09.05|9.05/);
  });
});
