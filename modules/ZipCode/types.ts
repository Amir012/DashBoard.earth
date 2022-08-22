import { Nodes } from 'modules/types';

export interface ZipCodes {
  zipCodes: Nodes<Zip>;
}

interface Zip {
  zip: number;
}
