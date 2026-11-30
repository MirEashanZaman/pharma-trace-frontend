import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise Authentication | PharmaTrace',
  description: 'Role-based access control and Web3 cryptographic signature authentication for authorized pharmaceutical stakeholders.',
  alternates: {
    canonical: 'https://pharmatrace.enterprise/login',
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
