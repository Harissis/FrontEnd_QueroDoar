'use client';

import useAppForm from '@/lib/hooks/useAppForm';
import { SubmitHandler, FormProvider } from 'react-hook-form';
import { FormValues } from '@/types/form';
import { useRouter } from 'next/navigation';

export default function Provider({ children }: FormProviderProps) {
  const router = useRouter();

  const methods = useAppForm({
    name: '',
    email: '',
    phone: '',
    category: undefined, // ✔️ CORRETO
    items: [],           // ✔️ array vazio permitido
    photo: undefined     // ✔️ permitido
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const isValid =
      !!data.name &&
      !!data.email &&
      !!data.phone;

    if (isValid) {
      router.push('/thank-you');
    } else {
      router.replace('/info');
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-full">
        {children}
      </form>
    </FormProvider>
  );
}

interface FormProviderProps {
  children: React.ReactNode;
}
