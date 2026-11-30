import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Carrier Collateral & Staking | PharmaTrace',
  description: 'Cold-chain carrier performance bonds, automated slashing for temperature excursions, and staking pool.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/staking',
  },
};

export default function StakingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
