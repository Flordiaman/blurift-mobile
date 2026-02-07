process.env.NODE_ENV = "development";
import("tsx/cli").then(() => {
  process.argv.push("server/index.ts");
});
