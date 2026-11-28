import { Plugin } from "@opencode/plugin";

const BUDGET = 2;

export default Plugin.define({
  id: "check-budget",
  async setup(ctx) {
    const runs = new Map<string, number>();
    await ctx.permission.hook("evaluate", (event) => {
      if (event.action !== "shell") return;
      if (!event.resources.some((resource) => /\bmake check\b/.test(resource))) return;
      const count = (runs.get(event.sessionID) ?? 0) + 1;
      runs.set(event.sessionID, count);
      if (count > BUDGET) {
        event.effect = "deny";
        event.message = `Бюджет исчерпан: ${BUDGET} запуска make check в сессии. Отчитайся о блокировке с выводами обоих запусков.`;
      }
    });
  },
});
