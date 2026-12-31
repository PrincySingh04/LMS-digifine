import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { admin } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements, userAc } from "better-auth/plugins/admin/access";
import { PASSWORD_MESSAGE, PASSWORD_REGEX } from "./password";
import { prisma } from "./prisma";

const ac = createAccessControl(defaultStatements);
const paths = ["/admin/create-user", "/admin/set-user-password", "/change-password", "/reset-password"];

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "mysql" }),
  emailAndPassword: { enabled: true, disableSignUp: true },
  user: {
    additionalFields: {
      mustChangePassword: { type: "boolean", defaultValue: true, input: false },
      isActive: { type: "boolean", defaultValue: true, input: false },
    },
  },
  rateLimit: { enabled: true, customRules: { "/sign-in/email": { window: 60, max: 5 } } },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (!paths.includes(ctx.path)) return;
      const password = ctx.body?.newPassword ?? ctx.body?.password;
      if (password && !PASSWORD_REGEX.test(password)) {
        throw new APIError("BAD_REQUEST", { message: PASSWORD_MESSAGE });
      }
    }),
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await prisma.user.findUnique({ where: { id: session.userId } });
          if (!user?.isActive) throw new APIError("FORBIDDEN", { message: "Your account is disabled." });
        },
      },
    },
  },
  plugins: [
    admin({
      ac,
      roles: {
        admin: ac.newRole(adminAc.statements),
        instructor: ac.newRole(userAc.statements),
        student: ac.newRole(userAc.statements),
      },
      defaultRole: "student",
    }),
  ],
});
