import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import transitionEndListener from '../src/transitionEndListener';

describe('transitionEndListener', () => {
  describe('when a transition interrupts another on the same element', () => {
    let element: HTMLDivElement;

    beforeEach(() => {
      vi.useFakeTimers();
      element = document.createElement('div');
      element.style.transitionDuration = '100ms';
      document.body.appendChild(element);
    });

    afterEach(() => {
      element.remove();
      vi.useRealTimers();
    });

    it('should not end early because of the interrupted transition', () => {
      const handler = vi.fn();

      transitionEndListener(element, vi.fn());
      vi.advanceTimersByTime(60);
      transitionEndListener(element, handler);

      vi.advanceTimersByTime(104);
      expect(handler).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);
      expect(handler).toHaveBeenCalledTimes(1);
    });
  });
});
