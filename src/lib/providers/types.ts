export interface ProviderRequest {
  prompt: string;
  model?: string;
  stream?: boolean;
  // additional fields as needed
}

export interface ProviderResponse {
  text?: string;
  stream?: AsyncIterable<string>;
  metadata?: Record<string, any>;
}
