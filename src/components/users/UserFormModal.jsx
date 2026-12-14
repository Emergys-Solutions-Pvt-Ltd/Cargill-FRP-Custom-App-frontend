import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { addUser, updateUser } from '@/services/rbacService';
import { isValidEmail, isValidMobileNumber } from '@/utils/validationUtils';
import Modal from '@/components/common/Modal';
import FormField from '@/components/common/FormField';
import TextInput from '@/components/common/TextInput';
import Select from '@/components/common/Select';
import showToast from '@/components/common/showToast';

const EMPTY_USER_FORM = { role: '', name: '', email: '', mobileNumber: '' };
const NO_FIELDS_TOUCHED = { email: false, mobileNumber: false };

const toFormValues = (user) =>
  user
    ? { role: user.role ?? '', name: user.name ?? '', email: user.email ?? '', mobileNumber: user.mobileNumber ?? '' }
    : EMPTY_USER_FORM;

/**
 * Add / Edit user modal (Figma): User Role, User Name*, Email*, Mobile Number.
 * Add mode (`user` is null): empty form, "Add" enabled once role, name and a valid email are filled.
 * Edit mode (`user` given): prefilled, "Save" enabled once something changed and the form is valid.
 * `isOwnAccount` locks the email: admins can't change their own sign-in email.
 * Email and mobile number errors show after the field is left. On success a translated message is shown
 * and `onSaved` is called. Give it a `key` per user so the form restarts for each one.
 */
const UserFormModal = ({ open, onOpenChange, user = null, isOwnAccount = false, onSaved }) => {
  const { t } = useContext(LanguageContext);
  const isEditMode = user !== null;
  const [initialValues] = useState(() => toFormValues(user));
  const [formValues, setFormValues] = useState(initialValues);
  const [touchedFields, setTouchedFields] = useState(NO_FIELDS_TOUCHED);
  const [isSaving, setIsSaving] = useState(false);

  const roleOptions = [
    { label: t('roleUser'), value: 'User' },
    { label: t('roleAdmin'), value: 'Admin' },
  ];

  const isEmailInvalid = formValues.email.trim() !== '' && !isValidEmail(formValues.email);
  const isMobileNumberInvalid = formValues.mobileNumber.trim() !== '' && !isValidMobileNumber(formValues.mobileNumber);
  const isFormValid =
    formValues.role !== '' &&
    formValues.name.trim() !== '' &&
    formValues.email.trim() !== '' &&
    !isEmailInvalid &&
    !isMobileNumberInvalid;
  const hasChanges = Object.keys(initialValues).some(
    (field) => formValues[field].trim() !== initialValues[field].trim(),
  );

  const emailError = touchedFields.email && isEmailInvalid ? t('invalidEmail') : undefined;
  const mobileNumberError = touchedFields.mobileNumber && isMobileNumberInvalid ? t('invalidMobileNumber') : undefined;

  const updateField = (field) => (event) => setFormValues((prev) => ({ ...prev, [field]: event.target.value }));
  const markTouched = (field) => () => setTouchedFields((prev) => ({ ...prev, [field]: true }));

  // Closing (X, Cancel, Escape, Add or Save) puts the form back to its starting values
  const handleOpenChange = (isOpen) => {
    if (!isOpen) {
      setFormValues(initialValues);
      setTouchedFields(NO_FIELDS_TOUCHED);
    }
    onOpenChange(isOpen);
  };

  const handleConfirm = async () => {
    setIsSaving(true);
    try {
      if (isEditMode) await updateUser({ ...formValues, id: user.id });
      else await addUser(formValues);
      showToast(t(isEditMode ? 'detailsUpdatedSuccess' : 'userAddedSuccess'));
      onSaved?.();
      handleOpenChange(false);
    } catch (error) {
      showToast(error.response?.data?.message || t('saveUserFailed'));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      title={isEditMode ? t('editUser') : t('addNewUser')}
      confirmLabel={isEditMode ? t('save') : t('add')}
      onConfirm={handleConfirm}
      isConfirmDisabled={!isFormValid || isSaving || (isEditMode && !hasChanges)}
    >
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <FormField label={t('userRole')}>
          <Select
            value={formValues.role}
            options={roleOptions}
            onChange={(role) => setFormValues((prev) => ({ ...prev, role: role ?? '' }))}
            placeholder={t('select')}
            isClearable={false}
            isSearchable={false}
            className="w-full"
          />
        </FormField>
        <FormField label={t('userName')} htmlFor="user-form-name" isRequired>
          <TextInput id="user-form-name" value={formValues.name} onChange={updateField('name')} placeholder={t('enter')} className="w-full" />
        </FormField>
        <FormField label={t('email')} htmlFor="user-form-email" isRequired error={emailError}>
          <TextInput
            id="user-form-email"
            type="email"
            value={formValues.email}
            onChange={updateField('email')}
            onBlur={markTouched('email')}
            aria-invalid={Boolean(emailError)}
            disabled={isOwnAccount}
            placeholder={t('enter')}
            className="w-full"
          />
        </FormField>
        <FormField label={t('mobileNumber')} htmlFor="user-form-mobile" error={mobileNumberError}>
          <TextInput
            id="user-form-mobile"
            type="tel"
            value={formValues.mobileNumber}
            onChange={updateField('mobileNumber')}
            onBlur={markTouched('mobileNumber')}
            aria-invalid={Boolean(mobileNumberError)}
            placeholder={t('enter')}
            className="w-full"
          />
        </FormField>
      </div>
    </Modal>
  );
};

export default UserFormModal;
