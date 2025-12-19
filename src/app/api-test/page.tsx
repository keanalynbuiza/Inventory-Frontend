'use client';

import { useEffect, useState } from 'react';

export default function ApiTestPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch('/api/health', {
          method: 'GET',
          credentials: 'include',
          headers: {
            Accept: 'application/json',
          },
        });

        const json = await res.json();

        if (!res.ok) {
          setError(json?.message || `Request failed with status ${res.status}`);
          setData(json);
          return;
        }

        setData(json);
      } catch (e: any) {
        setError(e?.message || 'Request failed');
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold text-gray-900">API Test</h1>
      <p className="mt-2 text-sm text-gray-600">
        This page calls <code className="font-mono">GET /api/health</code> on load.
      </p>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4">
        {loading ? (
          <div className="text-sm text-gray-600">Loading...</div>
        ) : error ? (
          <div className="text-sm text-red-700">{error}</div>
        ) : (
          <div className="text-sm text-green-700">OK</div>
        )}

        <pre className="mt-4 overflow-auto rounded bg-gray-50 p-3 text-xs text-gray-800">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
}
