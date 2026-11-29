import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import MeetingDetails from '@/components/MeetingDetails';
import { getMeetingById } from '@/lib/meetings-db';
import type { SacramentMeeting } from '@/lib/types';
import type { Metadata } from 'next';
import MeetingDetailsSkeleton from '@/components/MeetingDetailsSkeleton';

export const metadata: Metadata = {
  title: 'one meeting details',
};

export default function MeetingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <div className="hero">
        <h2>Meeting Details</h2>
        <p>View details for a specific sacrament meeting</p>
      </div>

      <Suspense fallback={<MeetingDetailsSkeleton />}>
        <MeetingDetailsContent params={params} />
      </Suspense>
    </div>
  );
}

async function MeetingDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // ✅ DIRECT CALL - no fetch, no headers, no baseUrl
  const meeting: SacramentMeeting | null = await getMeetingById(Number(id));

  if (!meeting) {
    notFound()
  }

  return (
    <div className="quick-links">
      <MeetingDetails meeting={meeting} />
      
    </div>
  );
}