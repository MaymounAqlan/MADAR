"use client";

import { useRouter, usePathname, useParams as useNextParams } from 'next/navigation';

export function useNavigate() {
  const router = useRouter();
  return (path: string | number) => {
    if (typeof path === 'number') {
      if (path === -1) router.back();
      else router.forward();
    } else {
      router.push(path);
    }
  };
}

export function useLocation() {
  const pathname = usePathname();
  return { pathname, search: '', hash: '', state: null };
}

export function useParams() {
  return useNextParams();
}
