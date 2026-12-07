export interface Color {
  name: string;
  hex: string;
}

export interface PaletteRequest {
  prompt: string;
}

export interface PaletteResponse {
  colors: Color[];
  description?: string;
}