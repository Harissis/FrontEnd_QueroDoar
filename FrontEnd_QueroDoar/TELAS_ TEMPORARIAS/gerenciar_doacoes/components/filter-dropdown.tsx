'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';
import { useState } from 'react';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';

export default function FilterDropdown() {
  const [filter, setFilter] = useState('');
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function applyFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(key, value);
    else params.delete(key);

    replace(`${pathname}?${params.toString()}`);
    setFilter(value);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="default"
          className="flex gap-2 text-slate-600"
        >
          <Filter className="h-4 w-4" />
          Filtros
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-48">

        <DropdownMenuLabel>Status</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuRadioGroup
          value={searchParams.get('status') || ''}
          onValueChange={(val) => applyFilter('status', val)}
        >
          <DropdownMenuRadioItem value="">Todos</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="pendente">Pendente</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="concluida">Concluída</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuLabel>Categoria</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuRadioGroup
          value={searchParams.get('categoria') || ''}
          onValueChange={(val) => applyFilter('categoria', val)}
        >
          <DropdownMenuRadioItem value="">Todas</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="roupas">Roupas</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="calcados">Calçados</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="brinquedos">Brinquedos</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />

        <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuRadioGroup
          value={searchParams.get('sort') || ''}
          onValueChange={(val) => applyFilter('sort', val)}
        >
          <DropdownMenuRadioItem value="name">Nome (A-Z)</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="-name">Nome (Z-A)</DropdownMenuRadioItem>

          <DropdownMenuRadioItem value="date">Data (mais recente)</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="-date">Data (mais antiga)</DropdownMenuRadioItem>

          <DropdownMenuRadioItem value="qtd">Quantidade ↑</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="-qtd">Quantidade ↓</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

      </DropdownMenuContent>
    </DropdownMenu>
  );
}
