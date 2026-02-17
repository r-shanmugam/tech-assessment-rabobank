export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  details?: string;
  links: {
    patch: {
      small: string;
      large: string;
    };
    webcast: string;
  };
}
