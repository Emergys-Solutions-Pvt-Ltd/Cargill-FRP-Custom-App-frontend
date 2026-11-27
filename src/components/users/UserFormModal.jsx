import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Modal from '@/components/common/Modal';
import FormField from '@/components/common/FormField';
import TextInput from '@/components/common/TextInput';

const EMPTY_USER_FORM = { role: '', name: '', email: '', mobileNumber: '' };

const toFormValues = (user) =>
  user
    ? { role: user.role ?? '', name: user.name ?? '', email: user.email ?? '', mobileNumber: user.mobileNumber ?? '' }
    : EMPTY_USER_FORM;

/**
 * Add / Edit user modal (Figma): User Role, User Name*, Email*, Mobile Number.
 * Add mode (`user` is null): empty form, "Add" enabled once the required fields are filled.
 * Edit mode (`user` given): prefilled, "Save" enabled once something changed; `onSave` receives the updated user.
 * UI only for now: nothing is sent to the backend. Give it a `key` per user so the form restarts for each one.
 */
const UserFormModal = ({ open, onOpenChange, user = null, onSave }) => {
  const { t } = useContext(LanguageContext);
  const isEditMode = user !== null;
  const [initialValues] = useState(() => toFormValues(user));
  const [formValues, setFormValues] = useState(initialValues);

  const isFormComplete = formValues.name.trim() !== '' && formValues.email.trim() !== '';
  const hasChanges = Object.keys(initialValues).some((field) => formValues[field] !== initialValues[field]);
  const updateField = (field) => (event) => setFormValues((prev) => ({ ...prev, [field]: event.target.value }));

  // Closing (X, Cancel, Escape, Add or Save) puts the form back to its starting values
  const handleOpenChange = (isOpen) => {
    if (!isOpen) setFormValues(initialValues);
    onOpenChange(isOpen);
  };

  const handleConfirm = () => {
    if (isEditMode) onSave?.({ ...user, ...formValues });
    handleOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      title={isEditMode ? t('editUser') : t('addNewUser')}
      confirmLabel={isEditMode ? t('save') : t('add')}
      onConfirm={handleConfirm}
      isConfirmDisabled={!isFormComplete || (isEditMode && !hasChanges)}
    >
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <FormField label={t('userRole')} htmlFor="user-form-role">
          {/* TODO: replace with the common dropdown component when it is available */}
          <select
            id="user-form-role"
            value={formValues.role}
            onChange={updateField('role')}
            className={`h-9 w-full rounded-lg border border-input bg-muted px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/25 ${formValues.role ? 'text-foreground' : 'text-disabled'}`}
          >
            <option value="" disabled>{t('select')}</option>
            <option value="User">{t('roleUser')}</option>
            <option value="Admin">{t('roleAdmin')}</option>
          </select>
        </FormField>
        <FormField label={t('userName')} htmlFor="user-form-name" isRequired>
          <TextInput id="user-form-name" value={formValues.name} onChange={updateField('name')} placeholder={t('enter')} className="w-full" />
        </FormField>
        <FormField label={t('email')} htmlFor="user-form-email" isRequired>
          <TextInput id="user-form-email" type="email" value={formValues.email} onChange={updateField('email')} placeholder={t('enter')} className="w-full" />
        </FormField>
        <FormField label={t('mobileNumber')} htmlFor="user-form-mobile">
          <TextInput id="user-form-mobile" type="tel" value={formValues.mobileNumber} onChange={updateField('mobileNumber')} placeholder={t('enter')} className="w-full" />
        </FormField>
      </div>
    </Modal>
  );
};

export default UserFormModal;
