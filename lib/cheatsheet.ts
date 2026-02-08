export interface CheatSection {
  id: string;
  title: string;
  domainId: string;
  items: { title: string; content: string; code?: string }[];
}

export const cheatsheetSections: CheatSection[] = [
  {
    id: "linux-cmds",
    title: "Linux: DNS & process",
    domainId: "linux",
    items: [
      { title: "dig", content: "DNS lookup; +short for IP only; @server for specific DNS", code: "dig +short example.com\n dig @8.8.8.8 example.com" },
      { title: "nslookup", content: "Interactive DNS; set type=A or AAAA", code: "nslookup example.com" },
      { title: "chmod", content: "Octal: 755=rwxr-xr-x, 700=rwx------; symbolic: u+x, g-w", code: "chmod 755 script.sh" },
      { title: "chown", content: "Change owner:group", code: "chown user:group file" },
      { title: "ps / top", content: "ps aux = snapshot; top = live CPU/mem", code: "ps aux | grep nginx\ntop -p <PID>" },
      { title: "systemctl", content: "start|stop|restart|status|enable|disable", code: "systemctl status nginx\njournalctl -u nginx -f" },
    ],
  },
  {
    id: "terraform",
    title: "Terraform",
    domainId: "iac",
    items: [
      { title: "init", content: "Download providers, init backend", code: "terraform init" },
      { title: "plan", content: "Show diff; no changes applied", code: "terraform plan" },
      { title: "apply", content: "Apply changes and update state", code: "terraform apply" },
      { title: "State", content: "Maps config to real IDs; use remote backend + lock for teams", code: "terraform state list" },
    ],
  },
  {
    id: "ansible",
    title: "Ansible",
    domainId: "iac",
    items: [
      { title: "Playbook", content: "Run playbook", code: "ansible-playbook playbook.yml" },
      { title: "Check mode", content: "Dry run", code: "ansible-playbook playbook.yml --check" },
      { title: "Limit", content: "Run on specific hosts", code: "ansible-playbook playbook.yml -l host1" },
      { title: "Idempotent", content: "Use modules (yum, copy, template); avoid raw command when possible", code: "yum: name=nginx state=present" },
    ],
  },
  {
    id: "cicd",
    title: "CI/CD",
    domainId: "cicd",
    items: [
      { title: "Trunk-based", content: "Single main; short-lived branches; merge often", code: "" },
      { title: "GitFlow", content: "main + develop; feature/release/hotfix branches", code: "" },
      { title: "Blue-Green", content: "Two envs; switch LB for deploy/rollback", code: "" },
      { title: "Canary", content: "Small % traffic to new version; increase gradually", code: "" },
      { title: "Immutable", content: "Replace instances; no in-place patches", code: "" },
    ],
  },
  {
    id: "docker",
    title: "Docker",
    domainId: "containers",
    items: [
      { title: "build", content: "Build image from Dockerfile", code: "docker build -t myapp:latest ." },
      { title: "run", content: "Run container; -d detach, -p port map", code: "docker run -d -p 8080:80 myapp" },
      { title: "push", content: "Push to registry", code: "docker push myreg/myapp:latest" },
      { title: "compose", content: "Up/down stack", code: "docker-compose up -d\ndocker-compose down" },
    ],
  },
  {
    id: "k8s",
    title: "Kubernetes",
    domainId: "containers",
    items: [
      { title: "apply", content: "Apply manifest", code: "kubectl apply -f deploy.yaml" },
      { title: "get", content: "List resources", code: "kubectl get pods\nkubectl get svc" },
      { title: "logs", content: "Pod logs", code: "kubectl logs -f <pod>" },
      { title: "describe", content: "Details and events", code: "kubectl describe pod <pod>" },
    ],
  },
  {
    id: "git",
    title: "Git",
    domainId: "git",
    items: [
      { title: "Branch", content: "Create and switch", code: "git checkout -b feature" },
      { title: "Merge", content: "Merge branch into current", code: "git merge feature" },
      { title: "Conflict", content: "Edit file, remove markers, add, commit", code: "git add . && git commit" },
      { title: "Abort", content: "Cancel merge or rebase", code: "git merge --abort\ngit rebase --abort" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud (AWS)",
    domainId: "cloud",
    items: [
      { title: "IAM", content: "Roles for EC2/Lambda; no long-lived keys on instances", code: "" },
      { title: "ALB", content: "L7 HTTP/HTTPS; path/host routing", code: "" },
      { title: "NLB", content: "L4 TCP/UDP; low latency", code: "" },
    ],
  },
  {
    id: "devsecops",
    title: "DevSecOps",
    domainId: "devsecops",
    items: [
      { title: "Secrets", content: "Vault / Secrets Manager; fetch at runtime", code: "" },
      { title: "SCA", content: "Dependency scanning: npm audit, Snyk, Dependabot", code: "" },
      { title: "SAST", content: "Static analysis on source code", code: "" },
    ],
  },
];
