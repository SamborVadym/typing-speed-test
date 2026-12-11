import { render } from '@testing-library/react';
import { useShake } from '../../src/hooks/useShake';

const Box = ({ count }: { count: number }) => {
  const ref = useShake(count);
  return <div ref={ref} data-testid="box" />;
};

const mockMotion = (reduced: boolean) => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: reduced });
};

describe('useShake', () => {
  const animate = jest.fn();

  beforeEach(() => {
    animate.mockClear();
    HTMLElement.prototype.animate = animate;
    mockMotion(false);
  });

  it('shakes only when the count goes up', () => {
    const { rerender } = render(<Box count={0} />);
    expect(animate).not.toHaveBeenCalled();

    rerender(<Box count={1} />);
    expect(animate).toHaveBeenCalledTimes(1);

    rerender(<Box count={1} />);
    rerender(<Box count={0} />);
    expect(animate).toHaveBeenCalledTimes(1);
  });

  it('does not shake when the system asks for less motion', () => {
    mockMotion(true);
    const { rerender } = render(<Box count={0} />);
    rerender(<Box count={1} />);

    expect(animate).not.toHaveBeenCalled();
  });

  it('does nothing where animate is not supported', () => {
    // @ts-expect-error jsdom has no animate, which is what is tested here
    delete HTMLElement.prototype.animate;
    const { rerender } = render(<Box count={0} />);

    expect(() => rerender(<Box count={1} />)).not.toThrow();
  });
});
