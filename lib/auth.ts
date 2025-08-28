import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins"
import { resend } from "./resend";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql"
  }),
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET
    }
  },
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {

        const { data, error } = await resend.emails.send({
          from: 'MabuPongram <onboarding@resend.dev>',
          to: [email],
          subject: 'Hi, Mabu Pongram- Verify your email',
          html: `<h1>Your verification code is <strong>${otp}</strong></h1>`,
        }); 
      },
    })
  ]
});