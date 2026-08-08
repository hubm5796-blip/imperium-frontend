import type { Metadata } from 'next';

// Admin-only internal wiki. Never indexed by search engines and never linked
// from site navigation — staff share the URL directly. The robots metadata
// here is belt-and-suspenders alongside the robots.ts disallow entry.
export const metadata: Metadata = {
  title: 'Staff Admin Wiki',
  description: 'Internal admin guide for ImperiumMC staff. Not publicly linked.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  alternates: { canonical: '/wiki/admin' },
};

export default function WikiAdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
