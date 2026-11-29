'use client';

import Modal from '@/components/ui/Modal';
import EnquiryForm from '@/components/forms/EnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

export default function EnquiryModal({ isOpen, onClose, defaultCourse }: EnquiryModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} variant="sheet">
      <EnquiryForm defaultCourse={defaultCourse} onSuccess={onClose} />
    </Modal>
  );
}
