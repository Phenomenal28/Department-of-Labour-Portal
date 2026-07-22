"use client";

import { useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import PortalLayout from "@/components/portal/PortalLayout"
import ScrollToTop from "@/components/ScrollToTop"
import { useRouter } from "next/navigation";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { isLoadingAuth, isLoadingPublicSettings, authError } = useAuth();
  const router = useRouter();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gov-cream">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-gov-green/20 border-t-gov-green rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-muted-foreground">Loading portal...</p>
        </div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      router.push('/login');
      return null;
    }
  }

  return (
    <>
      <ScrollToTop />
      <PortalLayout>{children}</PortalLayout>
    </>
  )
}
