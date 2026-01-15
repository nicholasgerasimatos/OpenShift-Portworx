import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import './index.css'

// Icons as simple SVG components
const Icons = {
  Sun: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  ),
  Moon: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  ),
  Menu: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  ),
  X: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
  Copy: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  Server: () => <span>🖥️</span>,
  Network: () => <span>🌐</span>,
  Storage: () => <span>💾</span>,
  Shield: () => <span>🛡️</span>,
  Tool: () => <span>🔧</span>,
  Rocket: () => <span>🚀</span>,
  Book: () => <span>📖</span>,
  Lightning: () => <span>⚡</span>,
  Backup: () => <span>💿</span>,
  Gear: () => <span>⚙️</span>,
  Bug: () => <span>🐛</span>,
  Star: () => <span>⭐</span>,
}

// Navigation structure
const navigation = [
  { path: '/', label: 'Introduction', icon: 'Book' },
  { path: '/overview', label: 'Solution Overview', icon: 'Rocket' },
  { path: '/planning', label: 'Planning & Prerequisites', icon: 'Tool' },
  { path: '/infrastructure', label: 'Physical Infrastructure', icon: 'Server' },
  { path: '/openshift-install', label: 'OpenShift Installation', icon: 'Lightning' },
  { path: '/storage', label: 'Storage Integration (CSI)', icon: 'Storage' },
  { path: '/virtualization', label: 'OpenShift Virtualization', icon: 'Server' },
  { path: '/security', label: 'Security Hardening', icon: 'Shield' },
  { path: '/day2-ops', label: 'Day 2 Operations', icon: 'Tool' },
  { path: '/performance', label: 'Performance Tuning', icon: 'Lightning' },
  { path: '/backup-dr', label: 'Backup & Disaster Recovery', icon: 'Backup' },
  { path: '/upgrades', label: 'Upgrades & Lifecycle', icon: 'Gear' },
  { path: '/automation', label: 'Automation & CI/CD', icon: 'Rocket' },
  { path: '/troubleshooting', label: 'Troubleshooting', icon: 'Bug' },
  { path: '/advanced', label: 'Advanced Use Cases', icon: 'Star' },
]

// Code Block Component
function CodeBlock({ language = 'bash', code, title }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-lang">{title || language}</span>
        <button className={`copy-button ${copied ? 'copied' : ''}`} onClick={handleCopy}>
          {copied ? <><Icons.Check /> Copied!</> : <><Icons.Copy /> Copy</>}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  )
}

// Table Component
function Table({ headers, rows }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {headers.map((header, i) => <th key={i}>{header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Alert Component
function Alert({ type = 'info', children }) {
  return (
    <div className={`alert alert-${type}`}>
      <span className="alert-icon">
        {type === 'info' && 'ℹ️'}
        {type === 'success' && '✅'}
        {type === 'warning' && '⚠️'}
        {type === 'error' && '❌'}
      </span>
      <div>{children}</div>
    </div>
  )
}

// Sidebar Component
function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  return (
    <>
      <div className={`overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">FS</div>
            <span className="sidebar-logo-text">FlashStack Docs</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-title">Documentation</div>
            {navigation.map(item => {
              const Icon = Icons[item.icon]
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <span className="nav-icon"><Icon /></span>
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </nav>
      </aside>
    </>
  )
}

// Header Component
function Header({ theme, toggleTheme, toggleSidebar }) {
  const location = useLocation()
  const currentPage = navigation.find(n => n.path === location.pathname) || navigation[0]

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="mobile-menu-toggle" onClick={toggleSidebar}>
          <Icons.Menu />
        </button>
        <h1 className="header-title">{currentPage.label}</h1>
      </div>
      <div className="header-actions">
        <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Icons.Sun /> : <Icons.Moon />}
        </button>
      </div>
    </header>
  )
}

// Page wrapper for consistent styling
function PageWrapper({ children }) {
  return (
    <div className="content-wrapper fade-in">
      {children}
    </div>
  )
}

// Introduction Page
function Introduction() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>FlashStack OpenShift Implementation Guide</h1>
        <div className="content-meta">
          <span>Last updated: January 2025</span>
          <span>•</span>
          <span>OpenShift 4.17</span>
        </div>
      </div>

      <div className="card">
        <h2>Purpose of this Document</h2>
        <p>
          This comprehensive guide provides detailed instructions and best practices for planning,
          implementing, operating, and maintaining a Cisco Validated Design (CVD) for FlashStack
          with Red Hat OpenShift Container Platform on bare metal.
        </p>
        <p>
          It covers Cisco UCS infrastructure, Pure Storage integration, OpenShift installation,
          configuration, and ongoing management.
        </p>
      </div>

      <div className="card">
        <h2>Target Audience</h2>
        <p>
          This document is intended for experienced infrastructure engineers, OpenShift administrators,
          solution architects, and technical personnel responsible for deploying and managing FlashStack
          solutions with OpenShift Container Platform.
        </p>
        <Alert type="info">
          A foundational understanding of Cisco UCS, Pure Storage, Red Hat OpenShift, networking,
          and virtualization concepts is assumed.
        </Alert>
      </div>

      <div className="card">
        <h2>Key Benefits</h2>
        <ul>
          <li><strong>Simplicity:</strong> Pre-validated architecture reduces deployment time and risk</li>
          <li><strong>Scalability:</strong> Grow compute, network, and storage independently</li>
          <li><strong>Performance:</strong> All-flash storage with sub-millisecond latency</li>
          <li><strong>Automation:</strong> End-to-end automation with Terraform and Ansible</li>
          <li><strong>Container and VM Support:</strong> Run both with OpenShift Virtualization</li>
          <li><strong>Security:</strong> Integrated security at all layers</li>
          <li><strong>Resiliency:</strong> No single point of failure</li>
        </ul>
      </div>

      <Alert type="warning">
        <strong>Disclaimer:</strong> This guide provides recommendations based on a validated design.
        Every environment is unique. Always refer to official documentation from Cisco, Pure Storage,
        and Red Hat before implementing in production.
      </Alert>
    </PageWrapper>
  )
}

// Solution Overview Page
function SolutionOverview() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>Solution Overview</h1>
      </div>

      <div className="card">
        <h2>FlashStack Architecture</h2>
        <p>
          FlashStack is a defined set of hardware and software that serves as an integrated
          foundation for both virtualized and non-virtualized solutions. This CVD implements
          Red Hat OpenShift Container Platform on FlashStack using:
        </p>
        <ul>
          <li><strong>Compute:</strong> Cisco UCS B-Series or C-Series Servers managed by Cisco Intersight</li>
          <li><strong>Network:</strong> Cisco Nexus switching for Ethernet and Cisco MDS switches for FC</li>
          <li><strong>Storage:</strong> Pure Storage FlashArray//X or FlashArray//C</li>
          <li><strong>Platform:</strong> Red Hat OpenShift Container Platform 4.14 or newer</li>
          <li><strong>Management:</strong> Cisco Intersight with optional Terraform Cloud Integration</li>
        </ul>
      </div>

      <div className="card">
        <h2>Hardware Requirements</h2>
        <Table
          headers={['Component', 'Minimum', 'Recommended', 'Enterprise Scale']}
          rows={[
            ['Control Plane Nodes', '3× UCS B200/C220 M6 (8c/64GB)', '3× (16c/128GB)', '3-5× (32c+/256GB+)'],
            ['Worker Nodes', '3× UCS B200/C220 M6 (8c/32GB)', '6× (32c/128GB)', '9+× (64c+/512GB+)'],
            ['Network (Ethernet)', '2× UCS 6454 FIs, 2× Nexus 9336C-FX2', 'Same', '4× Nexus 9336C-FX2'],
            ['Network (FC)', '2× MDS 9132T/9148T', '2× MDS 9148T+', '2× MDS 9396T'],
            ['Storage', '1× FlashArray//X70', '1× FlashArray//X90', '2× FlashArray//X90'],
          ]}
        />
      </div>

      <div className="card">
        <h2>Software Requirements</h2>
        <Table
          headers={['Component', 'Minimum Version', 'Recommended Version']}
          rows={[
            ['OpenShift Container Platform', '4.14', '4.17 or later'],
            ['OpenShift Virtualization', '4.14', '4.17 or later'],
            ['UCS Manager / FI Firmware', '4.3(2)', '4.3(4)+'],
            ['Pure Storage Purity OS', '6.3.x', '6.5.x+'],
            ['Portworx Enterprise', '3.2.x', '3.2.x or newer'],
            ['Cisco Intersight', 'Base', 'Infrastructure Service'],
            ['Ansible', '2.15+', 'ansible-core 2.16+'],
          ]}
        />
      </div>
    </PageWrapper>
  )
}

// Planning Page
function Planning() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>Planning and Prerequisites</h1>
      </div>

      <div className="card">
        <h2>Network Design Considerations</h2>
        <Table
          headers={['Network Type', 'Purpose', 'Bandwidth', 'MTU']}
          rows={[
            ['OOB Management', 'UCSM, FI Mgmt, CIMC, Switch Mgmt', '1 Gbps', '1500'],
            ['PXE/Provisioning', 'OpenShift node OS deployment', '1-10 Gbps', '1500'],
            ['OCP Machine Network', 'OpenShift Node IP addresses', '10-25+ Gbps', '1500'],
            ['Storage (iSCSI/NFS)', 'Access to Pure Storage', '25+ Gbps', '9000'],
            ['Application Ingress', 'External access via Ingress/LB', '25-100+ Gbps', '1500'],
          ]}
        />
      </div>

      <div className="card">
        <h2>Implementation Checklist</h2>
        <h3>Physical Infrastructure Readiness</h3>
        <ul className="checklist">
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Rack and power equipment</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Configure physical networking</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Verify connectivity between components</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Establish firmware baselines</li>
        </ul>

        <h3>Network Prerequisites</h3>
        <ul className="checklist">
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> DNS: Forward/reverse records for all nodes</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> DNS: Wildcard record for *.apps.cluster.domain</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> NTP: Reliable sources accessible by all nodes</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> DHCP: Reservations for OCP Machine Network</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Firewall: Required ports open</li>
        </ul>

        <h3>Portworx Preparation</h3>
        <ul className="checklist">
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Latest Purity OS installed (backend storage)</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> 3+ Worker nodes for high availability</li>
          <li className="checklist-item"><input type="checkbox" className="checklist-checkbox" /> Ports 9001-9015 open between nodes</li>
        </ul>
      </div>

      <div className="card">
        <h2>System Sizing Guidelines</h2>
        <h3>Control Plane Nodes (Minimum 3)</h3>
        <ul>
          <li><strong>CPU:</strong> 8+ cores (16+ recommended)</li>
          <li><strong>Memory:</strong> 64GB+ (128GB+ recommended)</li>
          <li><strong>Disk (OS):</strong> 120GB SSD/NVMe</li>
          <li><strong>Disk (etcd):</strong> 150GB+ low-latency NVMe/SSD</li>
          <li><strong>Network:</strong> Redundant 10Gbps+ (25Gbps+ recommended)</li>
        </ul>

        <h3>Worker Nodes (Minimum 3)</h3>
        <ul>
          <li><strong>CPU:</strong> 8+ cores (32-64+ recommended)</li>
          <li><strong>Memory:</strong> 32GB+ (128-512GB+ recommended)</li>
          <li><strong>Disk (OS):</strong> 120GB SSD/NVMe</li>
          <li><strong>Network:</strong> Redundant 10Gbps+ (25Gbps+ recommended)</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

// Infrastructure Page
function Infrastructure() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>Physical Infrastructure Implementation</h1>
      </div>

      <div className="card">
        <h2>Cisco UCS and Network Deployment</h2>

        <h3>1. Cisco Intersight Setup</h3>
        <ol>
          <li>Create or use an existing Cisco Intersight account</li>
          <li>Claim your Fabric Interconnects</li>
          <li>Deploy Intersight Assist if using SaaS model</li>
          <li>Ensure device connectors can reach Intersight</li>
        </ol>

        <h3>2. BIOS Policy Configuration</h3>
        <CodeBlock
          title="ocp-bios-policy"
          language="text"
          code={`CPU Performance: Enterprise or High Throughput
CPU Power Management: Performance
Processor C State: Disabled
NUMA Optimization: Clustered or Flat
Intel VT-x / VT-d: Enabled
SR-IOV: Enabled (for OpenShift Virtualization)
Hyper-Threading: Enabled
Boot Mode: UEFI (Required for OCP 4.x)`}
        />

        <h3>3. Boot Order Policy</h3>
        <ol>
          <li>PXE vNIC (for IPI/Assisted deployment)</li>
          <li>Local Disk (or SAN LUN for SAN boot)</li>
          <li>(Optional) Virtual Media for recovery</li>
        </ol>
      </div>

      <div className="card">
        <h2>Pure Storage Configuration</h2>

        <h3>1. FlashArray Initial Setup</h3>
        <ol>
          <li>Configure management interfaces (IP, netmask, gateway)</li>
          <li>Set up DNS, NTP, and SMTP/Syslog alerting</li>
          <li>Connect to Pure1 for cloud-based analytics</li>
          <li>Upgrade Purity OS to 6.5.x+ recommended</li>
        </ol>

        <h3>2. Create API User for CSI Driver</h3>
        <Alert type="info">
          Create a dedicated user (e.g., <code>openshift-csi</code>) with <code>array_admin</code> role
          and generate an API token for CSI driver integration.
        </Alert>
      </div>
    </PageWrapper>
  )
}

// OpenShift Installation Page
function OpenShiftInstall() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>OpenShift Installation and Configuration</h1>
      </div>

      <div className="card">
        <h2>Deployment Options</h2>
        <ol>
          <li><strong>IPI (Bare Metal):</strong> Recommended - automated provisioning via <code>openshift-install</code></li>
          <li><strong>Assisted Installer:</strong> GUI-driven via Red Hat Cloud Console</li>
          <li><strong>UPI:</strong> Maximum control, more complex</li>
        </ol>
      </div>

      <div className="card">
        <h2>IPI Installation Steps</h2>

        <h3>1. Prepare Bastion Host</h3>
        <CodeBlock
          language="bash"
          code={`# Install required tools on RHEL 9 bastion
sudo dnf install -y podman git openshift-clients jq httpd wget`}
        />

        <h3>2. Download OpenShift Installer</h3>
        <CodeBlock
          language="bash"
          code={`LATEST_OCP_VERSION="4.17.latest"
MIRROR_URL="https://mirror.openshift.com"

curl -k \${MIRROR_URL}/pub/openshift-v4/clients/ocp/\${LATEST_OCP_VERSION}/openshift-install-linux.tar.gz -o openshift-install.tar.gz
curl -k \${MIRROR_URL}/pub/openshift-v4/clients/ocp/\${LATEST_OCP_VERSION}/openshift-client-linux.tar.gz -o openshift-client.tar.gz

tar -xzf openshift-install.tar.gz
tar -xzf openshift-client.tar.gz
sudo mv oc kubectl openshift-install /usr/local/bin/`}
        />

        <h3>3. Create install-config.yaml</h3>
        <CodeBlock
          language="yaml"
          code={`apiVersion: v1
baseDomain: "example.com"
metadata:
  name: "flashstack-ocp"
networking:
  clusterNetwork:
  - cidr: 10.128.0.0/14
    hostPrefix: 23
  machineNetwork:
  - cidr: "192.168.1.0/24"
  networkType: "OVNKubernetes"
  serviceNetwork:
  - "172.30.0.0/16"
platform:
  baremetal:
    apiVIP: "192.168.1.5"
    ingressVIP: "192.168.1.6"
    hosts:
      - name: ocp-master-0
        role: master
        bmc:
          address: "ipmi://<cimc_ip>"
        bootMACAddress: "AA:BB:CC:DD:EE:01"
compute:
- name: worker
  replicas: 3
controlPlane:
  name: master
  replicas: 3
pullSecret: '<your_pull_secret>'
sshKey: '<your_ssh_public_key>'`}
        />

        <h3>4. Start Installation</h3>
        <CodeBlock
          language="bash"
          code={`# Generate manifests (optional customization)
openshift-install create manifests --dir=./

# Start the installation
openshift-install create cluster --dir=./ --log-level=info`}
        />
        <Alert type="info">Installation typically takes 40-90 minutes.</Alert>
      </div>

      <div className="card">
        <h2>Post-Installation Validation</h2>
        <CodeBlock
          language="bash"
          code={`# Set KUBECONFIG
export KUBECONFIG=~/ocp-flashstack-install/auth/kubeconfig

# Verify cluster health
oc get nodes -o wide
oc get clusterversion
oc get co  # All should be AVAILABLE=True`}
        />
      </div>
    </PageWrapper>
  )
}

// Storage CSI Page (Portworx)
function StorageCSI() {
  return (
    <PageWrapper>
      <div className="content-header">
        <h1>Storage Integration (Portworx Enterprise)</h1>
      </div>

      <div className="card">
        <h2>1. Install Portworx Operator</h2>
        <ol>
          <li>Navigate to <strong>Operators → OperatorHub</strong></li>
          <li>Search for "Portworx Enterprise"</li>
          <li>Click <strong>Install</strong> (stable channel, create 'portworx' namespace)</li>
          <li>Wait for operator installation to complete</li>
        </ol>
      </div>

      <div className="card">
        <h2>2. Configure StorageCluster</h2>
        <p>Create a <code>StorageCluster</code> to deploy the Portworx platform using FlashArray LUNs.</p>
        <CodeBlock
          language="yaml"
          title="px-storagecluster.yaml"
          code={`apiVersion: core.libopenstorage.org/v1
kind: StorageCluster
metadata:
  name: px-cluster
  namespace: portworx
spec:
  image: portworx/oci-monitor:3.2.0
  kvdb:
    internal: true
  storage:
    useAll: true # Consumes unformatted LUNs
  userInterface:
    enabled: true
    image: portworx/px-central:3.0.0
  monitoring:
    prometheus:
      enabled: true
      exportMetrics: true`}
        />
        <CodeBlock
          language="bash"
          code={`oc get pods -n portworx # Verify deployment`}
        />
      </div>

      <div className="card">
        <h2>3. Create StorageClasses</h2>
        <CodeBlock
          language="yaml"
          title="px-csi-db.yaml"
          code={`apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: px-csi-db
provisioner: kubernetes.io/portworx-volume
parameters:
  repl: "2"
  io_profile: "db"
  priority_io: "high"
allowVolumeExpansion: true
reclaimPolicy: Delete`}
        />
        <CodeBlock
          language="yaml"
          title="px-csi-replicated.yaml"
          code={`apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: px-csi-replicated
provisioner: kubernetes.io/portworx-volume
parameters:
  repl: "2"
  io_profile: "auto"
allowVolumeExpansion: true`}
        />
      </div>

      <div className="card">
        <h2>4. Test Dynamic Provisioning</h2>
        <CodeBlock
          language="yaml"
          title="test-pvc-px.yaml"
          code={`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: px-test-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 2Gi
  storageClassName: px-csi-replicated`}
        />
        <CodeBlock
          language="bash"
          code={`oc apply -f test-pvc-px.yaml
oc get pvc px-test-pvc  # Should become Bound`}
        />
      </div>
    </PageWrapper>
  )
}

// Placeholder pages for remaining sections
function Virtualization() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>OpenShift Virtualization</h1></div>
      <div className="card">
        <h2>Install OpenShift Virtualization Operator</h2>
        <ol>
          <li>Navigate to <strong>Operators → OperatorHub</strong></li>
          <li>Search for "OpenShift Virtualization"</li>
          <li>Click <strong>Install</strong> (stable channel)</li>
          <li>Create <strong>HyperConverged</strong> CR to deploy components</li>
        </ol>
        <CodeBlock
          language="yaml"
          code={`apiVersion: hco.kubevirt.io/v1beta1
kind: HyperConverged
metadata:
  name: kubevirt-hyperconverged
  namespace: openshift-cnv
spec:
  # Enable SR-IOV for high-performance VM networking
  featureGates:
    sriov: true`}
        />
      </div>
    </PageWrapper>
  )
}

function Security() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Security Hardening</h1></div>
      <div className="card">
        <h2>Platform Security Recommendations</h2>
        <ul>
          <li><strong>Authentication:</strong> Configure enterprise IdP (LDAP, OAuth)</li>
          <li><strong>RBAC:</strong> Implement principle of least privilege</li>
          <li><strong>Network Policies:</strong> Control pod-to-pod communication</li>
          <li><strong>Image Security:</strong> Use Quay with Clair scanning</li>
          <li><strong>Compliance:</strong> Deploy Compliance Operator for CIS/NIST benchmarks</li>
          <li><strong>Pod Security:</strong> OpenShift 4.14+ enforces PSA by default</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

function DayTwoOps() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Day 2 Operations</h1></div>
      <div className="card">
        <h2>Monitoring & Observability</h2>
        <p>OpenShift includes Prometheus and Grafana for platform monitoring. Enable user workload monitoring for application metrics and Portworx telemetry.</p>
        <CodeBlock
          language="bash"
          code={`# Check cluster health
oc get nodes
oc get co
oc adm top nodes`}
        />
      </div>
    </PageWrapper>
  )
}

function Performance() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Performance Tuning</h1></div>
      <div className="card">
        <h2>Key Tuning Areas</h2>
        <ul>
          <li><strong>CPU Manager:</strong> Enable static policy for guaranteed pods</li>
          <li><strong>HugePages:</strong> Configure for databases and JVMs</li>
          <li><strong>Topology Manager:</strong> NUMA alignment for latency-sensitive workloads</li>
          <li><strong>MTU 9000:</strong> Jumbo frames for storage networks</li>
          <li><strong>Pure Storage QoS:</strong> Define bandwidth/IOPS policies</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

function BackupDR() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Backup & Disaster Recovery</h1></div>
      <div className="card">
        <h2>Backup Strategy</h2>
        <ul>
          <li><strong>Etcd Backup:</strong> Critical cluster state - automated backups on control plane</li>
          <li><strong>OADP:</strong> OpenShift API for Data Protection (Velero-based) for applications</li>
          <li><strong>Pure Storage:</strong> Snapshots, async replication, ActiveCluster for DR</li>
        </ul>
        <CodeBlock
          language="bash"
          title="Manual etcd backup"
          code={`oc debug node/<master-node-name>
chroot /host
/usr/local/bin/cluster-backup.sh /home/core/backup/`}
        />
      </div>
    </PageWrapper>
  )
}

function Upgrades() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Upgrades & Lifecycle Management</h1></div>
      <div className="card">
        <h2>OpenShift Upgrade Process</h2>
        <CodeBlock
          language="bash"
          code={`# Check available updates
oc adm upgrade

# Upgrade to latest in channel
oc adm upgrade --to-latest

# Or specify version
oc adm upgrade --to <version>

# Monitor progress
oc get clusterversion
oc get co`}
        />
        <Alert type="warning">
          Always backup etcd and applications before major upgrades. Check release notes for known issues.
        </Alert>
      </div>
    </PageWrapper>
  )
}

function Automation() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Automation & CI/CD</h1></div>
      <div className="card">
        <h2>Infrastructure as Code</h2>
        <ul>
          <li><strong>Terraform:</strong> Cisco Intersight, Pure Storage, network automation</li>
          <li><strong>Ansible:</strong> Pre/post OCP tasks, UCS modules, Pure modules</li>
          <li><strong>GitOps:</strong> Argo CD or Flux for declarative cluster management</li>
        </ul>
      </div>
      <div className="card">
        <h2>CI/CD Options</h2>
        <ul>
          <li><strong>OpenShift Pipelines:</strong> Tekton-based, cloud-native</li>
          <li><strong>Jenkins:</strong> Deploy on OCP with Kubernetes plugin</li>
          <li><strong>GitLab CI/CD:</strong> Use GitLab Runners on OpenShift</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

function Troubleshooting() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Troubleshooting</h1></div>
      <div className="card">
        <h2>Common Commands</h2>
        <CodeBlock
          language="bash"
          code={`# Cluster health
oc get nodes
oc get co
oc get events -n <namespace> --sort-by='.lastTimestamp'

# Pod debugging
oc describe pod <pod> -n <namespace>
oc logs <pod> -n <namespace>
oc exec -it <pod> -n <namespace> -- bash

# Node debugging
oc debug node/<node-name>
chroot /host
systemctl status kubelet
journalctl -u kubelet -f

# Collect diagnostics
oc adm must-gather --dest-dir=./must-gather-output`}
        />
      </div>
    </PageWrapper>
  )
}

function Advanced() {
  return (
    <PageWrapper>
      <div className="content-header"><h1>Advanced Use Cases</h1></div>
      <div className="card">
        <h2>Workload Scenarios</h2>
        <ul>
          <li><strong>AI/ML:</strong> GPU integration with NVIDIA Operator, OpenDataHub</li>
          <li><strong>High-Performance Databases:</strong> PostgreSQL, MongoDB with Portworx</li>
          <li><strong>Multi-Cluster:</strong> Red Hat ACM for cluster management</li>
          <li><strong>Serverless:</strong> OpenShift Serverless (Knative)</li>
          <li><strong>Service Mesh:</strong> OpenShift Service Mesh (Istio)</li>
          <li><strong>Edge:</strong> SNO or 3-node compact clusters</li>
        </ul>
      </div>
    </PageWrapper>
  )
}

// Main App Component
function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const toggleSidebar = () => setSidebarOpen(o => !o)
  const closeSidebar = () => setSidebarOpen(false)

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <Header theme={theme} toggleTheme={toggleTheme} toggleSidebar={toggleSidebar} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Introduction />} />
            <Route path="/overview" element={<SolutionOverview />} />
            <Route path="/planning" element={<Planning />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/openshift-install" element={<OpenShiftInstall />} />
            <Route path="/storage" element={<StorageCSI />} />
            <Route path="/virtualization" element={<Virtualization />} />
            <Route path="/security" element={<Security />} />
            <Route path="/day2-ops" element={<DayTwoOps />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/backup-dr" element={<BackupDR />} />
            <Route path="/upgrades" element={<Upgrades />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/troubleshooting" element={<Troubleshooting />} />
            <Route path="/advanced" element={<Advanced />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
