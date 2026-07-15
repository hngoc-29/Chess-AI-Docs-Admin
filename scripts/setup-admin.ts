/**
 * Admin Setup Script
 * 
 * This script creates the first admin user in the system.
 * Requires ADMIN_SETUP_SECRET to run (security measure).
 * 
 * Usage:
 *   tsx scripts/setup-admin.ts
 */

import * as readline from "readline";
import path from "path";
import dotenv from "dotenv";

// Cấu hình đường dẫn cụ thể tới tệp .env.local
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const REQUIRED_SECRET = process.env.ADMIN_SETUP_SECRET;

interface SetupData {
    email: string;
    password: string;
    displayName: string;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function question(prompt: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

async function registerUser(data: SetupData) {
    try {
        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || errorData.message || `HTTP ${response.status}: ${response.statusText}`);
        }

        return response.json();
    } catch (error: any) {
        if (error.message) throw error;
        throw new Error(`Network error: ${error.code || 'Unable to connect to backend'}`);
    }
}

async function loginUser(email: string, password: string) {
    try {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || errorData.message || `HTTP ${response.status}: ${response.statusText}`);
        }

        return response.json();
    } catch (error: any) {
        if (error.message) throw error;
        throw new Error(`Network error: ${error.code || 'Unable to connect to backend'}`);
    }
}

async function updateUserRole(userId: string, token: string) {
    // Direct database update would require DB client
    // For now, show manual SQL command
    console.log("\n⚠️  Manual Step Required:");
    console.log("Run this SQL query in your database:\n");
    console.log(`UPDATE users SET role = 'admin' WHERE id = '${userId}';`);
    console.log("\nFor Turso database:");
    console.log(`turso db shell YOUR_DATABASE_NAME`);
    console.log(`Then execute the UPDATE query above.\n`);
}

async function main() {
    console.log("🔐 Chess Online - Admin Setup Script\n");

    // Check secret
    if (!REQUIRED_SECRET) {
        console.error("❌ Error: ADMIN_SETUP_SECRET not set in .env.local");
        console.error("This script requires the setup secret for security.");
        process.exit(1);
    }

    const enteredSecret = await question("Enter ADMIN_SETUP_SECRET: ");
    if (enteredSecret !== REQUIRED_SECRET) {
        console.error("❌ Error: Invalid setup secret. Access denied.");
        process.exit(1);
    }

    console.log("✅ Secret verified\n");

    // Get admin details
    const email = await question("Admin Email: ");
    const password = await question("Admin Password (min 8 chars): ");
    const displayName = await question("Display Name: ");

    if (password.length < 8) {
        console.error("❌ Password must be at least 8 characters");
        process.exit(1);
    }

    console.log("\n📝 Creating admin user...");

    try {
        // Register user
        const registerResult = await registerUser({ email, password, displayName });
        console.log("✅ User registered successfully");

        // Login to get user ID
        const loginResult = await loginUser(email, password);
        console.log("✅ User authenticated");

        // Show manual role update step
        // loginResult is { user: { id, email, displayName, elo }, accessToken, refreshToken } -
        // there is no top-level userId/token field. Reading those directly
        // previously printed "UPDATE users SET role = 'admin' WHERE id = 'undefined';",
        // a query that would silently match zero rows.
        await updateUserRole(loginResult.user.id, loginResult.accessToken);

        console.log("✅ Setup script completed!");
        console.log("\nNext steps:");
        console.log("1. Execute the SQL query shown above");
        console.log(`2. Visit http://localhost:3000/console/login`);
        console.log(`3. Login with: ${email}`);
        console.log("\n🎉 Done!");
    } catch (error: any) {
        console.error("❌ Error:", error.message);
        process.exit(1);
    } finally {
        rl.close();
    }
}

main();