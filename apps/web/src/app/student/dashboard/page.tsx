"use client";
import { StudentDashboard } from '@/components/StudentDashboard';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  return <StudentDashboard subScreen="dashboard" onSubNavigate={(s) => router.push(`/student/${s}`)} />;
}
