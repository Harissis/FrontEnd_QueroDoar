'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { DrawerDialog } from '@/components/drawer-dialog';
import FilterDropdown from '@/components/filter-dropdown';
import DonationsTable from '@/components/orders-table';
import Pagination from '@/components/pagination';
import SearchInput from '@/components/search-input';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import type { Donation } from '@/lib/types';

export default function AdminDoacoesPage() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const donations: Donation[] = [
    {
      id: 1,
      name: "Sérgio Almeida",
      email: "sergio.almeida@example.com",
      phone: "11 98888-1111",
      category: "roupas",
      date: "2025-11-20",
      status: "pendente",
      items: [
        { itemName: "Camiseta Azul", condition: "Usado", size: "G", quantity: 2, notes: "", photo: null },
        { itemName: "Calça Jeans", condition: "Usado", size: "42", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 2,
      name: "Diana Ribeiro",
      email: "diana.ribeiro@example.com",
      phone: "21 99876-3333",
      category: "calcados",
      date: "2025-11-18",
      status: "concluida",
      items: [
        { itemName: "Tênis Adidas", condition: "Novo", size: "40", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 3,
      name: "David Santos",
      email: "david.santos@example.com",
      phone: "31 98765-2222",
      category: "brinquedos",
      date: "2025-11-15",
      status: "pendente",
      items: [
        { itemName: "Carrinho Hot Wheels", condition: "Novo", quantity: 3, notes: "Colecionáveis", photo: null }
      ]
    },
    {
      id: 4,
      name: "Merlinda Costa",
      email: "merlinda.costa@example.com",
      phone: "41 99991-4444",
      category: "roupas",
      date: "2025-11-25",
      status: "concluida",
      items: [
        { itemName: "Jaqueta Jeans", condition: "Usado", size: "M", quantity: 1, notes: "Bom estado", photo: null },
        { itemName: "Blusa Vermelha", condition: "Usado", size: "P", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 5,
      name: "Renato Lima",
      email: "renato.lima@example.com",
      phone: "51 99777-5555",
      category: "calcados",
      date: "2025-11-10",
      status: "pendente",
      items: [
        { itemName: "Chinelo Havaianas", condition: "Novo", size: "43", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 6,
      name: "Paula Freitas",
      email: "paula.freitas@example.com",
      phone: "11 90000-1111",
      category: "roupas",
      date: "2025-11-12",
      status: "pendente",
      items: [
        { itemName: "Vestido Floral", condition: "Novo", size: "M", quantity: 1, notes: "Peça nova", photo: null }
      ]
    },
    {
      id: 7,
      name: "Alexandre Pires",
      email: "alex.pires@example.com",
      phone: "85 98822-1122",
      category: "brinquedos",
      date: "2025-11-08",
      status: "concluida",
      items: [
        { itemName: "Quebra-cabeça 500 peças", condition: "Usado", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 8,
      name: "Julia Mendes",
      email: "julia.mendes@example.com",
      phone: "71 90012-4433",
      category: "calcados",
      date: "2025-11-22",
      status: "pendente",
      items: [
        { itemName: "Sandália Arezzo", condition: "Novo", size: "37", quantity: 1, notes: "", photo: null }
      ]
    },
    {
      id: 9,
      name: "Fábio Antunes",
      email: "fabio.antunes@example.com",
      phone: "61 98888-7788",
      category: "brinquedos",
      date: "2025-11-19",
      status: "concluida",
      items: [
        { itemName: "Lego Star Wars", condition: "Novo", quantity: 1, notes: "Caixa lacrada", photo: null },
        { itemName: "Carrinho Miniatura", condition: "Usado", quantity: 2, notes: "", photo: null }
      ]
    },
    {
      id: 10,
      name: "Mariana Torres",
      email: "mariana.torres@example.com",
      phone: "62 94444-5566",
      category: "roupas",
      date: "2025-11-14",
      status: "pendente",
      items: [
        { itemName: "Blusinha Preta", condition: "Usado", size: "G", quantity: 1, notes: "", photo: null }
      ]
    }
  ];

  const lastPage = 2;

  const handleEdit = (donation: Donation) => {
    setSelectedDonation(donation);
    setMode('edit');
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    console.log("Excluir doação:", id);
  };

  const handleSave = (data: Donation) => {
    console.log("Salvar:", data);
    setOpen(false);
  };

  return (
    <main className="container px-1 py-10 md:p-10">
      <Card>
        <CardHeader className="px-7">

          {/* LOGO CENTRAL BAIXA */}
          <div className="absolute left-1/2 transform -translate-x-1/2" style={{ top: "70px" }}>
  <Link href="/">
    <Image
      src="/images/logo.png"
      alt="logo"
      width={140}
      height={140}
      className="cursor-pointer"
    />
  </Link>
</div>

          <div className="flex w-full justify-between items-start">
            <div>
              <CardTitle className="text-lg">Gerenciamento de Doações</CardTitle>
              <CardDescription className="text-sm">
                Gestão de doações registradas ou inseridas manualmente.
              </CardDescription>
            </div>

            {/* USUÁRIO */}
            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-full bg-[#fa525b]/10 flex items-center justify-center text-[#fa525b] font-semibold">
                JS
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-medium text-sm text-[#2f2f2f]">João Silva</span>
                <span className="text-xs text-gray-500">Colaborador</span>
              </div>
            </div>
          </div>

          <div className="flex pt-10 w-full justify-between flex-wrap">
            <div className="flex gap-4 pt-2">
              <SearchInput />
              <FilterDropdown />
            </div>

            <div className="pt-2">
              <Button
                onClick={() => {
                  setMode("create");
                  setSelectedDonation(null);
                  setOpen(true);
                }}
              >
                Nova Doação
              </Button>

              <DrawerDialog
                open={open}
                setOpen={setOpen}
                mode={mode}
                donation={selectedDonation}
                onSave={handleSave}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <DonationsTable
            donations={donations}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <div className="mt-8">
            <Pagination lastPage={lastPage} />
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
