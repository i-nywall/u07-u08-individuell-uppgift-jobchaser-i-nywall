// simple version of google json response
// https://google.github.io/styleguide/jsoncstyleguide.xml

export type ApiResponse =
  | {
      data: Data;
      error: never;
    }
  | {
      data: never;
      error: Error;
    };

export interface Data {
  deleted?: true;
  items?: { [key: string]: unknown }[];
  [key: string]: unknown;
}

export interface Error {
  code: number;
  message: string;
  errors?: {
    message?: string;
    reason?: string;
    domains?: string;
  }[];
}
