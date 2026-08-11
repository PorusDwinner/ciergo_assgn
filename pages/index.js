import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {

  const [disclaimer, setdisclaimer] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!router) {
      router.push('/finance/bookings');
    };
  }, [router]);

  return (
    <div>
      {
        disclaimer && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              height: '100vh',
              alignItems: 'center',
            }}
          >
            <p>This is candidat evaluation project only and remains the intellactual property of the author. Any commercial use without compensation will invite legal action under Indian copyright act.</p>
            <button
              onClick={() => {
                router.push('/finance/bookings');
                setdisclaimer(false);
              }}
              style={{
                padding: '10px 20px',
                fontSize: '16px',
                cursor: 'pointer',
                marginTop: '20px',
              }}
            >
              I Agree
            </button>
          </div>
        )
      }
    </div>
  );
}
