"use client";

import { useAuth } from "@/hooks/useAuth";
import { JusCashDashboard } from "@/components/dashboard/juscash-dashboard";

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  return <JusCashDashboard user={user} onSignOut={signOut} />;
}
