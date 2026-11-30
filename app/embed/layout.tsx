import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verification Widget | PharmaTrace',
  description: 'Embeddable zero-knowledge medicine provenance verification widget for enterprise portals.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/embed/verify',
  },
};

export default function EmbedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
