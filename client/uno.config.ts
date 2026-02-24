import { defineConfig, presetWind4, presetIcons } from "unocss";

export default defineConfig({
  presets: [
    presetWind4({
      dark: { dark: '[data-theme="dark"]' },
      preflights: {
        reset: true,
      },
    }),
    presetIcons({
      extraProperties: {
        display: "inline-block",
        "vertical-align": "middle",
      },
    }),
  ],
});
