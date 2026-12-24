import * as React from 'react';
import DropdownToggle from '../src/DropdownToggle.js';

const CustomInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => <input {...props} ref={ref} />);
CustomInput.displayName = 'CustomInput';

const inputRef = React.createRef<HTMLInputElement>();
const handleInputChange: React.ChangeEventHandler<HTMLInputElement> = (
  event,
) => {
  const value: string = event.target.value;
  void value;
};

<DropdownToggle as={CustomInput} ref={inputRef} onChange={handleInputChange} />;

<DropdownToggle
  onChange={(event) => {
    const disabled: boolean = event.currentTarget.disabled;
    void disabled;
  }}
/>;

<DropdownToggle as={CustomInput} data-testid="custom-toggle" />;
