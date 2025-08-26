#!/usr/bin/env node
import { Command } from "commander";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const program = new Command();

// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Instead of dist/templates → resolve relative to project root
const projectRoot = path.resolve(__dirname, "..", "src"); // points to src/
const templatesDir = path.join(projectRoot, "templates");

program
  .command("add <component>")
  .description("Add a UI component to your project")
  .action((component) => {
    const templatePath = path.resolve(templatesDir, `${component}.tsx`);
    const targetDir = path.resolve(process.cwd(), "components/ui");
    const targetPath = path.join(targetDir, `${component}.tsx`);

    if (!fs.existsSync(templatePath)) {
      console.error(`❌ Component template "${component}" not found at ${templatePath}`);
      process.exit(1);
    }

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    fs.copyFileSync(templatePath, targetPath);
    console.log(`✅ Added ${component} → components/ui/${component}.tsx`);
  });

program.parse();
