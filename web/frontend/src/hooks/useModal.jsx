import React, { useState, useCallback } from 'react';
import { Modal as ShopifyModal, TitleBar } from '@shopify/app-bridge-react';
import { Box } from '@shopify/polaris';

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [primaryAction, setPrimaryAction] = useState(null);
  const [secondaryActions, setSecondaryActions] = useState([]);
  const [destructiveAction, setDestructiveAction] = useState(null);
  const [modalContent, setModalContent] = useState(null);
  const [modalTitle, setModalTitle] = useState('Modal Title');

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Reset modal state when closing
    setModalContent(null);
    setPrimaryAction(null);
    setSecondaryActions([]);
    setDestructiveAction(null);
  }, []);

  const Modal = useCallback(() => {
    if (!isOpen) return null;

    return (
      <ShopifyModal id="modal-hook" open={isOpen} onHide={closeModal}>
        <TitleBar title={modalTitle}>
          {primaryAction && (
            <button
              variant="primary"
              onClick={() => {
                primaryAction.onAction();
                closeModal();
              }}
            >
              {primaryAction.content}
            </button>
          )}
          {secondaryActions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                action.onAction();
                closeModal();
              }}
            >
              {action.content}
            </button>
          ))}
          {destructiveAction && (
            <button
              variant="primary"
              tone="critical"
              onClick={() => {
                destructiveAction.onAction();
                closeModal();
              }}
              loading={''}
            >
              {destructiveAction.content}
            </button>
          )}
        </TitleBar>
        <Box padding={'400'}>{modalContent}</Box>
      </ShopifyModal>
    );
  }, [
    isOpen,
    modalTitle,
    primaryAction,
    secondaryActions,
    destructiveAction,
    modalContent,
    closeModal,
  ]);

  return {
    Modal,
    openModal,
    closeModal,
    setPrimaryAction,
    setSecondaryActions,
    setDestructiveAction,
    setModalContent,
    setModalTitle,
    isOpen,
  };
};
