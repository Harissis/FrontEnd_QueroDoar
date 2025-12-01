'use client';

import Image from 'next/image';
import { QRCodeCanvas } from 'qrcode.react';
import Link from 'next/link';
import thankYouIcon from '@/images/icon-thank-you.svg';

export default function ThankYouPage() {
  return (
    <section className="w-full flex justify-center items-center px-4 py-6">
      <div
        className="bg-white rounded-lg w-full max-w-3xl flex flex-col items-center text-center"
        style={{ height: '500px', padding: '36px 28px' }}
      >
        <Image src={thankYouIcon} alt="" className="w-[64px] mb-5" />

        <h1 className="text-2xl font-bold" style={{ color: '#222' }}>
          Obrigado pela sua doação!
        </h1>

        <p className="text-cool-gray text-base mt-3 max-w-lg leading-snug">
          Sua doação foi registrada com sucesso.<br />
          <strong>Apresente o PDF gerado ao entregar sua doação.</strong>
        </p>

        <div className="bg-white rounded-xl mt-6 shadow-lg p-3">
          <QRCodeCanvas value="DOACAO-000329" size={132} />
        </div>

        <div className="mt-auto">
          <Link
            href="/"
            className="bg-[#fa525b] text-white px-8 py-3 rounded-lg text-base hover:opacity-90"
          >
            Fazer nova doação
          </Link>
        </div>
      </div>
    </section>
  );
}
