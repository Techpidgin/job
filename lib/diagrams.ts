export interface Diagram {
  id: string;
  title: string;
  description: string;
  ascii: string;
  domainId?: string;
}

export const diagrams: Diagram[] = [
  {
    id: "pipeline-cicd",
    title: "CI/CD pipeline flow",
    description: "From commit to production deployment.",
    domainId: "cicd",
    ascii: `  [Developer]
       |
       | git push
       v
  [Version Control] -----> [CI Server]
                                |
                    +-----------+-----------+
                    |           |           |
                    v           v           v
               [Build]    [Test]    [Security Scan]
                    |           |           |
                    +-----------+-----------+
                                |
                                v
                         [Artifact Store]
                          (Registry / S3)
                                |
                                v
                         [Deploy Staging]
                                |
                                v (approve)
                         [Deploy Production]
                          (Canary / Blue-Green)`,
  },
  {
    id: "blue-green",
    title: "Blue-Green deployment",
    description: "Two identical environments; switch traffic for deploy and rollback.",
    domainId: "cicd",
    ascii: `        [Load Balancer]
                 |
        +--------+--------+
        |                 |
        v                 v
   [Blue - v1]      [Green - v2]
   (current)         (new)
        |                 |
   traffic 100%      deploy here
                      test
        |                 |
        +--------+--------+
                 |
        switch LB --> traffic 100% to Green
        rollback  --> traffic 100% back to Blue`,
  },
  {
    id: "canary",
    title: "Canary release",
    description: "Traffic split between old and new version.",
    domainId: "cicd",
    ascii: `  [Load Balancer]
        |
        +-- 90% --> [v1 - current]
        |
        +-- 10% --> [v2 - canary]
                        |
                  monitor metrics
                        |
                  OK? --> increase % to 50% --> 100%
                  Bad? --> route back to v1`,
  },
  {
    id: "trunk-gitflow",
    title: "Trunk-based vs GitFlow",
    description: "Branching strategies.",
    domainId: "cicd",
    ascii: `  TRUNK-BASED:
  main:  ----*----*----*----*----
              \\  / \\  /
               ab   cd   (short-lived branches)

  GITFLOW:
  main:    -----*-------------*-------- (releases)
                 \\           /
  develop: -------*---*---*---*---
                   \\ / \\ /
                feature/a  release/1.0`,
  },
  {
    id: "k8s-pod-svc",
    title: "Kubernetes Pod, Deployment, Service",
    description: "How traffic reaches your app.",
    domainId: "containers",
    ascii: `  [Deployment] (replicas: 3)
        |
        +-- [Pod 1] (container)
        +-- [Pod 2] (container)
        +-- [Pod 3] (container)
                |
                | labels match
                v
  [Service] (ClusterIP / NodePort / LoadBalancer)
        |
        v
  [External traffic] or [In-cluster DNS]`,
  },
  {
    id: "terraform-flow",
    title: "Terraform plan and apply",
    description: "State and config drive the diff.",
    domainId: "iac",
    ascii: `  .tf files          terraform.tfstate
  (desired config)    (current reality)
        \\                   /
         \\                 /
          v                v
      [terraform plan]
              |
              | diff: create / update / destroy
              v
      [terraform apply]
              |
              v
      API calls to cloud --> update state`,
  },
  {
    id: "docker-build",
    title: "Docker build and run",
    description: "From Dockerfile to running container.",
    domainId: "containers",
    ascii: `  Dockerfile
      |
      | docker build -t myimg:latest .
      v
  [Image] (layers)
      |
      +-- docker run --> [Container 1]
      +-- docker run --> [Container 2]
      |
      | docker push
      v
  [Registry] (ECR, Docker Hub, etc.)`,
  },
  {
    id: "dns-resolution",
    title: "DNS resolution path",
    description: "How a hostname becomes an IP.",
    domainId: "linux",
    ascii: `  [App]  "api.example.com"
      |
      v
  [Resolver]  /etc/resolv.conf
      |
      v
  [Recursive DNS]  e.g. 8.8.8.8
      |
      v (if not cached)
  [Root] --> [TLD] --> [Authoritative for example.com]
      |
      v
  A/AAAA record --> IP returned --> App connects`,
  },
  {
    id: "git-merge",
    title: "Git merge (with conflict)",
    description: "Merge creates a merge commit; conflict when same lines differ.",
    domainId: "git",
    ascii: `  main:    A --- B ------- M (merge commit)
                  \\     /
  feature:         C --- D

  Conflict: same file, same lines changed in B and D
  Resolve: edit file, remove <<<< ==== >>>>, git add, git commit`,
  },
];
