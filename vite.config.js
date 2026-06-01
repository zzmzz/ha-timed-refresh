export default {
  build: {
    lib: {
      entry: "src/main.ts",
      formats: ["es"],
      fileName: () => "ha-timed-refresh.js",
    },
  },
};
