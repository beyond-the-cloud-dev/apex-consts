import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import AiSkillExample from "./components/AiSkillExample.vue";
import BTCFooter from "./components/BTCFooter.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "home-features-before": () => h(AiSkillExample),
      "layout-bottom": () => h(BTCFooter, { context: "apex-consts" }),
    });
  },
  enhanceApp({ app }) {
    app.component("BTCFooter", BTCFooter);
  },
};
