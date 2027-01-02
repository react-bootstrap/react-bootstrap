import clsx from 'clsx';
import useDebouncedCallback from '@restart/hooks/useDebouncedCallback';
import useEventCallback from '@restart/hooks/useEventCallback';
import useEventListener from '@restart/hooks/useEventListener';
import useMergedRefs from '@restart/hooks/useMergedRefs';
import * as React from 'react';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import BaseModal, { type ModalHandle } from '@restart/ui/Modal';
import Fade from './Fade.js';
import OffcanvasBody from './OffcanvasBody.js';
import OffcanvasToggling from './OffcanvasToggling.js';
import ModalContext from './ModalContext.js';
import OffcanvasHeader from './OffcanvasHeader.js';
import OffcanvasTitle from './OffcanvasTitle.js';
import { useBootstrapPrefix } from './ThemeProvider.js';
import BootstrapModalManager, {
  getSharedManager,
} from './BootstrapModalManager.js';
import type { BaseModalProps, LiteralUnion } from './types.js';

export type OffcanvasPlacement = 'start' | 'end' | 'top' | 'bottom';

export interface OffcanvasProps extends BaseModalProps {
  /**
   * @default 'offcanvas'
   */
  bsPrefix?: string | undefined;

  /**
   * Add an optional extra class name to .offcanvas-backdrop.
   */
  backdropClassName?: string | undefined;

  /**
   * Allow body scrolling while offcanvas is open.
   */
  scroll?: boolean | undefined;

  /**
   * Which side of the viewport the offcanvas will appear from.
   */
  placement?: OffcanvasPlacement | undefined;

  /**
   * Hide content outside the viewport from a specified breakpoint and down.
   */
  responsive?:
    LiteralUnion<'sm' | 'md' | 'lg' | 'xl' | 'xxl', string> | undefined;

  [other: string]: any;
}

function DialogTransition(props) {
  return <OffcanvasToggling {...props} />;
}

function BackdropTransition(props) {
  return <Fade {...props} />;
}

const Offcanvas = React.forwardRef<ModalHandle, OffcanvasProps>(
  (
    {
      bsPrefix,
      className,
      children,
      'aria-labelledby': ariaLabelledby,
      placement = 'start',
      responsive,

      /* BaseModal props */

      show = false,
      backdrop = true,
      keyboard = true,
      scroll = false,
      onEscapeKeyDown,
      onShow,
      onHide,
      container,
      autoFocus = true,
      enforceFocus = true,
      restoreFocus = true,
      restoreFocusOptions,
      onEntered,
      onExit,
      onExiting,
      onEnter,
      onEntering,
      onExited,
      backdropClassName,
      manager: propsManager,
      ...props
    },
    ref,
  ) => {
    const offcanvasRef = useRef<HTMLElement>(null);
    const modalRef = useRef<ModalHandle>(null);
    const mergedRef = useMergedRefs(ref as any, modalRef);
    const modalManager = useRef<BootstrapModalManager>(null);
    bsPrefix = useBootstrapPrefix(bsPrefix, 'offcanvas');
    const handleHide = useEventCallback(onHide);

    const debouncedResizeHandler = useDebouncedCallback(() => {
      if (
        show &&
        responsive &&
        offcanvasRef.current &&
        getComputedStyle(offcanvasRef.current).position !== 'fixed'
      ) {
        handleHide();
      }
    }, 300);

    const getWindowTarget = useCallback(() => window, []);

    useEventListener(getWindowTarget, 'resize', debouncedResizeHandler);

    const modalContext = useMemo(
      () => ({
        onHide: handleHide,
      }),
      [handleHide],
    );

    function getModalManager() {
      if (propsManager) return propsManager;
      if (scroll) {
        // Have to use a different modal manager since the shared
        // one handles overflow.
        if (!modalManager.current)
          modalManager.current = new BootstrapModalManager({
            handleContainerOverflow: false,
          });
        return modalManager.current;
      }

      return getSharedManager();
    }

    const manager = getModalManager();
    const prevManagerRef = useRef(manager);

    // Only the manager that the modal was added to can remove it again, so move
    // the modal when `scroll` changes the manager of an open offcanvas.
    useEffect(() => {
      const prevManager = prevManagerRef.current;
      const modal = modalRef.current;
      prevManagerRef.current = manager;

      if (
        manager !== prevManager &&
        modal &&
        prevManager.modals.includes(modal)
      ) {
        prevManager.remove(modal);
        manager.add(modal);
      }
    }, [manager]);

    const handleEnter = (node, ...args) => {
      if (node) node.style.visibility = 'visible';
      onEnter?.(node, ...args);
    };

    const handleExited = (node, ...args) => {
      if (node) node.style.visibility = '';
      onExited?.(...args);
    };

    const renderBackdrop = useCallback(
      (backdropProps) => (
        <div
          {...backdropProps}
          className={clsx(`${bsPrefix}-backdrop`, backdropClassName)}
        />
      ),
      [backdropClassName, bsPrefix],
    );

    const renderDialog = (dialogProps) => (
      <div
        {...dialogProps}
        {...props}
        className={clsx(
          className,
          responsive ? `${bsPrefix}-${responsive}` : bsPrefix,
          `${bsPrefix}-${placement}`,
        )}
        aria-labelledby={ariaLabelledby}
        ref={offcanvasRef}
      >
        {children}
      </div>
    );

    return (
      <ModalContext.Provider value={modalContext}>
        <BaseModal
          show={show}
          ref={mergedRef}
          backdrop={backdrop}
          container={container}
          keyboard={keyboard}
          autoFocus={autoFocus}
          enforceFocus={enforceFocus && !scroll}
          restoreFocus={restoreFocus}
          restoreFocusOptions={restoreFocusOptions}
          onEscapeKeyDown={onEscapeKeyDown}
          onShow={onShow}
          onHide={handleHide}
          onEnter={handleEnter}
          onEntering={onEntering}
          onEntered={onEntered}
          onExit={onExit}
          onExiting={onExiting}
          onExited={handleExited}
          manager={manager}
          transition={DialogTransition}
          backdropTransition={BackdropTransition}
          renderBackdrop={renderBackdrop}
          renderDialog={renderDialog}
          mountDialogOnEnter={false}
          unmountDialogOnExit={false}
          portal={false}
        />
      </ModalContext.Provider>
    );
  },
);

Offcanvas.displayName = 'Offcanvas';

export default Object.assign(Offcanvas, {
  Body: OffcanvasBody,
  Header: OffcanvasHeader,
  Title: OffcanvasTitle,
});
