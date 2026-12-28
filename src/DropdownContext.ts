import * as React from 'react';
import type { AlignType } from './types.js';

export type DropDirection =
  'up' | 'up-centered' | 'start' | 'end' | 'down' | 'down-centered';

export type DropdownContextValue = {
  align?: AlignType;
  drop?: DropDirection;
  isRTL?: boolean;
  toggleRef?: React.RefObject<HTMLElement | null>;
};

const DropdownContext = React.createContext<DropdownContextValue>({});
DropdownContext.displayName = 'DropdownContext';

export default DropdownContext;
