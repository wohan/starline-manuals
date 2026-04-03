import a93 from './a93.json';
import a63 from './a63.json';
import b94 from './b94.json';
import e96 from './e96.json';
import s96 from './s96.json';

export const models: Record<string, any> = {
  a93,
  a63,
  b94,
  e96,
  s96,
};

export const modelList = [
  a93,
  a63,
  b94,
  e96,
  s96,
];

export const modelById = (id: string) => models[id];