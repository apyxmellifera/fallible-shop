// src/types/common.types.ts

/**
 * Common utility types used across the application
 */


// Generic ID type
export type ID = string | number
export interface Image {
  id: ID
  url: string
  alt?: string
  thumbnail?: string
}

