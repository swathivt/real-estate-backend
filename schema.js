export const typeDefs = `#graphql

type Lead {
  id: ID!
  firstName: String!
  lastName: String
  email: String!
  phone: String!
  budgetMin: Int
  budgetMax: Int
  preferredArea: String
  propertyType: String
  createdAt: String
}

type Query {
  leads: [Lead]
}

type Mutation {
  createLead(
    firstName: String!
    lastName: String
    email: String!
    phone: String!
    budgetMin: Int
    budgetMax: Int
    preferredArea: String
    propertyType: String
  ): Lead
}
`;