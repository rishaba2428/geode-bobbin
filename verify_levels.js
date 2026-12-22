const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(js);
const configs = eval(js.match(/const configs=(\[[\s\S]*?\]);/)[1]);
function solve(cfg) {
  function dfs(x, y, idx, vis) {
    if (idx === cfg.target.length) return [[x, y]];
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || nx >= 5 || ny < 0 || ny >= 5) continue;
      if (vis.has(nx + "," + ny)) continue;
      if (cfg.grid[ny][nx] !== cfg.target[idx]) continue;
      vis.add(nx + "," + ny);
      const r = dfs(nx, ny, idx + 1, vis);
      if (r) return [[x, y], ...r];
      vis.delete(nx + "," + ny);
    }
    return null;
  }
  return dfs(cfg.start[0], cfg.start[1], 0, new Set([cfg.start[0] + "," + cfg.start[1]]));
}
if (configs.length !== 5) process.exit(1);
configs.forEach((c, i) => {
  const sol = solve(c);
  console.log(`Level ${i + 1} (${c.name}): ${sol ? "SOLVABLE " + JSON.stringify(sol) : "UNSOLVABLE"}`);
  if (!sol) process.exit(1);
});
