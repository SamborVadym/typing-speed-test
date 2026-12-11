import { render } from '@testing-library/react';
import { useCaretScroll } from '../../src/hooks/useCaretScroll';

const Caret = ({ show }: { show: boolean }) => {
  const ref = useCaretScroll();
  return show ? <span ref={ref}>caret</span> : null;
};

describe('useCaretScroll', () => {
  it('scrolls the caret into view when it exists', () => {
    const scrollIntoView = jest.fn();
    Element.prototype.scrollIntoView = scrollIntoView;

    const { rerender } = render(<Caret show={false} />);
    expect(scrollIntoView).not.toHaveBeenCalled();

    rerender(<Caret show />);
    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
  });
});
