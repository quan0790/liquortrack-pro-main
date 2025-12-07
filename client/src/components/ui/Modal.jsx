import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "./button";

export function Modal({ open, onOpenChange, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </Dialog.Root>
  );
}

export function ModalContent({ children }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/50" />
      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-lg p-4 shadow-lg">
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export const ModalHeader = ({ children }) => <div className="mb-2">{children}</div>;
export const ModalTitle = ({ children }) => <h2 className="text-lg font-bold">{children}</h2>;
export const ModalBody = ({ children }) => <div className="my-2">{children}</div>;
export const ModalFooter = ({ children }) => <div className="flex justify-end gap-2 mt-4">{children}</div>;
