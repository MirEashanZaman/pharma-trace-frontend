import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Commercial Delivery Escrow | PharmaTrace',
  description: 'Automated multi-sensor consensus delivery escrows and condition-dependent smart contract settlement.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/escrow',
  },
};

export default function EscrowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
