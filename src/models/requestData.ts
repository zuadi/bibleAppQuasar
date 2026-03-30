export type RequestData = {
  mainTranslation: string;
  translations: string[];
  sameDocument: boolean;
  sermon: string;
  pastor: string;
  output: string;
  verses: string;
};

export const defaultRequest = <RequestData>{
  mainTranslation: '',
  translations: [],
  sameDocument: false,
  sermon: '',
  pastor: '',
  output: '',
  verses: '',
};
