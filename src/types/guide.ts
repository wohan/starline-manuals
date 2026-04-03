export interface Step {
  order: number;
  text: string;
  buttonIcon?: string;
  pressDuration?: 'short' | 'long' | 'double';
  indication?: string;
}

export interface Command {
  id: string;
  title: string;
  steps: Step[];
  notes?: string;
  tags: string[];
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  commands: Command[];
}

export interface Model {
  id: string;
  name: string;
  series: string;
  sections: Section[];
}
