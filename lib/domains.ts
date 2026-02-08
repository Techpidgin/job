export type DomainId =
  | "linux"
  | "iac"
  | "cicd"
  | "containers"
  | "backend"
  | "sql"
  | "git"
  | "cloud"
  | "devsecops"
  | "communication";

export interface Domain {
  id: DomainId;
  name: string;
  short: string;
  color: string;
  conceptIds: string[];
}

export const domains: Domain[] = [
  { id: "linux", name: "Linux System Management", short: "Linux", color: "accent-green", conceptIds: ["dns", "permissions", "processes"] },
  { id: "iac", name: "Infrastructure as Code", short: "IaC", color: "accent-violet", conceptIds: ["terraform-state", "terraform-idempotency", "ansible"] },
  { id: "cicd", name: "CI/CD", short: "CI/CD", color: "accent-cyan", conceptIds: ["trunk-vs-gitflow", "deployment-strategies", "pipeline-stages"] },
  { id: "containers", name: "Containers", short: "Docker & K8s", color: "accent-blue", conceptIds: ["docker", "kubernetes"] },
  { id: "backend", name: "Backend & Coding", short: "Backend", color: "accent-amber", conceptIds: ["data-structures", "oop", "api-basics"] },
  { id: "sql", name: "SQL & Databases", short: "SQL", color: "accent-rose", conceptIds: ["sql-optimization", "indexes"] },
  { id: "git", name: "Git", short: "Git", color: "accent-amber", conceptIds: ["git-branching", "merge-conflicts"] },
  { id: "cloud", name: "Cloud (AWS/Azure)", short: "Cloud", color: "accent-violet", conceptIds: ["iam", "load-balancing"] },
  { id: "devsecops", name: "DevSecOps", short: "DevSecOps", color: "accent-rose", conceptIds: ["secrets", "dependency-scanning"] },
  { id: "communication", name: "Communication", short: "Communication", color: "accent-cyan", conceptIds: ["pipeline-failure", "dev-ops-conflict"] },
];
