import { toast } from 'react-toastify/unstyled';
import Typography from './Typography';

/** Shows `message` (already translated) in the Toaster pill. Used for both success and error messages. */
const showToast = (message) => toast(<Typography variant="toastMessage">{message}</Typography>);

export default showToast;
