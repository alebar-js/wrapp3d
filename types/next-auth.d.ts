import NextAuth, { User } from 'next-auth';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: User;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    /** Spotify refresh token; exchanged for an access token on every API call. */
    refreshToken?: string;
  }
}
