import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Point-of-Care Dispense | PharmaTrace',
  description: 'Real-time pharmacy dispensing verification, counterfeit detection, and DSCSA compliance.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/dispense',
  },
};

export default function DispenseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
