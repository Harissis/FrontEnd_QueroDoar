// components/drawer-dialog.tsx
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import OrderForm from './order-form';
import type { Donation } from '@/lib/types';
import { X } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';

type DrawerDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  mode: 'create' | 'edit';
  donation?: Donation | null;
  onSave: (data: Donation) => void;
};

export function DrawerDialog({
  open,
  setOpen,
  mode,
  donation,
  onSave
}: DrawerDialogProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)');

  // lock body scroll when modal open
  React.useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev || '';
      };
    }
    return;
  }, [open]);

  const handleClose = () => setOpen(false);

  const Form = (
    <OrderForm
      mode={mode}
      donation={donation ?? null}
      onSubmit={(data) => {
        onSave(data);
        handleClose();
      }}
    />
  );

  if (!open) return null;

  // Desktop modal: centered, overlay behind modal, header fixed and content scrollable
  if (isDesktop) {
    return (
      <div
        className="fixed inset-0 z-[1100] flex items-start justify-center px-4"
        aria-modal="true"
        role="dialog"
      >
        {/* overlay behind modal (does NOT close on click) */}
        <div className="absolute inset-0 bg-black/40 z-[1110]" />

        {/* modal box */}
        <div className="relative z-[1120] mt-20 w-full max-w-[720px] pointer-events-auto">
          <div className="bg-white rounded-md shadow-xl overflow-hidden">
            {/* Header FIXED */}
            <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
              <div className="text-lg font-medium">
                {mode === 'create' ? 'Cadastrar Doação' : 'Editar Doação'}
              </div>
              <button
                onClick={handleClose}
                aria-label="Fechar"
                className="p-2 rounded hover:bg-muted transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content: SCROLL ONLY HERE */}
            <div className="max-h-[70vh] overflow-y-auto px-6 py-5 bg-white">
              {Form}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mobile drawer / bottom sheet: header fixed + content scrollable
  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end justify-center"
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-black/40 z-[1110]" />

      <div className="relative z-[1120] w-full max-w-[900px]">
        <div className="bg-white rounded-t-lg shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b bg-white">
            <div className="text-base font-medium">
              {mode === 'create' ? 'Cadastrar Doação' : 'Editar Doação'}
            </div>
            <button
              onClick={handleClose}
              aria-label="Fechar"
              className="p-2 rounded hover:bg-muted transition"
            >
              <X size={18} />
            </button>
          </div>

          <div className="max-h-[70vh] overflow-y-auto p-4 bg-white">{Form}</div>

          <div className="p-4 border-t flex justify-end bg-white">
            <Button variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
