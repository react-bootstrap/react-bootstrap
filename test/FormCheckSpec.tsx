import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import FormCheck from '../src/FormCheck';
import FormControl from '../src/FormControl';
import FormGroup from '../src/FormGroup';
import Switch from '../src/Switch';

describe('<FormCheck>', () => {
  it('should render correctly', () => {
    const { container } = render(
      <FormCheck
        id="foo"
        name="foo"
        value="foo"
        defaultChecked
        label="My label"
        className="my-checkbox"
        data-testid="test-id"
      />,
    );

    const element = screen.getByTestId('test-id');

    expect(element.parentElement!.classList).toHaveLength(2);
    expect(element.parentElement!.classList).toContain('form-check');
    expect(element.parentElement!.classList).toContain('my-checkbox');

    expect(element.id).toEqual('foo');
    expect(element.classList).toHaveLength(1);
    expect(element.classList).toContain('form-check-input');
    expect(element.getAttribute('name')).toEqual('foo');
    expect(element.getAttribute('type')).toEqual('checkbox');
    expect(element.getAttribute('value')).toEqual('foo');
    expect(element.getAttribute('checked')).toEqual('');

    const labels = container.getElementsByTagName('label');
    expect(labels).toHaveLength(1);
    const label = labels[0];
    expect(label.classList).toHaveLength(1);
    expect(label.classList).toContain('form-check-label');
    expect(label.getAttribute('for')).toEqual('foo');
    expect(label.innerText).toEqual('My label');
  });

  it('should render radio correctly', () => {
    const { container } = render(
      <FormCheck
        id="foo"
        name="foo"
        value="foo"
        type="radio"
        defaultChecked
        className="my-radio"
        label="My label"
        data-testid="test-id"
      />,
    );

    const element = screen.getByTestId('test-id');

    expect(element.parentElement!.classList).toHaveLength(2);
    expect(element.parentElement!.classList).toContain('form-check');
    expect(element.parentElement!.classList).toContain('my-radio');

    expect(element.id).toEqual('foo');
    expect(element.classList).toHaveLength(1);
    expect(element.classList).toContain('form-check-input');
    expect(element.getAttribute('name')).toEqual('foo');
    expect(element.getAttribute('type')).toEqual('radio');
    expect(element.getAttribute('value')).toEqual('foo');
    expect(element.getAttribute('checked')).toEqual('');

    const labels = container.getElementsByTagName('label');
    expect(labels).toHaveLength(1);
    const label = labels[0];
    expect(label.classList).toHaveLength(1);
    expect(label.classList).toContain('form-check-label');
    expect(label.getAttribute('for')).toEqual('foo');
    expect(label.innerText).toEqual('My label');
  });

  it('should support inline', () => {
    const {
      container: { firstElementChild: element },
    } = render(<FormCheck inline label="My label" />);

    expect(element!.classList).toHaveLength(2);
    expect(element!.classList).toContain('form-check-inline');
  });

  it('should support in reverse', () => {
    const {
      container: { firstElementChild: element },
    } = render(<FormCheck reverse label="My label" />);

    expect(element!.classList).toHaveLength(2);
    expect(element!.classList).toContain('form-check-reverse');
  });

  it('should support isValid', () => {
    render(<FormCheck isValid data-testid="test-id" />);

    const element = screen.getByTestId('test-id');
    expect(element!.classList).toHaveLength(2);
    expect(element.classList).toContain('is-valid');
  });

  it('should support isInvalid', () => {
    render(<FormCheck isInvalid data-testid="test-id" />);

    const element = screen.getByTestId('test-id');
    expect(element!.classList).toHaveLength(2);
    expect(element.classList).toContain('is-invalid');
  });

  it('should support ref forwarding', () => {
    let input;
    class Container extends React.Component {
      render() {
        return (
          <FormCheck
            ref={(ref) => {
              input = ref;
            }}
          />
        );
      }
    }

    render(<Container />);
    expect(input.tagName).toEqual('INPUT');
  });

  it('should not render bsPrefix if no label is specified', () => {
    const { container } = render(
      <FormCheck id="foo" name="foo" value="foo" type="radio" />,
    );

    expect(container.getElementsByClassName('form-check')).toHaveLength(0);
  });

  it('should support type switch', () => {
    const { container } = render(
      <FormCheck
        type="switch"
        label="My label"
        id="switch-id"
        data-testid="test-id"
      />,
    );

    const element = screen.getByTestId('test-id');

    expect(element.parentElement!.classList).toHaveLength(2);
    expect(element.parentElement!.classList).toContain('form-check');
    expect(element.parentElement!.classList).toContain('form-switch');

    expect(element.id).toEqual('switch-id');
    expect(element.classList).toHaveLength(1);
    expect(element.classList).toContain('form-check-input');
    expect(element.id).toEqual('switch-id');
    expect(element.getAttribute('type')).toEqual('checkbox');

    const labels = container.getElementsByTagName('label');
    expect(labels).toHaveLength(1);
    const label = labels[0];
    expect(label.classList).toHaveLength(1);
    expect(label.classList).toContain('form-check-label');
    expect(label.getAttribute('for')).toEqual('switch-id');
    expect(label.innerText).toEqual('My label');
  });

  it('should support Switch', () => {
    const { container } = render(
      <Switch label="My label" id="switch-id" data-testid="test-id" />,
    );

    const element = screen.getByTestId('test-id');

    expect(element.parentElement!.classList).toHaveLength(2);
    expect(element.parentElement!.classList).toContain('form-check');
    expect(element.parentElement!.classList).toContain('form-switch');

    expect(element.id).toEqual('switch-id');
    expect(element.classList).toHaveLength(1);
    expect(element.classList).toContain('form-check-input');
    expect(element.id).toEqual('switch-id');
    expect(element.getAttribute('type')).toEqual('checkbox');

    const labels = container.getElementsByTagName('label');
    expect(labels).toHaveLength(1);
    const label = labels[0];
    expect(label.classList).toHaveLength(1);
    expect(label.classList).toContain('form-check-label');
    expect(label.getAttribute('for')).toEqual('switch-id');
    expect(label.innerText).toEqual('My label');
  });

  (['checkbox', 'radio', 'switch'] as const).forEach((type) => {
    it(`should associate the label with a ${type} that has no id`, () => {
      const onChange = vi.fn();
      render(
        <>
          <FormCheck type={type} label="First" onChange={onChange} />
          <FormCheck type={type} label="Second" />
        </>,
      );

      const first = screen.getByLabelText<HTMLInputElement>('First');
      const second = screen.getByLabelText<HTMLInputElement>('Second');
      expect(first.id).not.toEqual(second.id);

      fireEvent.click(screen.getByText('First'));

      expect(onChange).toHaveBeenCalledOnce();
      expect(first.checked).toEqual(true);
      expect(second.checked).toEqual(false);
    });
  });

  it('should keep the same generated id between renders', () => {
    const { rerender } = render(<FormCheck label="My label" />);
    const { id } = screen.getByLabelText('My label');

    rerender(<FormCheck label="My label" isInvalid />);

    expect(id).not.toEqual('');
    expect(screen.getByLabelText('My label').id).toEqual(id);
  });

  it('should prefer controlId over a generated id', () => {
    render(
      <FormGroup controlId="group-id">
        <FormCheck label="My label" />
      </FormGroup>,
    );

    expect(screen.getByLabelText('My label').id).toEqual('group-id');
  });

  it('should not generate an id without a label', () => {
    render(<FormCheck data-testid="test-id" />);

    expect(screen.getByTestId('test-id').hasAttribute('id')).toEqual(false);
  });

  it('should not pass a generated id to controls inside the label', () => {
    render(
      <FormCheck
        data-testid="test-id"
        label={
          <>
            Other <FormControl data-testid="nested" />
          </>
        }
      />,
    );

    expect(screen.getByTestId('test-id').id).not.toEqual('');
    expect(screen.getByTestId('nested').hasAttribute('id')).toEqual(false);
  });

  it('should not generate an id for custom children', () => {
    render(
      <FormCheck>
        <FormCheck.Label>
          <FormCheck.Input /> My label
        </FormCheck.Label>
      </FormCheck>,
    );

    const input = screen.getByLabelText<HTMLInputElement>('My label');
    expect(input.hasAttribute('id')).toEqual(false);

    fireEvent.click(screen.getByText('My label'));

    expect(input.checked).toEqual(true);
  });

  it('should support "as"', () => {
    const Surrogate = ({ className = '', ...rest }) => (
      <input className={`extraClass ${className}'`} {...rest} />
    );
    render(<FormCheck as={Surrogate} data-testid="test-id" />);

    const element = screen.getByTestId('test-id');
    expect(element.classList).toHaveLength(2);
    expect(element.classList).toContain('extraClass');
  });

  it('Should render valid feedback properly', () => {
    const { container } = render(
      <FormCheck label="My label" feedbackType="valid" feedback="test" />,
    );

    const feedbacks = container.getElementsByClassName('valid-feedback');
    expect(feedbacks).toHaveLength(1);
    expect(feedbacks[0].textContent!).toEqual('test');
  });

  it('Should render invalid feedback properly', () => {
    const { container } = render(
      <FormCheck label="My label" feedbackType="invalid" feedback="test" />,
    );

    const feedbacks = container.getElementsByClassName('invalid-feedback');
    expect(feedbacks).toHaveLength(1);
    expect(feedbacks[0].textContent).toEqual('test');
  });

  it('Should render valid feedback tooltip properly', () => {
    const { container } = render(
      <FormCheck
        label="My label"
        feedbackType="valid"
        feedback="test"
        feedbackTooltip
      />,
    );

    const feedbacks = container.getElementsByClassName('valid-tooltip');
    expect(feedbacks).toHaveLength(1);
    expect(feedbacks[0].textContent).toEqual('test');
  });

  it('Should render invalid feedback tooltip properly', () => {
    const { container } = render(
      <FormCheck
        label="My label"
        feedbackType="invalid"
        feedback="test"
        feedbackTooltip
      />,
    );

    const feedbacks = container.getElementsByClassName('invalid-tooltip');
    expect(feedbacks).toHaveLength(1);
    expect(feedbacks[0].textContent).toEqual('test');
  });
});
