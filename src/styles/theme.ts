export const theme = {
  colors: {
    background: "#FAF9F6",
    surface: "#FFFFFF",
    primary: "#242424",
    secondary: "#858585",
    border: "#EAE8E2",
    accent: "#343434",
    muted: "#F1F0EC",
  },

  typography: {
    fontFamily: "'DM Sans', sans-serif",
  },

  radius: {
    small: "8px",
    medium: "14px",
    large: "20px",
    full: "999px",
  },

  spacing: {
    small: "8px",
    medium: "16px",
    large: "24px",
    xlarge: "40px",
  },
};

export type Theme = typeof theme;
