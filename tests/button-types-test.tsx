import * as React from 'react';
import Button from '../src/Button';

const anchorRef = React.createRef<HTMLAnchorElement>();
const buttonRef = React.createRef<HTMLButtonElement>();

<Button href="/file" download />;
<Button
  href="/file"
  download="report.pdf"
  ref={anchorRef}
  variant="link"
  disabled
/>;
<Button target="_blank" ref={anchorRef} />;
<Button rel="external" ref={anchorRef} />;
<Button
  href="/login"
  onClick={(event) => {
    event.currentTarget.href.toLowerCase();
    // @ts-expect-error Anchors do not have a disabled property.
    event.currentTarget.disabled = true;
  }}
/>;
<Button as="a" onClick={(event) => event.currentTarget.href} />;
<Button
  ref={buttonRef}
  onClick={(event) => {
    event.currentTarget.disabled = true;
    // @ts-expect-error The default element is a button.
    event.currentTarget.href.toLowerCase();
  }}
/>;
<Button as="button" href="/file" ref={buttonRef} type="submit" />;
// @ts-expect-error A button without an anchor prop does not support download.
<Button download />;
// @ts-expect-error An explicit button overrides the implicit anchor.
<Button as="button" href="/file" download />;
