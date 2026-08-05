import type { Metadata } from 'next';
import TicketsClient from './TicketsClient';

export const metadata: Metadata = {
  title: 'Support Tickets',
  description:
    'Submit a support ticket for billing, bugs, account issues, or general help. Our staff reviews every ticket. Response times are averages, not guarantees.',
  alternates: { canonical: '/support/tickets' },
};

export default function TicketsPage() {
  return <TicketsClient />;
}
