import { useForm as useShopifyForm } from '@shopify/react-form';
import { useEffect, useState } from 'react';
import { useSaveBar } from '../providers';

export const useForm = (form) => {
  const {
    updateSaveAction,
    updateDiscardAction,
    setVisibility,
    updateSaveLoading,
  } = useSaveBar();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const customForm = useShopifyForm({
    ...form,
    makeCleanAfterSubmit: true,
    onSubmit: async (fieldValues) => {
      setIsSubmitted(true);
      setIsSubmitting(true);
      if (form.onSubmit) {
        const response = await form.onSubmit(fieldValues);
        setIsSubmitting(false);
        return response;
      }
      return { status: 'success' };
    },
  });

  useEffect(() => {
    updateSaveAction({ loading: false, onAction: () => customForm.submit() });
    updateDiscardAction({ onAction: () => customForm.reset() });

    return () => {
      setVisibility(false);
    };
  }, []);

  useEffect(() => {
    const isValidNew = isSubmitted && customForm.submitErrors.length === 0;
    if (isValidNew !== isValid) {
      setIsValid(isValidNew);
    }
  }, [isSubmitted, customForm.submitErrors, isValid]);

  useEffect(() => {
    setVisibility(customForm.dirty);
  }, [customForm.dirty, setVisibility]);

  useEffect(() => {
    updateSaveAction({ loading: isSubmitting });
    updateSaveLoading(isSubmitting);
  }, [isSubmitting, updateSaveAction]);

  return {
    isSubmitted,
    isValid,
    ...customForm,
  };
};
