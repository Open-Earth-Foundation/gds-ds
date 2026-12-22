import { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { join, useCurrentStepInView } from '../../utils';
import styles from './Steps.module.css';

export type StepProgress = 'not-started' | 'in-progress' | 'editing' | 'saved' | 'complete';

export interface StepsProps extends ComponentPropsWithoutRef<'nav'> {
  /** `Steps.Step` elements, in the order of the workflow. One of them is `current`. */
  children: ReactNode;
}

export interface StepProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  /** The label: the name of the page. One line; it is cut with an ellipsis when the step is narrow. */
  children: ReactNode;
  /** The status line under the label, in a few words: "Complete", "2 of 4 sections". Shown in capitals. */
  status?: ReactNode;
  /** The page the user is on. The step takes the colour of the pane below and joins it. */
  current?: boolean;
  /**
   * How far the page is. It draws the line at the bottom: `not-started` the thin line, `in-progress`
   * the share in `value`, `complete` and `saved` the full line. `editing` draws no line and shows the
   * attention dot. Without it the step has no line.
   */
  progress?: StepProgress;
  /** The share done, 0 to 100, when `progress` is `in-progress`. */
  value?: number;
  /**
   * Shows the attention dot: this step needs the user. `true` names it "Needs attention" for
   * assistive technology; a string is the name to use instead.
   */
  signal?: boolean | string;
  /** Renders the step as another element, for example a router link. It receives the props and the content. */
  render?: useRender.RenderProp;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * Anatomy: root (nav) > list (ol) > item (li)* > step (a) > row(label, signal?) + meta(signal?, status) + progress(done?, rest?).
 * The steps of a workflow are pages, so this is navigation: links in a list, the current one with aria-current="step".
 */
function StepsRoot({ className, children, ...rest }: StepsProps) {
  const list = useCurrentStepInView<HTMLOListElement>();
  return (
    <nav {...rest} className={join(styles.root, className)}>
      <ol ref={list} className={styles.list}>
        {children}
      </ol>
    </nav>
  );
}

/**
 * Props as data attributes on the step: data-current, data-progress, data-signal.
 * Hover and focus are CSS. The dot sits after the label on a default step and before the status on the current one.
 */
function Step({
  children,
  status,
  current = false,
  progress,
  value = 50,
  signal = false,
  render,
  className,
  ...rest
}: StepProps) {
  const share = progress === 'in-progress' ? clamp(value) : 0;
  const full = progress === 'complete' || progress === 'saved' || share === 100;
  const done = full || share > 0;
  const hasRest = progress === 'not-started' || (progress === 'in-progress' && !full);
  const hasDot = Boolean(signal) || progress === 'editing';
  const dotName = typeof signal === 'string' ? signal : signal ? 'Needs attention' : undefined;
  const dot = hasDot && (
    <span
      className={styles.signal}
      {...(dotName ? { role: 'img', 'aria-label': dotName } : { 'aria-hidden': true })}
    />
  );

  const step = useRender({
    render,
    defaultTagName: 'a',
    props: {
      ...rest,
      className: join(styles.step, className),
      'aria-current': current ? 'step' : undefined,
      'data-current': current ? '' : undefined,
      'data-progress': progress,
      'data-signal': hasDot ? '' : undefined,
      children: (
        <>
          <span className={styles.row}>
            <span className={styles.label}>{children}</span>
            {!current && dot}
          </span>
          {(status !== undefined || (current && hasDot)) && (
            <span className={styles.meta}>
              {current && dot}
              {status !== undefined && <span className={styles.status}>{status}</span>}
            </span>
          )}
          {(done || hasRest) && (
            <span className={styles.progress} aria-hidden>
              {done && (
                <span className={styles.done} style={{ width: full ? '100%' : `${share}%` }} />
              )}
              {hasRest && <span className={styles.rest} />}
            </span>
          )}
        </>
      ),
    },
  });

  return <li className={styles.item}>{step}</li>;
}

export const Steps = Object.assign(StepsRoot, { Step });
