import { useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';

// Pages opt in with `Page.auth = true`; anything else renders as-is.
const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { status } = useSession();

  useEffect(() => {
    if (status === 'unauthenticated') signIn('spotify');
  }, [status]);

  if (status === 'authenticated') return <>{children}</>;

  return (
    <div className='flex h-[calc(100vh-65px)] items-center justify-center'>
      <span className='font-bold'>
        {status === 'loading' ? 'Loading…' : 'Redirecting to Spotify…'}
      </span>
    </div>
  );
};

export default AuthGuard;
