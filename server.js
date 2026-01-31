import "dotenv/config"
import express from 'express';
import mongoose from "mongoose";
import { graphqlHTTP } from 'express-graphql';
import schema from './schema.js';
import root from "./resolvers.js"

async function connectDB () {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected!")
    } catch (error) {
        console.error('Mongo connection failed', error);
        process.exit(1);
    }
}
const app = express();

const PORT = 3002;

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}/graphql`);
        console.log(`GraphiQL available at http://localhost:${PORT}/graphiql`);
    });
})