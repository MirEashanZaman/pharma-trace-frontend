import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Operator Identity & Credentials | PharmaTrace',
  description: 'Manage authorized enterprise stakeholder credentials, delegated signing authorities, and cryptographic keys.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/profile',
  },
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
