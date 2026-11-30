import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verify Medicine Authenticity | PharmaTrace',
  description: 'Instant zero-knowledge verification of pharmaceutical barcode serials, GS1 digital twins, and cold-chain compliance.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/verify',
  },
};

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
