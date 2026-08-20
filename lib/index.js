import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "防盗措施";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "anti_theft",
    description: "防盗措施：按参数返回明确建议。",
    parameters: {"floor":{"type":"number","description":"楼层，默认5"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const floor = Number(a.floor || 5);
  return { output: { floor, advice: floor <= 3 ? "低层必装防盗窗/纱窗，夜间锁门窗" : "高层也别大意（攀爬/技术开锁），换C级锁芯", note: "防盗：换C级锁芯（防技术开锁）、门窗报警器、长期外出勿贴快递单暴露、装可视门铃。" } };
})(args),
  }));
}

export { apply, inject, name };
