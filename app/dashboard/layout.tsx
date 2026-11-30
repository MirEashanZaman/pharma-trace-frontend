import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Operations Console | PharmaTrace',
  description: 'Multi-stakeholder pharmaceutical supply chain console for batch registration, cold-chain telemetry, and GxP compliance.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/dashboard',
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
