"use client";
import { UniversityDashboard } from '@/components/UniversityDashboard';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  return <UniversityDashboard subScreen="dashboard" />;
}
