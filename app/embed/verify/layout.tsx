import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Embeddable Verification Widget | PharmaTrace',
  description: 'Embeddable zero-knowledge medicine provenance verification widget for enterprise portals.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/embed/verify',
  },
};

export default function EmbedVerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
