import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Icon } from '../Icon/Icon';
import { Link } from '../Link/Link';
import { Radio, RadioGroup } from '../RadioGroup/RadioGroup';
import { Tag } from '../Tag/Tag';
import { TextField } from '../TextField/TextField';
import { Question } from './Question';

const question =
  'Have any of the calculation methodologies and/or boundary used for this inventory changed when compared to the previously reported inventory?';
const hint = 'Your previously reported inventory is Inventory 2025, submitted 28 June 2026.';

const required = <Tag variant="solid">Required</Tag>;
const optional = <Tag variant="dashed">Optional</Tag>;

const meta = {
  title: 'Core/Question',
  component: Question,
  // A row takes the width it is given, so the story gives it the page.
  parameters: { layout: 'padded' },
  args: {
    question,
    hint,
    answer: 'text',
    status: 'unanswered',
    requirement: 'required',
    tag: required,
    hideStatusIcon: false,
    children: <TextField label={question} hideLabel placeholder="A sentence or two is enough" />,
  },
  argTypes: {
    answer: { control: 'select', options: ['choice', 'text', 'numbers', 'file'] },
    status: { control: 'inline-radio', options: ['unanswered', 'answered'] },
    requirement: { control: 'inline-radio', options: ['required', 'optional'] },
    tag: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof Question>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A number field with its unit after the box, as Figma draws a Numbers answer. */
function NumberField({ label, value }: { label: string; value?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--gds-space-gap-control)' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <TextField label={label} defaultValue={value} inputMode="decimal" />
      </div>
      <span
        style={{
          font: 'var(--gds-type-label)',
          letterSpacing: 'var(--gds-type-label-letter-spacing)',
          color: 'var(--gds-color-content-default-secondary)',
        }}
      >
        tCO₂e
      </span>
    </div>
  );
}

const fileName: ReactNode = (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--gds-space-gap-sm)',
      font: 'var(--gds-type-body-s)',
    }}
  >
    <Icon name="file" />
    Riverton_Inventory_2020-2024.pdf
    <Link variant="subtle" href="#">
      Remove
    </Link>
  </span>
);

/** Figma Answer=Text, Status=Unanswered, Requirement=Required. */
export const Default: Story = {};

/** Figma Answer=Text, Status=Answered: the dashed ring becomes a filled check. */
export const TextAnswered: Story = {
  args: {
    status: 'answered',
    children: (
      <TextField
        label={question}
        hideLabel
        defaultValue="Lower gas use in buildings after the 2025 retrofit wave."
      />
    ),
  },
};

/**
 * Figma Answer=Choice. Figma draws a dropdown; any control with a fixed set of choices goes here.
 * A radio group has a label of its own, so it says what to do, not the question again.
 */
export const Choice: Story = {
  args: {
    answer: 'choice',
    children: (
      <RadioGroup label="Choose one">
        <Radio value="none">No changes to the methodology and/or boundary used</Radio>
        <Radio value="methodology">The methodology changed</Radio>
        <Radio value="boundary">The boundary changed</Radio>
      </RadioGroup>
    ),
  },
};

/** Figma Answer=Choice, Status=Answered. */
export const ChoiceAnswered: Story = {
  args: {
    answer: 'choice',
    status: 'answered',
    children: (
      <RadioGroup label="Choose one" defaultValue="none">
        <Radio value="none">No changes to the methodology and/or boundary used</Radio>
        <Radio value="methodology">The methodology changed</Radio>
        <Radio value="boundary">The boundary changed</Radio>
      </RadioGroup>
    ),
  },
};

/** A question with more than one right answer: checkboxes in the choice answer. */
export const ChoiceOfSeveral: Story = {
  args: {
    answer: 'choice',
    question: 'Which sectors does the change affect?',
    hint: 'Choose every sector that applies.',
    children: (
      <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
        <Checkbox defaultChecked>Stationary energy</Checkbox>
        <Checkbox>Transportation</Checkbox>
        <Checkbox>Waste</Checkbox>
      </div>
    ),
  },
};

/** Figma Answer=Numbers, Status=Unanswered: two labelled fields with their unit share the row. */
export const Numbers: Story = {
  args: {
    answer: 'numbers',
    children: (
      <>
        <NumberField label="Generated in the city and sold" />
        <NumberField label="Bought from outside the boundary" />
      </>
    ),
  },
};

/** Figma Answer=Numbers, Status=Answered. */
export const NumbersAnswered: Story = {
  args: {
    answer: 'numbers',
    status: 'answered',
    children: (
      <>
        <NumberField label="Generated in the city and sold" value="0" />
        <NumberField label="Bought from outside the boundary" value="1.200" />
      </>
    ),
  },
};

/** Figma Answer=File, Status=Unanswered: the button keeps its own width. */
export const File: Story = {
  args: {
    answer: 'file',
    children: (
      <Button variant="secondary" size="sm" iconStart={<Icon name="plus" />}>
        Add a file
      </Button>
    ),
  },
};

/** Figma Answer=File, Status=Answered: the attached file and the way to take it off. */
export const FileAnswered: Story = {
  args: { answer: 'file', status: 'answered', children: fileName },
};

/** Figma Requirement=Optional: the dashed tag. */
export const Optional: Story = { args: { requirement: 'optional', tag: optional } };

/** Figma Requirement=Optional, Status=Answered. */
export const OptionalAnswered: Story = {
  args: {
    requirement: 'optional',
    tag: optional,
    status: 'answered',
    children: (
      <TextField
        label={question}
        hideLabel
        defaultValue="Lower gas use in buildings after the 2025 retrofit wave."
      />
    ),
  },
};

/** Figma Show hint off, Show status icon off. */
export const WithoutHintAndIcon: Story = { args: { hint: undefined, hideStatusIcon: true } };

/** Questions of one list: each draws the line under itself. */
export const List: Story = {
  render: () => (
    <div>
      <Question question={question} hint={hint} tag={required} status="answered" answer="text">
        <TextField
          label={question}
          hideLabel
          defaultValue="Lower gas use in buildings after the 2025 retrofit wave."
        />
      </Question>
      <Question
        question="How much grid electricity was generated in the city and how much was bought?"
        tag={required}
        answer="numbers"
      >
        <NumberField label="Generated in the city and sold" />
        <NumberField label="Bought from outside the boundary" />
      </Question>
      <Question
        question="Attach the previously reported inventory."
        hint="A PDF or a spreadsheet."
        tag={optional}
        requirement="optional"
        answer="file"
      >
        <Button variant="secondary" size="sm" iconStart={<Icon name="plus" />}>
          Add a file
        </Button>
      </Question>
    </div>
  ),
};

/** The filled check takes the accent of the tool the question sits in. */
export const AcrossTools: Story = {
  render: () => (
    <div>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <Question
            question={`A question in ${toolNames[tool]}`}
            tag={required}
            status="answered"
            answer="text"
          >
            <TextField
              label={`A question in ${toolNames[tool]}`}
              hideLabel
              defaultValue="An answer"
            />
          </Question>
        </div>
      ))}
    </div>
  ),
};
