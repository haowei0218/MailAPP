import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'


/**ApolloClient 需要一個快取策略來儲存 GraphQL 資料，最常用的是 InMemoryCache */
export const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:4200/graphql" }),
  cache: new InMemoryCache()
})

createRoot(document.getElementById('root')!).render(
  <ApolloProvider client={client}>
    <StrictMode>
      <App />
    </StrictMode>
  </ApolloProvider>
  ,
)
