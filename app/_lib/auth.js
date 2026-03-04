import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import {getGuest, createGuest} from "./data-service";

const authConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    authorized({auth}) {
      return !!auth?.user;
    },
    async signIn({user, account, profile}) {
      try {
        const exisistingGuest = await getGuest(user.email);
        if (!exisistingGuest) {
          await createGuest({email: user.email, fullName: user.name});
        }
        return true;
      } catch (err) {
        console.error(err);
        return false;
      }
    },
    async session({session, user}) {
      const guest = await getGuest(session.user.email);
      session.user.guestId = guest.id;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut,
  handlers: {GET, POST},
} = NextAuth(authConfig);
