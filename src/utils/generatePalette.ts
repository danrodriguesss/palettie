import type { Color } from "../types/palette";
import { getColorName } from "./getColorName";

export const hslToHex = (
  hue: number,
  saturation: number,
  lightness: number,
): string => {
  const s = saturation / 100;
  const l = lightness / 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    r = c;
    g = x;
  } else if (hue < 120) {
    r = x;
    g = c;
  } else if (hue < 180) {
    g = c;
    b = x;
  } else if (hue < 240) {
    g = x;
    b = c;
  } else if (hue < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (value: number) =>
    Math.round((value + m) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};

export const generatePalette = (): Color[] => {
  // Escolhe um matiz aleatório entre 0 e 359
  const baseHue = Math.floor(Math.random() * 360);

  // Define os intervalos entre as cores
  const hueOffsets = [-40, -20, 0, 20, 40];

  // Define a luminosidade de cada cor
  const lightnessValues = [38, 48, 58, 68, 78];

  const usedNames = new Set<string>();

  return hueOffsets.map((offset, index) => {
    const hue = (baseHue + offset + 360) % 360;
    const saturation = 55;
    const lightness = lightnessValues[index];

    const hex = hslToHex(hue, saturation, lightness);

    const name = getColorName(hue, saturation, lightness, usedNames);

    usedNames.add(name);
    return {
      name,
      hex,
    };
  });
};
