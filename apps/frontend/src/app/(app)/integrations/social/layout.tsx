import { ReactNode } from 'react';
import type { Metadata } from 'next';

/*
 * BookPay: the one Postiz page a merchant passes through. They arrive here
 * from the platform's approval screen and are sent on to BookPay, or pick
 * a page here first for Facebook, Instagram (business) and LinkedIn pages.
 * Everything else in this fork is upstream Postiz; keep this patch small so
 * it carries across upgrades.
 *
 * The footer link to the source is what the AGPL asks of a modified copy
 * that people use over the network.
 */

export const metadata: Metadata = {
  title: 'Connecting your account · BookPay',
};

const home = () => process.env.BRAND_HOME_URL || 'https://bookpay.link/app';

export default async function IntegrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-[#002A25] flex flex-col flex-1 min-h-screen w-screen">
      <header className="flex items-center gap-[12px] px-[24px] pt-[24px] relative z-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bookpay-mark.svg" alt="" width={36} height={36} />
        <span className="text-white text-[20px] font-semibold tracking-[-0.01em]">
          BookPay
        </span>
      </header>
      <div className="flex flex-1">{children}</div>
      <footer className="flex justify-center gap-[20px] pb-[20px] text-[13px] text-white/60 relative z-20">
        <a href={home()} className="underline underline-offset-2 hover:text-white">
          Back to BookPay
        </a>
        <a
          href="https://github.com/alxameen/postiz-app/tree/bookpay/v2.26.1"
          className="underline underline-offset-2 hover:text-white"
        >
          Source code
        </a>
      </footer>
    </div>
  );
}
