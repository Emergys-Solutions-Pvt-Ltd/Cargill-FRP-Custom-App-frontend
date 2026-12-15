// The unstyled entry adds no <style> tag, which a strict CSP blocks; its CSS is imported in main.jsx
import { ToastContainer, Slide } from 'react-toastify/unstyled';

// Replaces react-toastify's default classes, so only the Figma pill styles apply
// Figma: 251 x 32, 10px radius, 16px side padding. min-w lets longer (e.g. Spanish) messages grow.
const TOAST_CLASS_NAME = () =>
  'mb-2 flex h-8 min-w-[251px] items-center justify-center rounded-lg bg-toast px-4 text-toast-foreground shadow-toast';
// Figma top: 78px, i.e. 22px below the top Navbar. Inline, because react-toastify's own CSS would override a Tailwind class
const CONTAINER_POSITION = { top: 'calc(var(--header-height) + 22px)' };

/** Figma toast: dark pill at the top center. Mount once at the app root; show messages with `showToast`. */
const Toaster = () => (
  <ToastContainer
    position="top-center"
    autoClose={3000}
    pauseOnHover
    hideProgressBar
    closeButton={false}
    icon={false}
    transition={Slide}
    toastClassName={TOAST_CLASS_NAME}
    style={CONTAINER_POSITION}
  />
);

export default Toaster;
