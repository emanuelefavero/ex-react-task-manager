import { createPortal } from 'react-dom';

export const Portal = ({ children, container = document.body }) =>
  container && createPortal(children, container);
