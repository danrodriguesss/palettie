import { api } from "./api";
import type { PaletteRequest, PaletteResponse } from "../types/palette";

export const generatePalette = async (
  prompt: string,
): Promise<PaletteResponse> => {
  const request: PaletteRequest = {
    prompt,
  };

  const response = await api.post<PaletteResponse>("/palettes", request);

  return response.data;
};
