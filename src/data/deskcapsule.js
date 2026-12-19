export const deskCapsule = {
  name: 'DeskCapsule',
  path: '/products/deskcapsule',
  modifiedAt: '2026-12-19',
  downloadUrl: 'https://drive.google.com/file/d/1nAN0-CrEKNZNsY3xkhbdqR1O_JiMuRxb/view?usp=sharing',
  installer: 'DeskCapsule-Setup-x64.msi',
  os: 'Windows 11 (64-bit, x64)',
  description: 'DeskCapsule by HanovaDevs saves selected apps, files, links and window layouts as reusable Windows 11 workspaces. See how it works and download the preview.',
  icon: '/products/deskcapsule/icon.png',
  screenshots: {
    library: {
      src: '/products/deskcapsule/library.webp', small: '/products/deskcapsule/library-720.webp',
      width: 1600, height: 938, alt: 'DeskCapsule library with saved workspaces, layout thumbnails and Restore buttons',
    },
    capture: {
      src: '/products/deskcapsule/capture.webp', small: '/products/deskcapsule/capture-720.webp',
      width: 1600, height: 938, alt: 'DeskCapsule capture screen listing open Windows apps beside the selection preview',
    },
    import: {
      src: '/products/deskcapsule/import.webp', small: '/products/deskcapsule/import-720.webp',
      width: 1600, height: 942, alt: 'DeskCapsule import screen prompting users to choose a capsule package for inspection',
    },
  },
  features: [
    'Capture selected open windows or build a workspace manually',
    'Save apps, selected files and folders, web links and window positions',
    'Review app, resource and display compatibility before restoring',
    'Export and inspect portable .deskcapsule packages with optional files',
    'Check restore history and retry individual items',
  ],
}

export const deskCapsuleFaq = [
  { question: 'What is DeskCapsule?', answer: 'DeskCapsule is a Windows workspace manager built by HanovaDevs. A capsule is a reusable recipe that remembers which apps and resources you want to open and where compatible windows should go.' },
  { question: 'Does DeskCapsule recover unsaved work or browser tabs?', answer: 'No. Save your documents before leaving a workspace. DeskCapsule does not recover unsaved edits, copy app sign-ins, or restore a browser session. You can add individual web links as resources.' },
  { question: 'Can I move a capsule to a different PC?', answer: 'Yes. Export a .deskcapsule package and inspect it in DeskCapsule on the receiving PC. You can include copies of selected eligible files, but the package does not carry the apps themselves. Review missing apps, paths or displays before restoring.' },
  { question: 'Can every Windows app be restored exactly as it was?', answer: 'No. Some apps and Windows environments restrict launching or repositioning. DeskCapsule lets you review the plan and see what opened, moved, failed or was skipped in Restore history.' },
  { question: 'Where does DeskCapsule keep my workspaces?', answer: 'DeskCapsule stores your capsule library locally on your PC. Export is a separate action: review the resources and optional files before sharing a package.' },
  { question: 'What do I need to install DeskCapsule?', answer: 'The preview installer is for Windows 11 x64 and requires Microsoft Edge WebView2 Runtime. It installs for the current Windows user and bundles the .NET runtime. The preview MSI is unsigned.' },
]
