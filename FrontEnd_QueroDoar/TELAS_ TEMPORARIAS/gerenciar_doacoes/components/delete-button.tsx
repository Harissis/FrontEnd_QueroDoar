'use client';

import { Trash } from 'lucide-react';
import { Button } from './ui/button';

type DeleteButtonProps = {
  id: number;
  onDelete: (id: number) => void;
};

export default function DeleteButton({ id, onDelete }: DeleteButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={() => onDelete(id)}
      className="p-2 hover:bg-muted rounded-lg transition"
      title="Excluir doação"
    >
      <Trash className="w-4 text-red-500" />
    </Button>
  );
}
