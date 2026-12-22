import css from 'dom-helpers/css';
import listen from 'dom-helpers/listen';

function parseDuration(
  node: HTMLElement,
  property: 'transitionDuration' | 'transitionDelay',
) {
  const str = css(node, property) || '';
  const mult = str.indexOf('ms') === -1 ? 1000 : 1;
  return parseFloat(str) * mult;
}

export default function transitionEndListener(
  element: HTMLElement,
  handler: () => void,
) {
  const duration = parseDuration(element, 'transitionDuration');
  const delay = parseDuration(element, 'transitionDelay');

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
