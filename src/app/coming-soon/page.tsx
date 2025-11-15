export const dynamic = 'force-static';

import Link from 'next/link';
import VanhsyaLogoNew from '@/components/VanhsyaLogoNew';

export default function ComingSoonPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-2xl w-full text-center">
        <div className="flex justify-center mb-6">
          <VanhsyaLogoNew size={72} />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">We’re Preparing For A Post‑Quantum Future</h1>
        <p className="text-gray-600 mb-6">
          Our platform is undergoing a security-first transition to post‑quantum cryptography.
          During this maintenance window, most pages are temporarily unavailable.
        </p>
        <div className="modern-card p-6 mb-6">
          <p className="text-sm text-gray-700">
            Maintenance mode is active. Some services may be limited. Thank you for your patience while we
            upgrade core systems for next‑generation resilience.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Link href="/" className="btn-secondary">Go to Homepage</Link>
          <a href="mailto:contact@vanhsya.com" className="btn-primary">Contact Support</a>
        </div>
        <p className="text-xs text-gray-500 mt-6">Status: Post‑quantum transition in progress • Updated regularly</p>
      </div>
    </main>
  );
}

