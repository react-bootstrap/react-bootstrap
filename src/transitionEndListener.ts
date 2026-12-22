import listen from 'dom-helpers/listen';

export function parseDuration(
  node: HTMLElement,
  property: 'transition-duration' | 'transition-delay',
) {
  const str = getComputedStyle(node).getPropertyValue(property);
  const mult = str.indexOf('ms') === -1 ? 1000 : 1;
  return parseFloat(str) * mult;
}

export default function transitionEndListener(
  element: HTMLElement,
  handler: () => void,
) {
  const duration = parseDuration(element, 'transition-duration');
  const delay = parseDuration(element, 'transition-delay');

  const finish = () => {
    clearTimeout(fallback);
    remove();
    handler();
  };
  const remove = listen(element, 'transitionend', (e) => {
    if (e.target === element) finish();
  });
  const fallback = setTimeout(finish, duration + delay + 5);
}
