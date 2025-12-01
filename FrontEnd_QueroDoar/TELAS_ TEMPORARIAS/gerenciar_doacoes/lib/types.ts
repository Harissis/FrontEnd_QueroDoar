// Representa um item dentro de uma doação
export type DonationItem = {
  itemName: string;
  condition: string;
  size?: string;
  quantity: number;
  notes?: string;
  photo?: File | null; 
};

// Representa uma doação inteira
export type Donation = {
  id: number;
  name: string;
  email: string;
  phone: string;

  category: 'roupas' | 'calcados' | 'brinquedos';

  date: string; // yyyy-MM-dd (ex: "2025-11-28")

  status: 'pendente' | 'concluida';

  items: DonationItem[];
};
