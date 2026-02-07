const { execSync } = require("child_process");
console.log("Installing dependencies...");
execSync("npm install", { stdio: "inherit" });
console.log("\nSetup complete! Next steps:");
console.log("  npm run build   - Build for production");
console.log("  npm start        - Start production server");
console.log("  npm run dev      - Start development server");
