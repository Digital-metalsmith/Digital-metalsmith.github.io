export interface Project {
  name: string;
  summary: string;
  details: string[];
  stack: string[];
  status: 'active' | 'done' | 'paused';
  repo?: string; // full URL, once the repo is public
}

export const projects: Project[] = [
  {
    name: 'artifactdb',
    summary: 'A personal encyclopedia of digital forensic artifacts, driven from the terminal.',
    details: [
      'Imports the 742 artifact definitions from the ForensicArtifacts project for locations.',
      'Each entry records what the artifact proves, what it does not, and the tools that parse it.',
      'Notes are version-controlled, so the reference grows as I study.',
    ],
    stack: ['Python', 'TinyDB', 'pytest'],
    status: 'active',
  },
  {
    name: 'laptop-soc',
    summary: 'A lightweight security operations setup that runs on a single laptop.',
    details: [
      'Host telemetry from auditd and osquery, network alerts from Suricata.',
      'Scheduled lynis and rkhunter audits, with triage reports.',
      'A tmux dashboard for alerts, hunting and status at a glance.',
    ],
    stack: ['auditd', 'Suricata', 'osquery', 'Bash', 'tmux'],
    status: 'active',
  },
  {
    name: 'local-agents',
    summary: 'Local AI agents for notes, research and security work, each with its own job.',
    details: [
      'Runs on local models, so sensitive material stays on the machine.',
      'Agents run as separate Linux users to limit what each one can touch.',
      'Every agent action is logged and reviewable from the SOC.',
    ],
    stack: ['Ollama', 'Linux', 'Bash'],
    status: 'active',
  },
];
