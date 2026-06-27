'use client';

import { RomeLayout } from '@/components/RomeLayout';
import { RomeCard } from '@/components/RomeCard';
import { RomeButton } from '@/components/RomeButton';
import { colors, typography } from '@/theme/design-system';

export default function TicketsPage() {
  return (
    <RomeLayout user={null}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: colors.charcoal[900], fontFamily: typography.fontFamily.serif }}>
            Support Tickets
          </h1>
          <p style={{ color: colors.charcoal[600] }}>Get help from our support team</p>
        </div>

        <RomeCard>
          <h2 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>Create a Ticket</h2>
          <RomeButton variant="primary">New Ticket</RomeButton>
        </RomeCard>

        <RomeCard>
          <p style={{ color: colors.charcoal[600] }}>No open tickets. We'\''re here if you need us!</p>
        </RomeCard>
      </div>
    </RomeLayout>
  );
}


