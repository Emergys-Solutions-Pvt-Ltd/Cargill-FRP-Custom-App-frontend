import { forwardRef } from 'react';
import { RemoveScroll as LibraryRemoveScroll } from 'react-remove-scroll/dist/es2015/index.js';

/**
 * react-remove-scroll without its scrollbar-hiding <style> tag, which a strict CSP (style-src 'self') blocks.
 * Wheel and touch scrolling outside the open Dialog, Sheet or Select is still blocked.
 * Radix imports this instead of the library through the alias in vite.config.js.
 */
export const RemoveScroll = forwardRef((props, ref) => (
  <LibraryRemoveScroll {...props} ref={ref} removeScrollBar={false} />
));
RemoveScroll.classNames = LibraryRemoveScroll.classNames;
