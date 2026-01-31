import { SaveBar } from '@shopify/app-bridge-react';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const defaultValues = {
  updateDiscardAction: () => {},
  updateSaveAction: () => {},
  setVisibility: () => {},
  updateDiscardLoading: () => {},
  updateSaveLoading: () => {},
  visibility: false,
};

const SaveBarContext = createContext(defaultValues);

export const useSaveBar = () => {
  const context = useContext(SaveBarContext);
  if (context === undefined) {
    throw new Error('useSaveBar must be used within a SaveBarProvider');
  }
  return context;
};

export const SaveBarProvider = ({ children }) => {
  const [discardAction, setDiscardAction] = useState({
    content: 'Discard',
    onAction: () => {},
    loading: false,
  });

  const [saveAction, setSaveAction] = useState({
    content: 'Save',
    onAction: () => {},
    loading: false,
  });

  const [visibility, setVisibility] = useState(false);

  useEffect(() => {}, [setVisibility, visibility]);

  const updateDiscardAction = useCallback((value) => {
    setDiscardAction((prev) => ({
      ...prev,
      ...value,
      content: value.content || 'Discard',
    }));
  }, []);

  const updateSaveAction = useCallback((value) => {
    setSaveAction((prev) => ({
      ...prev,
      ...value,
      content: value.content || 'Save',
    }));
  }, []);

  const updateDiscardLoading = useCallback((loading) => {
    setDiscardAction((prev) => ({
      ...prev,
      loading,
    }));
  }, []);

  const updateSaveLoading = useCallback((loading) => {
    setSaveAction((prev) => ({
      ...prev,
      loading,
    }));
  }, []);

  const contextValue = useMemo(
    () => ({
      discardAction,
      saveAction,
      updateDiscardAction,
      updateSaveAction,
      updateDiscardLoading,
      updateSaveLoading,
      setVisibility,
      visibility,
    }),
    [
      discardAction,
      saveAction,
      updateDiscardAction,
      updateSaveAction,
      updateDiscardLoading,
      updateSaveLoading,
      visibility,
    ]
  );

  return (
    <SaveBarContext.Provider value={contextValue}>
      {children}
      <SaveBarConsumer />
    </SaveBarContext.Provider>
  );
};

const SaveBarConsumer = () => {
  const { visibility, discardAction, saveAction, setVisibility } = useSaveBar();
  return (
    <SaveBar open={visibility} onHide={() => setVisibility(false)}>
      <button
        onClick={saveAction.onAction}
        variant={'primary'}
        loading={saveAction.loading ? 'true' : undefined}
      >
        {saveAction.content}
      </button>
      <button
        onClick={discardAction.onAction}
        loading={discardAction.loading ? 'true' : undefined}
      >
        {discardAction.content}
      </button>
    </SaveBar>
  );
};

export default SaveBarProvider;
