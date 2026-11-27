import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Modal from '@/components/common/Modal';
import FormField from '@/components/common/FormField';
import TextInput from '@/components/common/TextInput';
import Select from '@/components/common/Select';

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

  const roleOptions = [
    { label: t('roleUser'), value: 'User' },
    { label: t('roleAdmin'), value: 'Admin' },
  ];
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
        <FormField label={t('userRole')}>
          <Select
            value={formValues.role}
            options={roleOptions}
            onChange={(role) => setFormValues((prev) => ({ ...prev, role: role ?? '' }))}
            placeholder={t('select')}
            noneLabel={t('none')}
            isSearchable={false}
            className="w-full"
          />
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
