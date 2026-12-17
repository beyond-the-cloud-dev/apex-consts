import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import AiSkillExample from "./components/AiSkillExample.vue";
import AiSkillsEyebrow from "./components/AiSkillsEyebrow.vue";
import BTCFooter from "./components/BTCFooter.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "home-hero-info-before": () => h(AiSkillsEyebrow),
      "layout-bottom": () => h(BTCFooter, { context: "apex-consts" }),
    });
  },
  enhanceApp({ app }) {
    app.component("AiSkillExample", AiSkillExample);
    app.component("BTCFooter", BTCFooter);
  },
};
