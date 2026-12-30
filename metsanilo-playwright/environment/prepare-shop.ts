/**
 * Downloads and builds the shop, so the tests run against the same kind of build as production.
 *
 *   npm run shop:prepare              the main branch
 *   npm run shop:prepare -- <ref>     a branch, a tag or a commit
 *
 * With METSANILO_PLATFORM_DIR set, it builds that checkout as it is.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { newPassword, newSecret, ownCheckout, platformDirectory, shopEnvironment } from "./settings.ts";
import { refuseEnvFiles, runInShop } from "./shop-commands.ts";

const repository = "https://github.com/ttran1410/metsanilo-platform.git";
const ref = process.argv[2] ?? process.env.METSANILO_PLATFORM_REF ?? "main";

if (!ownCheckout) {
  if (!existsSync(platformDirectory)) {
    mkdirSync(platformDirectory);
    runInShop("git", ["init", "--quiet"], process.env);
  }
  runInShop("git", ["fetch", "--quiet", "--depth", "1", repository, ref], process.env);
  runInShop("git", ["checkout", "--quiet", "--force", "FETCH_HEAD"], process.env);
}
refuseEnvFiles();

const environment = shopEnvironment({ admin: newPassword(), auth: newSecret() });
if (!ownCheckout) installPackages();
runInShop("npm", ["run", "build"], environment);

const commit = spawnSync("git", ["log", "-1", "--format=%h %s"], {
  cwd: platformDirectory,
  encoding: "utf8",
});
console.log(`\nThe shop is ready: ${commit.stdout.trim()}`);

/** Installs only when the shop's package list or the Node.js version changed. */
function installPackages() {
  const wanted = `${process.version} ${readFileSync(join(platformDirectory, "package-lock.json"), "utf8")}`;
  const hash = createHash("sha256").update(wanted).digest("hex");
  const marker = join(platformDirectory, "node_modules", ".installed-for");
  if (existsSync(marker) && readFileSync(marker, "utf8") === hash) return;
  // With NODE_ENV=production, npm would leave out the packages that build the shop.
  runInShop("npm", ["ci", "--no-audit", "--no-fund"], { ...environment, NODE_ENV: undefined });
  writeFileSync(marker, hash);
}
