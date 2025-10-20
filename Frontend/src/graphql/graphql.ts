import { gql } from "@apollo/client";

export const getMessage = gql`
  query GetMessages {
    GetMessages {
      id
      title
      message
      category
      createtime
      isreply
    }
  }
`;

interface message {
    id: string;
    title: string;
    message: string;
    category: string;
    createTime: string;
    isreply: string;
}

interface GetMessages {
    Message: message;
}
