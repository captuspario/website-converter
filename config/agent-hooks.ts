export const agentHooks = {
  "extract-agent": ["content-agent", "ia-agent"],
  "branding-agent": ["design-system-agent", "design-agent", "content-agent"],
  "design-system-agent": ["design-agent", "dev-agent", "admin-agent"],
  "content-agent": ["admin-agent", "seo-agent", "deploy-agent"],
  "seo-agent": ["marketing-agent"],
  "ux-research-agent": ["ia-agent", "design-agent", "branding-agent"],
  "ia-agent": ["design-agent", "seo-agent", "dev-agent"],
  "design-agent": ["dev-agent", "admin-agent"],
  "marketing-agent": ["email-agent", "seo-agent", "admin-agent"],
  "email-agent": ["admin-agent"],
  "dev-agent": ["deploy-agent", "admin-agent"],
  "deploy-agent": ["admin-agent"],
  "admin-agent": ["deploy-agent", "dev-agent"]
};

export interface AgentState {
  colors: {
    primary: string;
    accent: string;
    neutral: string;
    dark: string;
  };
  font: {
    primary: string;
    secondary: string;
  };
  tone: string;
  branding: {
    logoUrl: string;
    voice: string;
    tagline: string;
  };
  layout: {
    maxWidth: string;
    spacing: string;
    borderRadius: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    siteName: string;
  };
  lastChange: string;
  triggers: Record<string, string[]>;
}

export function triggerAgents(changedAgent: string, changes: string[]) {
  const triggeredAgents = agentHooks[changedAgent] || [];
  console.log(`Agent ${changedAgent} triggered changes: ${changes.join(', ')}`);
  console.log(`Notifying agents: ${triggeredAgents.join(', ')}`);

  // In a real implementation, this would send notifications to other agents
  return triggeredAgents;
}