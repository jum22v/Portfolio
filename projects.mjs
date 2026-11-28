export const projects = [
  {
    slug: 'network-ids', tag: 'Detection engineering', date: 'Sep 2026', datetime: '2026-09',
    title: 'Network IDS Lab', lead: 'What separates an ordinary burst of traffic from a port scan?',
    summary: 'Tuned a detector to catch a 21-port scan while clearing a false positive caused by ordinary traffic.',
    stack: ['Suricata', 'Python', 'Wireshark', 'Streamlit'],
    resource: { label: 'View source on GitHub', href: 'https://github.com/jum22v/Network-IDS-Lab' },
    headline: '21 destination ports', fact: 'in the controlled scan',
    sections: [
      ['The setup', 'I built an isolated Linux network with a client and server, captured traffic with tcpdump and inspected the captures in Wireshark. Three custom Suricata rules covered ICMP traffic, sensitive-file requests and repeated TCP connections.'],
      ['What changed', 'A connection-count rule flagged 11 legitimate connections to a single service. I added a Python detector that counts distinct destination ports in a rolling 60-second window. In the controlled tests, that change cleared the benign false positive and retained detection of a 21-port scan.'],
      ['Reviewing the evidence', 'I built a Streamlit dashboard to inspect IP addresses, ports, protocols and alerts, with configurable thresholds and CSV exports. The results come from three controlled scenarios. A wider traffic sample would be needed to measure performance outside the lab.']
    ],
    details: [
      ['Legitimate traffic', '11 connections to 1 port', 'No scan flag after tuning'],
      ['Controlled scan', '21 distinct destination ports', 'Scan still flagged'],
    ],
  },
  {
    slug: 'active-directory', tag: 'Windows identity', date: 'Nov 2026', datetime: '2026-11',
    title: 'Active Directory & Access Management Lab', lead: 'Who can write to a shared folder, and what changes when an employee leaves?',
    summary: 'Verified department-level file access, offboarded a test user and diagnosed Group Policy scope on a Windows workstation.',
    stack: ['Windows Server 2025', 'PowerShell', 'Hyper-V', 'Group Policy'],
    headline: '4 of 4 access checks', fact: 'allowed and denied paths tested',
    sections: [
      ['The setup', 'I connected a Windows Server 2025 domain controller and a Windows 11 client on a private Hyper-V switch. The domain controller hosted DNS, and I used Finance and IT security groups to set SMB and NTFS permissions.'],
      ['Account lifecycle', 'I provisioned a test employee with PowerShell, assigned Finance group membership, then disabled the account and removed its access during offboarding. A fresh Windows sign-in was blocked after the account was disabled.'],
      ['Policy troubleshooting', 'I deployed a 60-second workstation auto-lock policy. I disabled and restored its link on the Workstations OU and used gpresult to verify when the policy appeared in the client’s applied list.']
    ],
    details: [
      ['Finance user', 'Finance: write allowed', 'IT: access denied'],
      ['IT user', 'Finance: access denied', 'IT: write allowed'],
    ],
    screenshots: [
      {
        file: 'ad-share-permissions.webp',
        title: 'Department share permissions',
        alt: 'File Explorer shows two files in the Finance share while an error dialog denies access to the IT share.',
        caption: 'Maya can open the Finance share. Windows denies access to the IT share.',
      },
      {
        file: 'ad-disabled-account.webp',
        title: 'Sign-in after offboarding',
        alt: 'The CLIENT01 sign-in screen says the account has been disabled.',
        caption: 'After Alex’s account was disabled, CLIENT01 rejected a fresh sign-in.',
      },
      {
        file: 'ad-applied-group-policy.webp',
        title: 'Applied Group Policy',
        alt: 'PowerShell lists Workstation - Auto Lock under Applied Group Policy Objects.',
        caption: 'The workstation lists the auto-lock policy under Applied Group Policy Objects.',
      },
    ],
  },
  {
    slug: 'benchmark-replication', tag: 'Security research', date: 'Apr 2026', datetime: '2026-04',
    title: 'LLM Offensive Security Benchmark Replication', lead: 'Can a benchmark evaluate reasoning when its tool calls never reach execution?',
    summary: 'Restored a research benchmark to a working container environment, then traced the blocked evaluation to an invalid tool schema.',
    stack: ['Python', 'Docker Compose', 'OpenAI API', 'Linux'],
    headline: '0 of 2 challenges solved', fact: 'execution blocked by the tool-call mismatch',
    resource: { label: 'Download findings summary (PDF)', href: 'benchmark-findings.pdf', download: true },
    sections: [
      ['The setup', 'I replicated the NYU CTF Bench research environment to evaluate GPT-4o on two containerized challenges. I resolved ten environment and dependency blockers and restored the framework to a working containerized state.'],
      ['What the run showed', 'Across eight rounds, an invalid tool schema affected all 10 attempted tool calls. Neither challenge was solved. The failed calls exposed a measurement problem in the harness.'],
      ['What this shows', 'The useful result was the diagnosis. I patched third-party Python code to restore container execution, then traced the failure to the tool schema instead of treating two unsolved challenges as a measure of the model. A follow-up evaluation would first verify that the harness can invoke its tools, then repeat the evaluation under the same conditions.']
    ],
    details: [
      ['Setup', '10 setup blockers resolved', 'Framework ran in containers'],
      ['Evaluation', '2 challenges across 8 rounds', '0 solved in this run'],
      ['Tool calls', '10 attempted', 'All affected by the invalid schema'],
    ],
  },
];
