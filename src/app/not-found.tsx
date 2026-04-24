"use client";
import { NotFoundPage } from '@/components/ErrorHandling';

export default function NotFound() {
  return (
    <NotFoundPage
      title="Page Not Found"
      message="The page you're looking for doesn't exist or has been moved. Let's get you back on track!"
      showHomeButton={true}
    />
  );
}
