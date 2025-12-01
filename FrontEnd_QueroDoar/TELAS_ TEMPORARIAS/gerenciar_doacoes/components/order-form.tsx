// components/order-form.tsx
'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { ChevronDown, PlusCircle, Trash2 } from 'lucide-react';

import type { Donation, DonationItem } from '@/lib/types';

type OrderFormProps = {
  mode: 'create' | 'edit';
  donation?: Donation | null;
  onSubmit: (data: Donation) => void;
};

export default function OrderForm({ mode, donation, onSubmit }: OrderFormProps) {
  const [form, setForm] = useState<Donation>({
    id: donation?.id ?? 0,
    name: donation?.name ?? '',
    email: donation?.email ?? '',
    phone: donation?.phone ?? '',
    category: donation?.category ?? 'roupas',
    date: donation?.date ?? '',
    status: donation?.status ?? 'pendente',
    items: donation?.items ?? []
  });

  const [expandedIndexes, setExpandedIndexes] = useState<number[]>([]);

  const updateField = (field: keyof Donation, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const updateItemField = (index: number, field: keyof DonationItem, value: any) => {
    const updated = [...form.items];
    updated[index] = { ...updated[index], [field]: value };
    setForm(prev => ({ ...prev, items: updated }));
  };

  const addItem = () => {
    setForm(prev => ( {
      ...prev,
      items: [...prev.items, { itemName: '', condition: '', size: '', quantity: 1, notes: '', photo: null }]
    }));
    setExpandedIndexes(prev => [...prev, form.items.length]);
  };

  const removeItem = (index: number) => {
    const updated = form.items.filter((_, i) => i !== index);
    setForm(prev => ({ ...prev, items: updated }));
    setExpandedIndexes(prev => prev.filter(i => i !== index));
  };

  const toggleExpand = (index: number) => {
    setExpandedIndexes(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleSave = () => {
    onSubmit(form);
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="grid items-start gap-4">
      <div className="grid gap-2">
        <Label>Nome Completo</Label>
        <Input
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="José Carlos"
          className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
        />
      </div>

      <div className="grid gap-2">
        <Label>Email</Label>
        <Input
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="jose@example.com"
          type="email"
          className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
        />
      </div>

      <div className="grid gap-2">
        <Label>Telefone</Label>
        <Input
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="(11) 99999-9999"
          className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
        />
      </div>

      <div className="grid gap-2">
        <Label>Categoria</Label>
        <Select
          value={form.category}
          onValueChange={(value) => updateField('category', value)}
        >
          <SelectTrigger className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="roupas">Roupas</SelectItem>
            <SelectItem value="calcados">Calçados</SelectItem>
            <SelectItem value="brinquedos">Brinquedos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label>Data da Doação</Label>
        <input
          type="date"
          value={form.date ?? ''}
          onChange={(e) => updateField('date', e.target.value)}
          className="border rounded-md px-3 py-2 focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
        />
      </div>

      <div className="grid gap-2">
        <Label>Status</Label>
        <Select
          value={form.status}
          onValueChange={(value) => updateField('status', value)}
        >
          <SelectTrigger className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pendente">Pendente</SelectItem>
            <SelectItem value="concluida">Concluída</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4 border-t pt-4">
        <div className="flex justify-between items-center">
          <Label className="text-base">Itens da Doação</Label>
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>
            <PlusCircle className="w-4 h-4 mr-1" /> Adicionar Item
          </Button>
        </div>

        {form.items.length === 0 && (
          <p className="text-sm text-muted-foreground mt-2">Nenhum item adicionado.</p>
        )}

        <div className="mt-3 space-y-3">
          {form.items.map((item, index) => (
            <div key={index} className="border rounded-lg p-3">
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleExpand(index)}
              >
                <span className="font-medium">
                  Item {index + 1} — {item.itemName || "Sem nome"}
                </span>
                <ChevronDown className="h-5 w-5" />
              </div>

              {expandedIndexes.includes(index) && (
                <div className="mt-3 grid gap-2">
                  <Label>Nome do Item</Label>
                  <Input
                    value={item.itemName}
                    onChange={(e) => updateItemField(index, 'itemName', e.target.value)}
                    placeholder="Ex: Camiseta"
                    className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
                  />

                  <Label>Condição</Label>
                  <Input
                    value={item.condition}
                    onChange={(e) => updateItemField(index, 'condition', e.target.value)}
                    placeholder="Novo / Usado"
                    className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
                  />

                  <Label>Tamanho</Label>
                  <Input
                    value={item.size}
                    onChange={(e) => updateItemField(index, 'size', e.target.value)}
                    placeholder="M / 42 / Único"
                    className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
                  />

                  <Label>Quantidade</Label>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateItemField(index, 'quantity', Number(e.target.value))}
                    min={1}
                    className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
                  />

                  <Label>Observações</Label>
                  <Input
                    value={item.notes}
                    onChange={(e) => updateItemField(index, 'notes', e.target.value)}
                    placeholder="Detalhes adicionais"
                    className="focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
                  />

                  <Button
                    type="button"
                    variant="destructive"
                    className="mt-3 flex items-center gap-2"
                    onClick={() => removeItem(index)}
                  >
                    <Trash2 className="h-4 w-4 text-white" /> Remover Item
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <Button type="submit" className="w-full">
          {mode === 'create' ? 'Cadastrar Doação' : 'Salvar Alterações'}
        </Button>
      </div>
    </form>
  );
}
