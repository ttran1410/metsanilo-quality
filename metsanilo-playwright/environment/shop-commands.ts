import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { platformDirectory } from "./settings.ts";

/** Runs one command in the shop's folder and stops when it fails. */
export function runInShop(command: string, args: string[], env: NodeJS.ProcessEnv) {
  const { status, error } = spawnSync(command, args, { cwd: platformDirectory, env, stdio: "inherit" });
  if (error) throw error;
  if (status !== 0) throw new Error(`"${command} ${args.join(" ")}" failed with exit code ${status}`);
}

/** Next.js reads .env files by itself. One with real settings could connect the tests to a real shop. */
export function refuseEnvFiles() {
  if (!existsSync(platformDirectory))
    throw new Error("The shop is not prepared yet. Run: npm run shop:prepare");
  const found = readdirSync(platformDirectory).filter(
    (name) => /^\.env/.test(name) && name !== ".env.example",
  );
  if (found.length) {
    throw new Error(
      `Refusing to use ${platformDirectory}: it contains ${found.join(", ")}. Use a clean checkout.`,
    );
  }
}
