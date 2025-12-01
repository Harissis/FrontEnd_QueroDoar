export interface DonationItem {
  itemName: string;
  condition: string;
  size?: string;
  quantity: number;
  notes?: string;
  photo: File | null; // aceita null corretamente
}

export interface FormValues {
  name: string;
  email: string;
  phone: string;

  category: 'roupas' | 'calcados' | 'brinquedos' | ''; // permite inicial vazio

  items: DonationItem[];

  // campos temporários usados no formulário de addons
  itemName: string;
  condition: string;
  size?: string;
  quantity: number;
  notes?: string;

  // input de upload usa FileList, e pode ser null
  photo: FileList | null;
}
