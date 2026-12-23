import { useT } from './i18n.js';

/** <T>English text</T> - translates a plain text child (for JSX text that is not passed to a component prop). */
export default function T({ children, vars }) {
  const t = useT();
  return typeof children === 'string' ? t(children, vars) : children;
}
