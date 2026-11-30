import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cloud Storage & IPFS Dossiers | PharmaTrace',
  description: 'Decentralized tamper-evident eCTD regulatory dossiers and Certificates of Analysis pinned to IPFS and smart contracts.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/cloud',
  },
};

export default function CloudLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
