import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { render } from '@testing-library/react';
import { injectCss } from './helpers';
import Fade from '../src/Fade';
import transitionEndListener, {
  parseDuration,
} from '../src/transitionEndListener';

describe('transitionEndListener', () => {
  beforeEach(() => {
    injectCss(`
      .test-transition {
        transition-duration: 0.15s;
        transition-delay: 1s;
      }
    `);
  });

  afterEach(() => {
    injectCss.reset();
  });

  it('should render the Fade component', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Fade in>
        <div ref={ref} className="test-transition">
          test
        </div>
      </Fade>,
    );
    expect(ref.current).toBeDefined();
    expect(parseDuration(ref.current!, 'transition-duration')).toEqual(150);
    expect(parseDuration(ref.current!, 'transition-delay')).toEqual(1000);
  });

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
