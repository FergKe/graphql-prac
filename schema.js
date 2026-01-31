import { buildSchema } from "graphql";

const schema = buildSchema(`
    type Product {
        id: ID!
        productName: String!
        price: Float!
    }
    
    type Order {
        id: ID!
        products: [Product!]!
        total: Float!
    }

    type Query {
       getAllProducts: [Product!]
       getProduct(id: ID!): Product
       
       getAllOrders: [Order!]
       getOrder(id: ID!): Order
    }
    
    type Mutation {
        createProduct(productName: String!, price: Float!): Product
        createOrder(products: [ID!]!, total: Float!): Order
        updateProduct(id: ID!, productName: String!, price: Float!): Product
        deleteProduct(id: ID!): Product
        updateOrder(id: ID!, products: [ID!]!, total: Float!): Order
        deleteOrder(id: ID!): Order
    }
`);

export default schema;