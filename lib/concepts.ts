export interface Concept {
  id: string;
  domainId: string;
  title: string;
  definition: string;
  fromScratch: string[];
  ascii?: string;
  commands?: { label: string; code: string }[];
  summary: string[];
  related?: string[];
  /** Common errors you might hit and how to handle them */
  errorHandling?: string[];
  /** Interview talking points */
  talkingPoints?: string[];
}

export const concepts: Concept[] = [
  {
    id: "dns",
    domainId: "linux",
    title: "DNS troubleshooting (dig, nslookup)",
    definition: "DNS resolves domain names to IP addresses. In assessments you'll debug resolution failures using dig (detailed) or nslookup (simpler).",
    fromScratch: [
      "1. Application asks for 'api.example.com' → OS resolver sends DNS query.",
      "2. Resolver checks cache, then asks recursive resolvers (e.g. 8.8.8.8), which ask authoritative servers.",
      "3. dig/nslookup let you simulate this and see where it fails: wrong NS, missing A/AAAA, timeout, or misconfigured /etc/resolv.conf.",
      "4. dig gives more detail (flags, TTL, authority); nslookup is interactive and lighter. Use dig for one-off checks in scripts.",
    ],
    ascii: `  [App]  -->  [Resolver /etc/resolv.conf]  -->  [Recursive e.g. 8.8.8.8]
                                                              |
                                                              v
  [Authoritative NS for example.com]  <--  [Root/TLD then domain NS]`,
    commands: [
      { label: "Query A record", code: "dig api.example.com +short" },
      { label: "Full trace", code: "dig api.example.com ANY" },
      { label: "Use specific DNS server", code: "dig @8.8.8.8 api.example.com" },
      { label: "nslookup (interactive)", code: "nslookup api.example.com" },
    ],
    summary: ["dig: +short for IP only; @server for specific DNS; ANY for all record types.", "nslookup: good for quick checks; set type=A or type=AAAA.", "Check /etc/resolv.conf if resolution fails locally."],
    related: ["permissions", "processes"],
    errorHandling: [
      "dig: command not found → install bind-utils (RHEL) or dnsutils (Debian).",
      "Timeout or no response → check firewall (UDP 53), /etc/resolv.conf nameservers, or try @8.8.8.8 to rule out local DNS.",
      "NXDOMAIN (non-existent domain) → typo in name or DNS not configured for that zone.",
      "SERVFAIL → authoritative server error or misconfiguration; check NS records.",
    ],
    talkingPoints: [
      "I use dig for one-off debugging and scripts; nslookup for quick interactive checks.",
      "First thing I check on resolution failure: /etc/resolv.conf, then dig with +trace or @8.8.8.8 to isolate where it breaks.",
      "TTL matters for caching; low TTL before a change, then raise it.",
    ],
  },
  {
    id: "permissions",
    domainId: "linux",
    title: "User & group permissions (chmod, chown)",
    definition: "Files and dirs have owner, group, and mode (rwx for user/group/others). chmod changes mode; chown changes owner/group.",
    fromScratch: [
      "1. Every file has: owner (uid), group (gid), and three permission sets: user (u), group (g), others (o).",
      "2. Each set has read (r=4), write (w=2), execute (x=1). Sum = octal mode, e.g. 755 = rwxr-xr-x.",
      "3. chmod 755 script.sh → owner can rwx, others r-x. chmod u+x adds execute for owner.",
      "4. chown user:group file changes ownership; often need sudo. chgrp group file changes group only.",
    ],
    ascii: `  -rwxr-xr-x  1 alice devs  4096  script.sh
   │││││││││
   │││└─ group: r-x
   │└── others: r-x
   └── user: rwx   → chmod 755 or chmod u=rwx,g=rx,o=rx`,
    commands: [
      { label: "Make executable", code: "chmod +x script.sh" },
      { label: "Octal mode", code: "chmod 755 script.sh" },
      { label: "Recursive", code: "chmod -R 755 dir/" },
      { label: "Change owner:group", code: "chown deploy:www-data app" },
    ],
    summary: ["755 = rwxr-xr-x (common for scripts); 644 = rw-r--r-- (configs).", "chmod u+x, g-w, etc. for symbolic mode.", "Principle of least privilege: give minimum needed."],
    related: ["dns", "processes"],
    errorHandling: [
      "Operation not permitted → need sudo for chown or when changing another user's file.",
      "chmod: cannot access 'file': No such file or directory → wrong path or typo.",
      "Recursive chmod -R 777 → never do on production; use least privilege (e.g. 755 for dirs, 644 for files).",
    ],
    talkingPoints: [
      "I always use least privilege: 755 for scripts that need to run, 644 for configs, 700 for sensitive dirs.",
      "chown is for ownership; chmod is for mode. After copying files from elsewhere I often fix both.",
    ],
  },
  {
    id: "processes",
    domainId: "linux",
    title: "Process monitoring (ps, top, systemd)",
    definition: "Processes run as PID; ps/top show state and resources; systemd manages services (start, stop, logs).",
    fromScratch: [
      "1. Every running program is a process with PID. Parent-child via fork; init/systemd is PID 1.",
      "2. ps shows snapshot: ps aux (all users, BSD-style), ps -ef (full list). top/htop give live view and sort by CPU/mem.",
      "3. systemd: systemctl start/stop/restart service, status, enable/disable (boot), journalctl -u service -f for logs.",
      "4. Kill: SIGTERM (15) first for graceful shutdown; SIGKILL (9) if needed. kill -9 PID.",
    ],
    ascii: `  systemd (PID 1)
       |
       +-- nginx (worker)
       +-- node app.js
       +-- docker-containerd
  ps aux | grep nginx   → find PID
  top -p <PID>          → live view`,
    commands: [
      { label: "All processes", code: "ps aux" },
      { label: "Live (CPU)", code: "top" },
      { label: "Service status", code: "systemctl status nginx" },
      { label: "Logs", code: "journalctl -u nginx -f" },
    ],
    summary: ["ps aux and ps -ef for snapshot; top/htop for live.", "systemctl for start/stop/restart/enable; journalctl for logs.", "kill -15 then kill -9 if process doesn't exit."],
    related: ["dns", "permissions"],
    errorHandling: [
      "Unit not found → typo in name or service not installed; systemctl list-units --type=service.",
      "Failed to start / Failed to connect to bus → systemd not running (containers) or DBus issue.",
      "Operation not permitted when killing → need same user or root; use sudo or run as owner.",
      "Process still running after kill -9 → zombie (parent not reaping); restart parent or reboot.",
    ],
    talkingPoints: [
      "I use systemctl status and journalctl -u -f first; then ps/top to see resource usage.",
      "I always try SIGTERM (kill -15) before SIGKILL so the process can clean up.",
    ],
  },
  {
    id: "terraform-state",
    domainId: "iac",
    title: "Terraform state & plan/apply",
    definition: "Terraform keeps state (current real resources) and uses it to compute diff on plan; apply makes changes. State must be consistent and often stored remotely.",
    fromScratch: [
      "1. You write .tf files (desired state). Terraform reads them + state (default: local terraform.tfstate) to know what exists.",
      "2. terraform plan computes diff: what will be created/updated/destroyed. No changes yet.",
      "3. terraform apply runs plan again and prompts (or auto-approve) then performs changes and updates state.",
      "4. State is critical: don't edit by hand; use remote backend (S3 + DynamoDB, etc.) for teams; lock to avoid concurrent apply.",
    ],
    ascii: `  .tf files (desired)     terraform.tfstate (current)
           \\                    /
            \\                  /
             v                v
         [terraform plan]  → diff (create/update/destroy)
             |
             v
         [terraform apply] → real API calls + state update`,
    commands: [
      { label: "Init (plugins, backend)", code: "terraform init" },
      { label: "Preview changes", code: "terraform plan" },
      { label: "Apply", code: "terraform apply" },
      { label: "Outputs", code: "terraform output" },
    ],
    summary: ["State maps config to real resource IDs; never edit state manually.", "Remote state + locking for team use.", "plan is read-only; apply changes infra."],
    related: ["terraform-idempotency", "ansible"],
    errorHandling: [
      "Error acquiring state lock → another apply running or stale lock; use terraform force-unlock LOCK_ID if sure no other run.",
      "Backend configuration changed → terraform init -reconfigure; state may need migrating.",
      "Resource already exists / state out of sync → import resource or fix state.",
      "Error: Invalid value for variable → set TF_VAR_* or .tfvars.",
    ],
    talkingPoints: [
      "I always run plan before apply and use remote state with locking so two people never apply at once.",
      "State is the source of truth; I never edit it manually—use import or state rm if needed.",
    ],
  },
  {
    id: "terraform-idempotency",
    domainId: "iac",
    title: "Idempotency in Terraform",
    definition: "Running apply multiple times with same config yields same result: no duplicate resources, no unnecessary changes. Terraform is declarative and idempotent by design.",
    fromScratch: [
      "1. Declarative = you describe end state; Terraform figures actions. Idempotent = same input → same outcome.",
      "2. Terraform compares state to config and real APIs; only applies drift. So second apply with no config change = no-op.",
      "3. Avoid non-idempotent patterns: local-exec that appends to a file, or resources that create new IDs each run without lifecycle or unique naming.",
    ],
    summary: ["Declarative + state → idempotent applies.", "Same config + no external changes = no-op on re-apply.", "Keep side effects out of resource definitions where possible."],
    related: ["terraform-state", "ansible"],
    ascii: `  Run 1: config says "1 EC2"  → state empty  → create 1
  Run 2: config says "1 EC2"  → state has 1  → no change (idempotent)
  Run 3: manual delete EC2   → state has 1, real has 0  → create 1 (drift fixed)`,
    errorHandling: [
      "Re-apply created duplicate resources → something (e.g. local-exec or external change) created resources outside state; import or remove duplicates and fix config.",
      "Resource tainted / replaced every run → check for random or timestamp in name/labels; use fixed naming or lifecycle ignore_changes where appropriate.",
    ],
    talkingPoints: [
      "Idempotency means I can run apply repeatedly and only drift gets fixed; no accidental duplicates.",
      "I avoid local-exec for things that create state; prefer provider resources or external data source.",
    ],
  },
  {
    id: "ansible",
    domainId: "iac",
    title: "Ansible: declarative vs procedural, idempotency",
    definition: "Ansible uses YAML playbooks and modules. Many modules are idempotent (check state first); raw shell/command are procedural and not idempotent unless you code it.",
    fromScratch: [
      "1. Playbook = list of plays (hosts + tasks). Tasks call modules: yum, copy, template, service, etc.",
      "2. Declarative modules: you describe goal (e.g. package X present); Ansible checks and only acts if needed → idempotent.",
      "3. Procedural: command/shell run a command every time; not idempotent unless you use creates/removes or check logic.",
      "4. Best practice: prefer idempotent modules; use command/shell only when necessary and make them idempotent (e.g. register + changed_when).",
    ],
    ascii: `  playbook.yml
    plays:
      - hosts: webservers
        tasks:
          - name: install nginx
            yum: name=nginx state=present   # idempotent
          - name: run script
            command: /opt/script.sh         # procedural, run every time`,
    commands: [
      { label: "Run playbook", code: "ansible-playbook playbook.yml" },
      { label: "Dry run (check mode)", code: "ansible-playbook playbook.yml --check" },
      { label: "Limit hosts", code: "ansible-playbook playbook.yml -l host1" },
    ],
    summary: ["Prefer modules (yum, copy, template, service): idempotent.", "command/shell: procedural; add creates/removes or changed_when for idempotency.", "--check for dry run."],
    related: ["terraform-state", "terraform-idempotency"],
    errorHandling: [
      "UNREACHABLE! / Failed to connect → SSH: check inventory, keys, network; use -vvv for details.",
      "Permission denied (publickey) → ssh-agent add key; or use become/become_user and correct sudo.",
      "Module not found / command not found → install collection or ensure module name is correct; ansible-galaxy install ...",
      "Task failed / non-zero return → idempotency broken or command failed; add failed_when/ignore_errors or fix task.",
    ],
    talkingPoints: [
      "I prefer declarative modules so playbooks are idempotent; I use command/shell only when needed and add creates or changed_when.",
      "I run with --check first when possible to see what would change without making changes.",
    ],
  },
  {
    id: "trunk-vs-gitflow",
    domainId: "cicd",
    title: "Trunk-based vs GitFlow",
    definition: "Trunk-based: single main branch, short-lived feature branches, frequent merges. GitFlow: long-lived develop + main, feature/release/hotfix branches. Assessments often compare trade-offs.",
    fromScratch: [
      "1. Trunk-based: everyone merges to main (or trunk) often; branches are short-lived (hours/days). Enables fast CI and small, reviewable PRs.",
      "2. GitFlow: main = production; develop = integration; feature/* off develop; release/* for release prep; hotfix/* off main. More structure, more branches.",
      "3. Trunk-based fits CI/CD and continuous delivery; GitFlow fits release cadence and strict staging.",
    ],
    ascii: `  Trunk-based:        GitFlow:
  main ----*----*----     main ----------*---
            \\  /                \\    /
             \\/                  release/1.0
         feature/a               develop ----*---
         feature/b                    \\  /
                                       feature/x`,
    summary: ["Trunk-based: one main, short branches, fast merge.", "GitFlow: main + develop + feature/release/hotfix.", "Assessment: know when each is preferred (speed vs release gates)."],
    related: ["deployment-strategies", "pipeline-stages"],
    errorHandling: [
      "Long-lived branches → merge conflicts and drift; encourage short branches and frequent merge to main or develop.",
      "Release bottleneck → consider trunk-based + feature flags so main is always deployable.",
    ],
    talkingPoints: [
      "We use trunk-based for fast feedback and small PRs; main is always deployable with feature flags.",
      "GitFlow makes sense when you have strict release cycles and need develop as a staging branch.",
    ],
  },
  {
    id: "deployment-strategies",
    domainId: "cicd",
    title: "Canary, Blue-Green, Immutable",
    definition: "Canary: roll out to a subset of traffic. Blue-Green: two identical envs, switch traffic. Immutable: replace instances instead of in-place updates.",
    fromScratch: [
      "1. Blue-Green: two envs (blue=current, green=new). Deploy to green, test, then switch LB to green. Instant rollback = switch back.",
      "2. Canary: new version gets a small % of traffic; increase if metrics OK. Lower risk, more gradual.",
      "3. Immutable: never patch in place; deploy new AMI/image/container and replace. Cleaner state, easier rollback (previous image).",
    ],
    ascii: `  Blue-Green:    [LB] --> Blue (v1)   switch --> [LB] --> Green (v2)
  Canary:       [LB] --> 90% v1, 10% v2  --> then 100% v2
  Immutable:    replace instance (v1) with new instance (v2), no in-place patch`,
    summary: ["Blue-Green: two envs, flip traffic.", "Canary: gradual % traffic.", "Immutable: new instances/images, no in-place updates."],
    related: ["trunk-vs-gitflow", "pipeline-stages"],
    errorHandling: [
      "Rollback: Blue-Green = switch LB back; Canary = route traffic back to old; Immutable = redeploy previous image.",
      "New version unhealthy after switch → rollback immediately; fix in code and redeploy.",
      "Sticky sessions → ensure session state is external (Redis/DB) so any instance can serve.",
    ],
    talkingPoints: [
      "Blue-Green gives instant rollback; Canary reduces blast radius; Immutable avoids config drift.",
      "I prefer immutable deployments—replace instances, don't patch in place.",
    ],
  },
  {
    id: "pipeline-stages",
    domainId: "cicd",
    title: "CI/CD pipeline stages",
    definition: "Typical pipeline: build → test (unit, integration) → artifact → deploy (to staging then prod). Often gate on tests and approvals.",
    fromScratch: [
      "1. Commit triggers pipeline. Build: compile/package (e.g. Docker image).",
      "2. Test: unit, integration, lint, security scan. Fail fast = don't deploy if tests fail.",
      "3. Publish artifact (registry, S3). Deploy: to staging first, then prod (manual approval or automated with canary).",
    ],
    ascii: `  [git push] --> [build] --> [test] --> [push image] --> [deploy staging] --> [deploy prod]
                   |           |                    |
                   v           v                    v
               compile     unit/lint          canary or blue-green`,
    summary: ["Build → Test → Artifact → Deploy (staging then prod).", "Gate deployments on tests and optional approval.", "Know how to explain a failed pipeline to a developer (which stage failed, logs, next step)."],
    related: ["trunk-vs-gitflow", "deployment-strategies"],
    ascii: `  Stage order:  Build → Test → Publish → Deploy
  Fail fast:   If test fails, later stages don't run
  Gates:       Manual approval before prod (optional)
  Logs:        Each job has logs; link developer to failed job + line`,
    errorHandling: [
      "Build failed → dependency/compile error; link to job logs and line number.",
      "Test failed → fix tests or code; never skip tests to unblock deploy.",
      "Deploy failed → check credentials, target env, and rollout status (K8s) or LB.",
    ],
    talkingPoints: [
      "When a pipeline fails I tell the developer which stage, the exact error, and a link to logs so they can fix and push again.",
      "We gate prod on tests and optional manual approval; staging is automatic on main.",
    ],
  },
  {
    id: "docker",
    domainId: "containers",
    title: "Docker: build, push, compose",
    definition: "Docker builds images from Dockerfile; push to a registry; docker-compose orchestrates multi-container apps locally.",
    fromScratch: [
      "1. Dockerfile: FROM base, COPY/ADD, RUN, CMD/ENTRYPOINT. docker build -t name:tag . produces an image.",
      "2. docker run creates a container. docker push name:tag sends image to registry (Docker Hub, ECR, GCR).",
      "3. docker-compose.yml: services (build/image, ports, env, volumes); docker-compose up -d to run stack.",
    ],
    ascii: `  Dockerfile --> docker build --> image --> docker push --> registry
                    \\                        |
                     \\                       v
                      \\                 docker run --> container
  docker-compose up --> service A (container) + service B (container)`,
    commands: [
      { label: "Build", code: "docker build -t myapp:latest ." },
      { label: "Run", code: "docker run -d -p 8080:80 myapp:latest" },
      { label: "Push", code: "docker push myregistry/myapp:latest" },
      { label: "Compose up", code: "docker-compose up -d" },
    ],
    summary: ["build → image; run → container; push → registry.", "compose: define services in YAML, up/down for stack.", "Know Dockerfile layers and cache."],
    related: ["kubernetes"],
    errorHandling: [
      "Cannot connect to Docker daemon → Docker not running or permission; add user to docker group or use sudo.",
      "no space left on device → docker system prune -a; clean unused images/containers.",
      "pull access denied → login: docker login; tag image with correct registry path.",
      "Build failed at RUN → fix Dockerfile; use multi-stage to reduce size and cache layers.",
    ],
    talkingPoints: [
      "I order Dockerfile so less-changing layers (deps) come first and code last for better cache.",
      "docker-compose for local multi-container; in prod we use Kubernetes or ECS.",
    ],
  },
  {
    id: "kubernetes",
    domainId: "containers",
    title: "Kubernetes: Pods, Deployments, Services",
    definition: "Pod = smallest deployable unit (one or more containers). Deployment = declarative updates for Pods (replicas, rollout). Service = stable network endpoint to reach Pods.",
    fromScratch: [
      "1. Pod: runs one or more containers; same network namespace, shared storage. Ephemeral; use Deployments to manage them.",
      "2. Deployment: defines desired replicas, template (Pod spec), rollout strategy. kubectl apply -f deployment.yaml; rolling update by default.",
      "3. Service: ClusterIP (internal), NodePort, LoadBalancer. Selects Pods by label; gives stable DNS and IP.",
    ],
    ascii: `  [Deployment] --> manages N [Pods] (each = 1+ containers)
  [Service] --> selects Pods by label --> [LoadBalancer / NodePort] --> traffic`,
    commands: [
      { label: "Apply", code: "kubectl apply -f deploy.yaml" },
      { label: "Pods", code: "kubectl get pods" },
      { label: "Logs", code: "kubectl logs -f <pod>" },
    ],
    summary: ["Pod = unit; Deployment = replicas + rollout; Service = access to Pods.", "Labels link Service to Pods.", "kubectl get/describe/logs for debugging."],
    related: ["docker"],
    errorHandling: [
      "ImagePullBackOff → image name wrong or pull secret missing; kubectl describe pod, check events.",
      "CrashLoopBackOff → app exits; kubectl logs <pod> and previous: kubectl logs <pod> --previous.",
      "Pending → resource request exceeds node capacity or no node matches; describe pod for events.",
      "Service has no endpoints → selector doesn't match any pod labels; fix selector or pod labels.",
    ],
    talkingPoints: [
      "I debug with kubectl describe pod for events and kubectl logs --previous for crash reason.",
      "Deployment manages desired replicas; Service gives stable DNS to those Pods.",
    ],
  },
  {
    id: "data-structures",
    domainId: "backend",
    title: "Data structures: arrays, hashes/maps",
    definition: "Arrays: ordered, indexable. Hashes/maps: key-value, O(1) lookup by key. Core for coding assessments (Python list/dict, Go slice/map).",
    fromScratch: [
      "1. Array/list: contiguous or linked; index by integer; append, iterate, sort. Python: list; Go: slice.",
      "2. Hash map: hash(key) → bucket; average O(1) get/set. Python: dict; Go: map. Use for counts, lookup, dedup.",
      "3. In assessments: two-sum (map), frequency count (map), sliding window (array), merge intervals (sort then iterate).",
    ],
    ascii: `  Array:  [a, b, c, d]   index 0..n-1
  Map:    { "x": 1, "y": 2 }   key -> value, O(1) lookup
  Classic: two_sum(nums, target) → use map of value→index`,
    summary: ["Arrays: indexing, sort, two pointers, sliding window.", "Maps: frequency, two-sum, dedup.", "Know Python list/dict and Go slice/map."],
    related: ["oop", "api-basics"],
    errorHandling: [
      "IndexError / index out of range → check bounds before indexing; use 0 <= i < len(arr).",
      "KeyError / map lookup → use .get(key, default) or 'if key in map'; never assume key exists.",
      "Modifying list while iterating → iterate over a copy or use indices; avoid removing in loop.",
    ],
    talkingPoints: [
      "For two-sum and lookups I use a map for O(1); for ordered or sliding window I use two pointers or sort first.",
      "I choose array vs map based on whether I need order and index or fast key lookup.",
    ],
  },
  {
    id: "oop",
    domainId: "backend",
    title: "OOP in Python/Go",
    definition: "Encapsulation, inheritance, polymorphism. Python: classes, __init__, methods. Go: structs + interfaces (implicit).",
    fromScratch: [
      "1. Encapsulation: bundle data and methods; hide internals (private in some languages).",
      "2. Inheritance: subclass extends superclass (Python); Go favors composition and interfaces over inheritance.",
      "3. Polymorphism: same interface, different behavior. Python: duck typing; Go: interface satisfied implicitly.",
    ],
    summary: ["Python: class, __init__, self; inheritance and override.", "Go: struct, (receiver) methods, interface; compose rather than inherit.", "Assessment: design a small class or interface for a problem."],
    related: ["data-structures", "api-basics"],
    ascii: `  Python:  class Service:        Go:  type Service struct {}
            def __init__(self):...           func (s *Service) Run() {}
            def run(self): ...               interface: any type with Run() satisfies`,
    errorHandling: [
      "AttributeError / nil pointer → check object is initialized; use optional chaining or defensive nil check.",
      "TypeError when calling method → wrong number of args or wrong type; match signature.",
    ],
    talkingPoints: [
      "In Go I prefer composition and interfaces over inheritance; in Python I use classes when state and behavior belong together.",
      "For the assessment I'd model the problem with a small struct/class and one or two methods.",
    ],
  },
  {
    id: "api-basics",
    domainId: "backend",
    title: "REST API basics",
    definition: "HTTP methods (GET/POST/PUT/DELETE), status codes, JSON. Backend receives request, parses body/params, returns response.",
    fromScratch: [
      "1. GET = read (idempotent); POST = create; PUT/PATCH = update; DELETE = remove.",
      "2. 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.",
      "3. In coding: parse JSON body, validate input, call logic, return JSON response with correct status.",
    ],
    summary: ["GET/POST/PUT/DELETE + status codes.", "Parse JSON, validate, return JSON.", "Often one endpoint in a timed task (e.g. POST /solve)."],
    related: ["data-structures", "oop"],
    ascii: `  Request:  Method + Path + Headers + Body (JSON)
  Backend:   Parse → Validate → Business logic → Response (status + JSON)
  Errors:    400 invalid input, 404 not found, 500 server error`,
    errorHandling: [
      "400 Bad Request → validate body and query params; return clear error message.",
      "500 after deploy → check logs; often uncaught exception or DB/config missing.",
      "CORS errors → add correct Origin/headers on server or proxy.",
    ],
    talkingPoints: [
      "I validate input early and return 400 with a clear message; 500 means we log and fix.",
      "REST: GET idempotent read, POST create, PUT/PATCH update, DELETE remove.",
    ],
  },
  {
    id: "sql-optimization",
    domainId: "sql",
    title: "SQL query optimization",
    definition: "Use indexes for WHERE/JOIN/ORDER BY; avoid N+1; use EXPLAIN to see plans; limit result sets.",
    fromScratch: [
      "1. Index on columns used in WHERE, JOIN, ORDER BY. Avoid full table scan when possible.",
      "2. N+1: one query for list + N queries per item. Fix: JOIN or IN or batch load.",
      "3. EXPLAIN (or EXPLAIN ANALYZE) shows plan; look for seq scan vs index scan.",
    ],
    summary: ["Indexes on filter/sort/join columns.", "Eliminate N+1 with JOINs or batching.", "EXPLAIN to verify plan."],
    related: ["indexes"],
    ascii: `  N+1 problem:  1 query for list + N queries per row  →  fix: one JOIN or IN (...)
  EXPLAIN:       shows seq scan (bad) vs index scan (good)
  Add index on:  WHERE, JOIN ON, ORDER BY columns`,
    errorHandling: [
      "Slow query → run EXPLAIN; add index on filtered/sorted columns or rewrite query.",
      "N+1 in app → replace loop of queries with one JOIN or batch SELECT IN (...).",
      "Lock timeout / deadlock → shorten transactions; avoid long-held locks.",
    ],
    talkingPoints: [
      "I use EXPLAIN to see if we're doing seq scan; then add indexes or rewrite.",
      "N+1 is the first thing I look for when the app is slow on list pages.",
    ],
  },
  {
    id: "indexes",
    domainId: "sql",
    title: "Indexes and authorization",
    definition: "Index types (B-tree, etc.); when to add; DB authorization = roles and grants (assessments may ask situational).",
    fromScratch: [
      "1. B-tree index: default; good for equality and range. Composite index: order of columns matters (left prefix).",
      "2. Too many indexes slow writes; use for read-heavy columns that are filtered/sorted.",
      "3. Authorization: GRANT SELECT ON table TO role; REVOKE; principle of least privilege.",
    ],
    summary: ["B-tree for most cases; composite order matters.", "Balance read speed vs write cost.", "GRANT/REVOKE for access control."],
    related: ["sql-optimization"],
    ascii: `  B-tree index:  (col)  →  fast WHERE col = ? and ORDER BY col
  Composite:     (a, b)  →  left prefix: (a), (a,b) used; (b) not used alone
  Writes:        each index slows INSERT/UPDATE; use for read-heavy columns`,
    errorHandling: [
      "Duplicate key / unique violation → handle in app or ON CONFLICT; don't ignore.",
      "Permission denied for table → GRANT SELECT/INSERT ON table TO role; REVOKE to remove.",
    ],
    talkingPoints: [
      "Composite index column order matters—left prefix only; I add indexes for hot queries and avoid over-indexing writes.",
      "Least privilege: grant only needed operations on needed tables.",
    ],
  },
  {
    id: "git-branching",
    domainId: "git",
    title: "Git branching and merge",
    definition: "Create branch, commit, merge to main/develop. Merge creates merge commit (or squash); rebase rewrites history.",
    fromScratch: [
      "1. git checkout -b feature → work → git add/commit → git checkout main → git merge feature.",
      "2. Merge: two parents, non-destructive. Rebase: feature onto main = linear history but rewrites feature commits.",
      "3. Conflict: same lines changed; resolve in files, git add, complete merge/rebase.",
    ],
    ascii: `  main:     A --- B --- C -------- M (merge)
                    \\       /   feature: D --- E
                     \\     /
                      D - E`,
    commands: [
      { label: "New branch", code: "git checkout -b feature" },
      { label: "Merge", code: "git merge feature" },
      { label: "Rebase", code: "git rebase main" },
    ],
    summary: ["Branch, commit, merge or rebase.", "Conflict: edit, add, continue.", "Know difference between merge and rebase."],
    related: ["merge-conflicts"],
    errorHandling: [
      "Merge conflict → open file, resolve <<<</====/>>>>, git add, git commit or git rebase --continue.",
      "Rebase conflict → same; then git rebase --continue; skip with git rebase --skip only if intentional.",
      "You have divergent branches → pull with rebase (git pull --rebase) or merge; then push.",
    ],
    talkingPoints: [
      "I use merge for feature branches into main; rebase for cleaning up my own branch before merge.",
      "On conflict I resolve manually, keep tests passing, then continue.",
    ],
  },
  {
    id: "merge-conflicts",
    domainId: "git",
    title: "Resolving merge conflicts",
    definition: "When two branches change the same lines, Git marks conflicts. Resolve by editing file, then add and complete merge/rebase.",
    fromScratch: [
      "1. git merge other → CONFLICT in file. Open file: <<<<<<<, =======, >>>>>>> markers.",
      "2. Edit to keep intended code; remove markers. git add file; git commit (merge) or git rebase --continue.",
      "3. git merge --abort or git rebase --abort to cancel.",
    ],
    commands: [
      { label: "After resolving", code: "git add . && git commit" },
      { label: "Abort merge", code: "git merge --abort" },
    ],
    summary: ["Conflict = same lines changed; resolve manually.", "Remove markers, add, commit/continue.", "Abort to cancel merge/rebase."],
    related: ["git-branching"],
    ascii: `  <<<<<<< HEAD
  our version
  =======
  their version
  >>>>>>> feature
  → edit to one version, delete markers, git add, git commit`,
    errorHandling: [
      "Left conflict markers in file → grep -r '<<<<<<' . and fix; then add and commit.",
      "Merge abort → git merge --abort or git rebase --abort to get back to pre-merge state.",
    ],
    talkingPoints: [
      "I read both sides, keep the correct logic (sometimes combine), remove markers, and run tests before committing.",
    ],
  },
  {
    id: "iam",
    domainId: "cloud",
    title: "IAM roles and policies (AWS/Azure)",
    definition: "Identity (user/role) + permissions (policy). Principle of least privilege; roles for services (e.g. EC2 role for app).",
    fromScratch: [
      "1. User: human or app identity. Role: assumed by user or service (e.g. EC2 instance role) with temporary credentials.",
      "2. Policy: JSON document (Effect, Action, Resource, Condition). Attach to user/role/group.",
      "3. Prefer roles over long-lived keys for services; use conditions for extra security.",
    ],
    summary: ["Users/roles + policies; least privilege.", "Roles for EC2/Lambda etc. to access AWS without stored keys.", "Assessment: interpret a policy or choose correct role setup."],
    related: ["load-balancing"],
    ascii: `  User/Role  →  Policy (Effect, Action, Resource, Condition)
  EC2 instance role  →  app gets temp creds automatically, no keys in env
  Principle:  grant minimum actions on minimum resources`,
    errorHandling: [
      "Access Denied / 403 → check IAM policy on role/user; add missing Action or Resource.",
      "Credentials not found → ensure instance has role attached (EC2) or role assumed (Lambda).",
    ],
    talkingPoints: [
      "We attach IAM roles to EC2/Lambda so apps get temporary credentials; no long-lived keys in config.",
      "I always apply least privilege—only the actions and resources needed.",
    ],
  },
  {
    id: "load-balancing",
    domainId: "cloud",
    title: "Load balancing (ALB, NLB, etc.)",
    definition: "Distribute traffic across targets. ALB = L7 (HTTP); NLB = L4 (TCP/UDP). Health checks remove unhealthy targets.",
    fromScratch: [
      "1. ALB: path/host routing, SSL termination, sticky sessions. Target group = EC2/IP/Lambda.",
      "2. NLB: low latency, static IP, not HTTP-aware. For TCP/UDP.",
      "3. Health check: LB pings path or port; unhealthy = no traffic until healthy again.",
    ],
    summary: ["ALB = L7/HTTP; NLB = L4/TCP.", "Target groups + health checks.", "Know when to use which (HTTP vs TCP, features)."],
    related: ["iam"],
    ascii: `  [Clients] → [ALB/NLB] → Target Group → [EC2/ECS/IP]
                  |              health check: path or port
                  |              unhealthy → no traffic until healthy`,
    errorHandling: [
      "502 Bad Gateway → target returned error or unhealthy; check target logs and health check path/port.",
      "Targets unhealthy → health check failing; fix app to return 200 on health path or fix port.",
      "No targets in target group → instances not registered or in different VPC/subnet.",
    ],
    talkingPoints: [
      "ALB for HTTP/HTTPS and path-based routing; NLB for TCP/UDP and low latency.",
      "Health checks keep traffic off broken instances; I set path and threshold to match the app.",
    ],
  },
  {
    id: "secrets",
    domainId: "devsecops",
    title: "Secret management (Vault, AWS Secrets Manager)",
    definition: "Secrets stored in a dedicated store; apps fetch at runtime. No secrets in code or env in plain text in repos.",
    fromScratch: [
      "1. HashiCorp Vault: dynamic secrets, encryption as a service, audit log. App authenticates (e.g. JWT), then reads secret.",
      "2. AWS Secrets Manager: store DB credentials, API keys; rotate automatically; IAM controls access.",
      "3. In pipeline: inject secret at deploy time or at runtime via SDK; never log or commit.",
    ],
    summary: ["Vault / Secrets Manager = central store; fetch at runtime.", "No secrets in code; rotate regularly.", "Assessment: where to store and how to inject."],
    related: ["dependency-scanning"],
    ascii: `  App start → Auth to Vault/Secrets Manager (IAM or JWT) → Get secret → Use in connection
  Pipeline: inject at deploy (env or sidecar); never commit .env or keys to repo`,
    errorHandling: [
      "Permission denied reading secret → IAM policy or Vault policy must allow read; check resource ARN/path.",
      "Secret not found → wrong name/path or not created; create in console/Vault first.",
      "Rotation broke app → ensure app tolerates new secret (e.g. refresh on next request or restart).",
    ],
    talkingPoints: [
      "We use Secrets Manager/Vault so secrets aren't in code; apps fetch at startup or via sidecar.",
      "In CI we inject secrets as env vars at deploy time; never log or echo them.",
    ],
  },
  {
    id: "dependency-scanning",
    domainId: "devsecops",
    title: "Dependency and vulnerability scanning",
    definition: "SAST = source code; SCA/dependency = libraries for known CVEs. Run in CI; block or warn on high/critical.",
    fromScratch: [
      "1. Dependency scanning: npm audit, pip-audit, Snyk, Dependabot. Scans lockfile/manifest for known vulnerabilities.",
      "2. SAST: static analysis on source (e.g. Semgrep, SonarQube). Find patterns that could be bugs or security issues.",
      "3. Integrate in CI: fail build or require approval for high/critical; fix or upgrade dependencies.",
    ],
    summary: ["SCA = dependencies (CVEs); SAST = source code.", "Run in CI; gate on severity.", "Know tools: npm audit, Snyk, Dependabot."],
    related: ["secrets"],
    ascii: `  SCA:  lockfile/manifest → CVE DB → report vulns (npm audit, Snyk)
  SAST: source code → rules → report issues (Semgrep, SonarQube)
  CI:   fail build on high/critical or require approval`,
    errorHandling: [
      "Build failed: vulnerability → upgrade dependency or patch; npm audit fix, or accept risk with override (documented).",
      "False positive → suppress with comment or config; prefer fixing or upgrading.",
    ],
    talkingPoints: [
      "We run dependency scan and SAST in CI; we block or require approval for high/critical.",
      "I use npm audit and Snyk for deps; Semgrep or SonarQube for code.",
    ],
  },
  {
    id: "pipeline-failure",
    domainId: "communication",
    title: "Explaining a pipeline failure to a developer",
    definition: "Communicate clearly: what failed (stage, job), what the error says, and what to do next (link to logs, code location, fix suggestion).",
    fromScratch: [
      "1. Identify: which stage/job failed (e.g. 'test' or 'build').",
      "2. Error message: quote or summarize (e.g. 'Tests failed: AssertionError in test_api').",
      "3. Action: 'Check logs at [link]', 'Fix the assertion in src/api_test.py', 'Re-run pipeline after push.'",
    ],
    summary: ["Which stage + error message + next step.", "Be concise; link to logs/artifacts.", "Assessment: choose the clearest, most helpful response."],
    related: ["dev-ops-conflict"],
    errorHandling: [
      "Developer can't find the failure → send direct link to failed job and quote the error line.",
      "Same failure again → suggest local run (e.g. run tests locally) and check for flaky test or env difference.",
    ],
    talkingPoints: [
      "I say: which stage failed, the exact error message, and what to do next—with a link to logs.",
      "I never just say 'the pipeline failed'; I give the location and the fix.",
    ],
  },
  {
    id: "dev-ops-conflict",
    domainId: "communication",
    title: "Resolving Dev vs Ops conflict",
    definition: "Dev wants speed and feature delivery; Ops wants stability and security. Best response: align on shared goals (reliability, security, delivery) and process (e.g. blameless postmortem, automation).",
    fromScratch: [
      "1. Acknowledge both sides: delivery pressure and operational risk.",
      "2. Propose collaboration: automate checks so both get what they need; use feature flags and canary for safe rollout.",
      "3. Avoid blame; focus on process and tooling (CI gates, monitoring, rollback).",
    ],
    summary: ["Balance speed and stability; automate and collaborate.", "Feature flags, canary, blameless postmortem.", "Assessment: pick the response that unites rather than blames."],
    related: ["pipeline-failure"],
    errorHandling: [
      "Recurring conflict → establish shared metrics (availability, deploy frequency) and automate gates so both sides get what they need.",
    ],
    talkingPoints: [
      "I frame it as shared goals: we all want reliable delivery; automation and canary reduce risk so we can ship faster.",
      "Blameless postmortems and feature flags help Dev and Ops align without finger-pointing.",
    ],
  },
];
