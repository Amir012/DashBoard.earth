import { gql } from '@apollo/client';

export const GET_ZIP_CODES_GEOBOX = gql`
  query GetZipCodeBbox {
    zipCodes {
      nodes {
        bbox {
          geojson
        }
        zip
      }
    }
  }
`;
