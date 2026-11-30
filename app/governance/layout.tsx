import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Regulatory Governance & Timelock | PharmaTrace',
  description: 'Decentralized pharmaceutical governance, regulatory emergency halts, and GxP compliance timelocks.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/governance',
  },
};

export default function GovernanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
