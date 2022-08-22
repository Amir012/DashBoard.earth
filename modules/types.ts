export interface Nodes<T> {
  nodes: T[];
  totalCount?: number;
}

export interface Duration {
  seconds: number;
  minutes: number;
  hours: number;
}

export interface File {
  url: string;
  mime: string;
}
