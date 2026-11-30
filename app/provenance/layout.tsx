import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Supply Chain Provenance DAG | PharmaTrace',
  description: 'Interactive cryptographic directed acyclic graph (DAG) tracing medicine custody and sensor telemetry.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/provenance',
  },
};

export default function ProvenanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
