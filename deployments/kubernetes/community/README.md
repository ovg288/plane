# Helm Chart: Plandy Community

Click on the below link to access the helm chart instructions.

[![Artifact Hub](https://img.shields.io/endpoint?url=https://artifacthub.io/badge/repository/makeplandy)](https://artifacthub.io/packages/helm/makeplandy/plandy-ce)

Quick install:

```bash
helm repo add makeplandy https://helm.plandy.so/
helm repo update
helm install plandy makeplandy/plandy-ce --namespace plandy-ce --create-namespace
```

See the [Kubernetes self-hosting guide](https://developers.plandy.so/self-hosting/methods/kubernetes) for the values you need to set (domain, ingress, external services).
