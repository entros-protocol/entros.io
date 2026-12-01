export const previewQuickstart = "/docs/quickstart/local-developer-preview";

export const product = [
  {
    path: "/firewall",
    label: "Live voice checks",
    title: "Check live calls for AI-generated speech",
    description:
      "Entros is building a firewall that checks call audio alongside your voice agent. Your app can use the result before it changes an account or issues a refund.",
  },
  {
    path: "/agent-auth",
    label: "Action approvals",
    title: "Approve sensitive actions before they happen",
    description:
      "The Entros firewall is designed to pause an agent before a sensitive change. Your app can show exactly what it plans to do and wait for confirmation.",
  },
  {
    path: "/vpc-sidecar",
    label: "Private deployment",
    title: "Check call audio inside your own network",
    description:
      "Entros is developing a version of the firewall for companies that keep call audio inside their own infrastructure.",
  },
] as const;
