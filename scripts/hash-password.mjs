import { randomBytes, scryptSync } from "node:crypto";
import readline from "node:readline";

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

const argPassword = process.argv[2];

if (argPassword) {
  console.log(hashPassword(argPassword));
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter admin password to hash: ", (answer) => {
  rl.close();
  const trimmed = answer.trim();
  if (trimmed.length < 12) {
    console.error("Error: Password must be at least 12 characters.");
    process.exit(1);
  }
  console.log("\nADMIN_PASSWORD_HASH=" + hashPassword(trimmed));
});
