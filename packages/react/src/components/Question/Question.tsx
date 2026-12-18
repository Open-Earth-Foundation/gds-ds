import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { join } from '../../utils';
import { StatusIcon } from '../StatusIcon/StatusIcon';
import styles from './Question.module.css';

export type QuestionAnswer = 'choice' | 'text' | 'numbers' | 'file';
export type QuestionStatus = 'unanswered' | 'answered';
export type QuestionRequirement = 'required' | 'optional';

const STATUS_NAMES: Record<QuestionStatus, string> = {
  unanswered: 'Not answered',
  answered: 'Answered',
};

export interface QuestionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The question (Figma "Question"). It names the group, and so the control inside it. */
  question: ReactNode;
  /** Help under the question (Figma "Hint"). It describes the group. Shown when given. */
  hint?: ReactNode;
  /** The answer: one control, or the fields of a `numbers` answer. Always shown; a question does not collapse. */
  children: ReactNode;
  /**
   * The kind of answer, which sets how the answer is laid out. `choice` and `text`: one control at the
   * answer width. `numbers`: the fields share the row. `file`: the control keeps its own width.
   */
  answer?: QuestionAnswer;
  /** Whether the question has an answer. It picks the status icon: a dashed ring, or a filled check. */
  status?: QuestionStatus;
  /** Whether the question must be answered. Pass the matching `tag`: the word is the caller's. */
  requirement?: QuestionRequirement;
  /**
   * The tag above the question that says the requirement:
   * `<Tag variant="solid">Required</Tag>` or `<Tag variant="dashed">Optional</Tag>`.
   */
  tag?: ReactNode;
  /** The name of the status icon. Defaults to "Answered" or "Not answered". Pass a translated word. */
  statusLabel?: string;
  /** Takes the status icon away (Figma "Show status icon"). */
  hideStatusIcon?: boolean;
}

/**
 * Anatomy: root[role=group] > status-icon? + body(tag?, question, hint?, answer)
 * Props as data attributes: data-answer, data-status, data-requirement.
 * The question names the group and the tag and the hint describe it, so the control in the answer
 * is announced with them. The question has the id `<id>-question` and the hint `<id>-hint`.
 */
export function Question({
  question,
  hint,
  children,
  answer = 'choice',
  status = 'unanswered',
  requirement = 'required',
  tag,
  statusLabel,
  hideStatusIcon = false,
  id,
  className,
  ...rest
}: QuestionProps) {
  const generatedId = useId();
  const rootId = id ?? generatedId;
  const questionId = `${rootId}-question`;
  const hintId = `${rootId}-hint`;
  const tagId = `${rootId}-tag`;
  const hasHint = hint != null && hint !== false;
  const hasTag = tag != null && tag !== false;
  const describedBy = join(hasTag && tagId, hasHint && hintId) || undefined;
  return (
    <div
      role="group"
      aria-labelledby={questionId}
      aria-describedby={describedBy}
      {...rest}
      id={rootId}
      className={join(styles.root, className)}
      data-answer={answer}
      data-status={status}
      data-requirement={requirement}
    >
      {!hideStatusIcon && (
        <StatusIcon
          className={styles.statusIcon}
          status={status === 'answered' ? 'complete' : 'not-started'}
          label={statusLabel ?? STATUS_NAMES[status]}
        />
      )}
      <div className={styles.body}>
        {hasTag && (
          <div id={tagId} className={styles.tag}>
            {tag}
          </div>
        )}
        <div id={questionId} className={styles.question}>
          {question}
        </div>
        {hasHint && (
          <div id={hintId} className={styles.hint}>
            {hint}
          </div>
        )}
        <div className={styles.answer}>{children}</div>
      </div>
    </div>
  );
}
