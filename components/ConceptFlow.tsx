import { Braces, Code2, type LucideIcon } from 'lucide-react';
import styles from './ConceptFlow.module.css';

type Props = {
  title: string;
  inputs: readonly [string, string];
  output: string;
  description: string;
  icon?: LucideIcon;
  outputIcon?: LucideIcon;
};

export default function ConceptFlow({
  title,
  inputs,
  output,
  description,
  icon: Icon = Code2,
  outputIcon: OutputIcon = Braces,
}: Props) {
  return (
    <div className={styles.diagram} role="img" aria-label={description} data-concept-flow>
      <div className={styles.heading}>
        <Icon size={20} aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className={styles.inputs}>
        {inputs.map((input) => (
          <span key={input}>{input}</span>
        ))}
      </div>
      <div className={styles.lines} aria-hidden="true">
        <i />
        <i />
      </div>
      <div className={styles.core}>
        <OutputIcon size={27} aria-hidden="true" />
        <strong>{output}</strong>
      </div>
      <p>REPRESENTACIÓN CONCEPTUAL</p>
    </div>
  );
}
