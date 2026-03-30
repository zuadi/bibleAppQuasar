export type ErrorResponse = {
  response: {
    data: {
      data: {
        notFound: boolean;
        notFoundList: string[];
      };
      error: string;
    };
  };
};
