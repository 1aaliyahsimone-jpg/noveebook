// Database wrapper using team-db CLI
// Executes SQL via the team-db CLI which syncs with Turso

import { execSync } from "child_process";

interface DbUser {
  id: string;
  email: string;
  name: string | null;
  password_hash: string;
  email_verified: number | null;
  image: string | null;
  plan_tier: "free" | "pro";
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_status: string | null;
  created_at: number;
  updated_at: number;
}

interface DbProject {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  cover_image: string | null;
  status: "draft" | "in_progress" | "completed" | "exported";
  created_at: number;
  updated_at: number;
}

function query<T>(sql: string): T[] {
  try {
    const output = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, {
      encoding: "utf-8",
      maxBuffer: 10 * 1024 * 1024,
    });
    const lines = output.trim().split("\n");
    const jsonLine = lines.find((l) => l.startsWith("[") || l.startsWith("{"));
    if (!jsonLine) return [];
    return JSON.parse(jsonLine) as T[];
  } catch (error) {
    console.error("Database query error:", error);
    return [];
  }
}

function execute(sql: string): boolean {
  try {
    execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, {
      encoding: "utf-8",
      maxBuffer: 10 * 1024 * 1024,
    });
    return true;
  } catch (error) {
    console.error("Database execute error:", error);
    return false;
  }
}

export const teamDb = {
  // Users
  getUserByEmail: async (email: string): Promise<DbUser | null> => {
    const users = query<DbUser>(
      `SELECT * FROM users WHERE email = '${email.replace(/'/g, "''")}'`
    );
    return users.length > 0 ? users[0] : null;
  },

  getUserById: async (id: string): Promise<DbUser | null> => {
    const users = query<DbUser>(
      `SELECT * FROM users WHERE id = '${id.replace(/'/g, "''")}'`
    );
    return users.length > 0 ? users[0] : null;
  },

  createUser: async (user: {
    id: string;
    email: string;
    name: string | null;
    password_hash: string;
  }): Promise<boolean> => {
    return execute(
      `INSERT INTO users (id, email, name, password_hash, plan_tier, created_at, updated_at) VALUES ('${user.id}', '${user.email.replace(/'/g, "''")}', ${user.name ? `'${user.name.replace(/'/g, "''")}'` : "NULL"}, '${user.password_hash}', 'free', unixepoch(), unixepoch())`
    );
  },

  updateUserPlan: async (userId: string, planTier: "free" | "pro"): Promise<boolean> => {
    return execute(
      `UPDATE users SET plan_tier = '${planTier}', updated_at = unixepoch() WHERE id = '${userId}'`
    );
  },

  updateStripeInfo: async (
    userId: string,
    stripeCustomerId: string,
    stripeSubscriptionId: string | null,
    subscriptionStatus: string | null
  ): Promise<boolean> => {
    return execute(
      `UPDATE users SET stripe_customer_id = '${stripeCustomerId}', stripe_subscription_id = ${stripeSubscriptionId ? `'${stripeSubscriptionId}'` : "NULL"}, subscription_status = ${subscriptionStatus ? `'${subscriptionStatus}'` : "NULL"}, updated_at = unixepoch() WHERE id = '${userId}'`
    );
  },

  // Projects
  getProjectsByUserId: async (userId: string): Promise<DbProject[]> => {
    return query<DbProject>(
      `SELECT * FROM projects WHERE user_id = '${userId.replace(/'/g, "''")}' ORDER BY created_at DESC`
    );
  },

  getProjectById: async (id: string): Promise<DbProject | null> => {
    const projects = query<DbProject>(
      `SELECT * FROM projects WHERE id = '${id.replace(/'/g, "''")}'`
    );
    return projects.length > 0 ? projects[0] : null;
  },

  createProject: async (project: {
    id: string;
    userId: string;
    title: string;
    description: string | null;
  }): Promise<boolean> => {
    return execute(
      `INSERT INTO projects (id, user_id, title, description, status, created_at, updated_at) VALUES ('${project.id}', '${project.userId}', '${project.title.replace(/'/g, "''")}', ${project.description ? `'${project.description.replace(/'/g, "''")}'` : "NULL"}, 'draft', unixepoch(), unixepoch())`
    );
  },

  updateProject: async (
    id: string,
    updates: Partial<{ title: string; description: string; status: string }>
  ): Promise<boolean> => {
    const setClauses: string[] = [];
    if (updates.title !== undefined) setClauses.push(`title = '${updates.title.replace(/'/g, "''")}'`);
    if (updates.description !== undefined) setClauses.push(`description = '${updates.description.replace(/'/g, "''")}'`);
    if (updates.status !== undefined) setClauses.push(`status = '${updates.status}'`);
    setClauses.push("updated_at = unixepoch()");
    return execute(
      `UPDATE projects SET ${setClauses.join(", ")} WHERE id = '${id}'`
    );
  },

  deleteProject: async (id: string): Promise<boolean> => {
    return execute(`DELETE FROM projects WHERE id = '${id}'`);
  },
};