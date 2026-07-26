import { redirect } from 'next/navigation';

// Legacy route. The link flow now lives under /dashboard/link.
export default function LinkMinecraftRedirect() {
  redirect('/dashboard/link');
}
