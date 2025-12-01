'use client';

import {
  Pagination as PaginationComponent,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type PaginationProps = {
  lastPage: number;
};

export default function Pagination({ lastPage }: PaginationProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentPage = Number(searchParams.get('page') || 1);

  function goToPage(page: number) {
    const params = new URLSearchParams(searchParams);

    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', page.toString());
    }

    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  // gera números de página (1 ... 10)
  const pages = [];

  for (let i = 1; i <= lastPage; i++) {
    if (
      i === 1 ||
      i === lastPage ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (
      i === currentPage - 2 ||
      i === currentPage + 2
    ) {
      pages.push('...');
    }
  }

  return (
    <PaginationComponent>
      <PaginationContent>

        {/* Página anterior */}
        <PaginationItem
          className={currentPage > 1 ? 'cursor-pointer' : 'cursor-auto text-slate-300'}
          onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
        >
          <PaginationPrevious />
        </PaginationItem>

        {/* Números da paginação */}
        {pages.map((page, index) =>
          page === '...' ? (
            <PaginationItem key={index} className="hidden md:inline-flex">
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={index} className="cursor-pointer">
              <PaginationLink
                isActive={page === currentPage}
                onClick={() => goToPage(Number(page))}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          )
        )}

        {/* Próxima página */}
        <PaginationItem
          className={
            currentPage < lastPage
              ? 'cursor-pointer'
              : 'cursor-auto text-slate-300'
          }
          onClick={() => currentPage < lastPage && goToPage(currentPage + 1)}
        >
          <PaginationNext />
        </PaginationItem>

      </PaginationContent>
    </PaginationComponent>
  );
}
