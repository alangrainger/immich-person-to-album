export interface Config {
  immichServer: string;
  schedule: string;
  users: User[]
}

export interface User {
  apiKey: string;
  personLinks: LinkConfig[]
}

export type Logic = 'AND' | 'OR'

/**
 * A person-album link as written in the config file
 */
export interface LinkConfig {
  description?: string;
  albumId: string;
  personIds?: string[];
  /** Old single-person field. `normaliseLink` changes it to `personIds`. */
  personId?: string;
  logic?: Logic;
  excludePersonIds?: string[];
  noOtherPeople?: boolean;
  removeUnmatched?: boolean;
  /** Only assets taken on or after this date (ISO 8601) */
  takenAfter?: string;
  /** Only assets taken before this date (ISO 8601) */
  takenBefore?: string;
}

/**
 * A person-album link with the defaults applied and the fields checked
 */
export interface Link {
  description?: string;
  albumId: string;
  personIds: string[];
  logic: Logic;
  excludePersonIds: string[];
  noOtherPeople: boolean;
  removeUnmatched: boolean;
  /** Dates in the UTC format that the Immich API expects */
  takenAfter?: string;
  takenBefore?: string;
}
