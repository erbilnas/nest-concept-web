import type { Theme } from "vitepress";
import Layout from "./Layout.vue";
import "./style.css";

export default {
  Layout,
  enhanceApp() {
    // App-wide enhancements go here when needed.
  },
} satisfies Theme;
