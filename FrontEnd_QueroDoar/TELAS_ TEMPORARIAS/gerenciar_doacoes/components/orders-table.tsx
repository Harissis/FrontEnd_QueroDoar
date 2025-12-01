// components/orders-table.tsx
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { Badge } from './ui/badge';
import { Pencil, Trash } from 'lucide-react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import type { Donation } from '@/lib/types';

type DonationsTableProps = {
  donations: Donation[];
  onEdit?: (donation: Donation) => void;
  onDelete?: (donationId: number) => void;
};

export default function DonationsTable({
  donations,
  onEdit,
  onDelete,
}: DonationsTableProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function handleClick(key: string) {
    const params = new URLSearchParams(searchParams as any);

    if (params.get('sort') === key) {
      params.set('sort', `-${key}`);
    } else if (params.get('sort') === `-${key}`) {
      params.delete('sort');
    } else if (key) {
      params.set('sort', key);
    }

    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function getSortIcon(key: string) {
    const sort = (searchParams as any).get('sort');

    if (sort === key) {
      return <span className="text-muted-foreground">↓</span>;
    }
    if (sort === `-${key}`) {
      return <span className="text-muted-foreground">↑</span>;
    }
    return <span className="text-muted-foreground">↕</span>;
  }

  function renderStatus(status: string) {
    if (status === 'pendente') {
      return (
        <Badge className="bg-[#FBF1D6] text-[#8A6E00] border-transparent pointer-events-none">
          Pendente
        </Badge>
      );
    }
    return (
      <Badge className="bg-[#E6F6E9] text-[#1F6E3A] border-transparent pointer-events-none">
        Concluída
      </Badge>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="w-full">
          <TableHead>Doadores</TableHead>
          <TableHead>Status</TableHead>

          <TableHead
            className="hidden md:table-cell cursor-pointer"
            onClick={() => handleClick('date')}
          >
            <div className="flex items-center gap-1">
              Data
              {getSortIcon('date')}
            </div>
          </TableHead>

          <TableHead
            className="hidden md:table-cell cursor-pointer"
            onClick={() => handleClick('category')}
          >
            <div className="flex items-center gap-1">
              Categoria
              {getSortIcon('category')}
            </div>
          </TableHead>

          <TableHead className="hidden md:table-cell">
            Itens
          </TableHead>

          <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {donations.map((donation) => (
          <TableRow key={donation.id}>
            <TableCell>
              <div className="font-medium">{donation.name}</div>
              <div className="hidden md:inline text-sm text-muted-foreground">
                {donation.email}
              </div>
            </TableCell>

            <TableCell>
              {renderStatus(donation.status)}
            </TableCell>

            <TableCell className="hidden md:table-cell">
              {donation.date}
            </TableCell>

            <TableCell className="hidden md:table-cell capitalize">
              {donation.category}
            </TableCell>

            <TableCell className="hidden md:table-cell">
              {donation.items?.length} item(s)
            </TableCell>

            <TableCell className="text-right flex justify-end gap-2">
              <button
                onClick={() => onEdit && onEdit(donation)}
                className="p-2 hover:bg-muted rounded-lg transition"
                title="Editar doação"
              >
                <Pencil size={16} />
              </button>

              <button
                onClick={() => onDelete && onDelete(donation.id)}
                className="p-2 hover:bg-muted rounded-lg transition text-[#fa525b]"
                title="Excluir doação"
              >
                <Trash size={16} />
              </button>
            </TableCell>

          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
