const { spawn } = require("child_process");

const run = (name, command, args, cwd) => {
  const child = spawn(command, args, {
    cwd,
    shell: true,
    stdio: "inherit"
  });

  child.on("close", (code) => {
    if (code !== 0) {
      console.log(`${name} stopped with code ${code}`);
    }
  });

  return child;
};

const backend = run("backend", "npm", ["start"], "backend");
const frontend = run("frontend", "npm", ["start"], "frontend");

process.on("SIGINT", () => {
  backend.kill();
  frontend.kill();
  process.exit();
});
