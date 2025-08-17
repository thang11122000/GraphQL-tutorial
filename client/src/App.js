import React from "react";
import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";
import DisplayData from "./DisplayData";

const App = () => {
  const client = new ApolloClient({
    uri: "localhost:4000/graphql",
    cache: new InMemoryCache(),
  });
  return (
    <ApolloProvider client={client}>
      <DisplayData />
    </ApolloProvider>
  );
};

export default App;
