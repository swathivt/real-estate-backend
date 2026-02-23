import { prisma } from "./src/config/db.js";

export const resolvers = {
  Query: {
    leads: async () => {
      return await prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
      });
    },
  },

  Mutation: {
    createLead: async (_, args) => {
      return await prisma.lead.create({
        data: {
          ...args,
        },
      });
    },
  },
};