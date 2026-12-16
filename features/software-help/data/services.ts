import { ArrowLeftRight, Cloud, Gauge, HardDrive, KeyRound, MessageCircle, RefreshCw, Smartphone } from 'lucide-react'

export const services = [
  {
    id: 'setup', anchor: 'software-setup', title: 'New phone setup', icon: Smartphone,
    tint: 'bg-blue-100 text-blue-700',
    description: 'Set up your new device, install everyday apps and adjust text size and accessibility settings.',
    bring: 'Bring your new phone, SIM and old phone if you have it.',
    backup: 'Keep your old phone intact until you’ve checked the new one.',
  },
  {
    id: 'transfer', anchor: 'software-0', title: 'Data transfer', icon: ArrowLeftRight,
    tint: 'bg-violet-100 text-violet-700',
    description: 'Move contacts, photos, videos and documents between compatible phones.',
    bring: 'Bring both phones and their charging cables.',
    backup: 'Back up the old phone if possible. Check your files before erasing anything.',
  },
  {
    id: 'chats', anchor: 'software-chats', title: 'WhatsApp assistance', icon: MessageCircle,
    tint: 'bg-emerald-100 text-emerald-800',
    description: 'Check chat backup settings and explore ways to bring conversations to your new phone.',
    bring: 'Bring both phones and access to your WhatsApp number.',
    backup: 'Keep your chats on the old phone until the transfer is checked.',
  },
  {
    id: 'updates', anchor: 'software-1', title: 'Software updates', icon: RefreshCw,
    tint: 'bg-sky-100 text-sky-800',
    description: 'Check available updates, review installation errors and work out why an update stopped.',
    bring: 'Bring your phone, charger and any error message you saw.',
    backup: 'Back up important files before an update or reinstall if possible.',
  },
  {
    id: 'performance', anchor: 'software-performance', title: 'Slow or freezing phones', icon: Gauge,
    tint: 'bg-amber-100 text-amber-800',
    description: 'Investigate slow apps, frozen screens or repeated restarts and check if a repair may be needed.',
    bring: 'Bring the device and tell us when the problem started.',
    backup: 'If the phone won’t start, tell us which files matter most before any reset.',
  },
  {
    id: 'account', anchor: 'software-2', title: 'Account assistance', icon: KeyRound,
    tint: 'bg-indigo-100 text-indigo-700',
    description: 'Get guidance through the official Google or Apple account recovery process.',
    bring: 'Have access to your recovery email or phone number and bring proof of ownership if available.',
    backup: 'Keep your passwords and verification codes private. Recovery depends on the provider’s checks.',
  },
  {
    id: 'backup', anchor: 'software-backup', title: 'Cloud backup', icon: Cloud,
    tint: 'bg-cyan-100 text-cyan-800',
    description: 'Check what’s syncing to iCloud or Google Photos and see when your last backup finished.',
    bring: 'Bring your phone and make sure you can sign in to your own account.',
    backup: 'Keep local copies of important files until you confirm the backup is complete.',
  },
  {
    id: 'cleanup', anchor: 'software-3', title: 'Storage & app cleanup', icon: HardDrive,
    tint: 'bg-rose-100 text-rose-700',
    description: 'Find large files, review apps that show unwanted ads and decide what to keep.',
    bring: 'Bring your phone and point out which apps or alerts are causing trouble.',
    backup: 'Back up important photos and documents before deleting files.',
  },
] as const

type Service = (typeof services)[number]
export const problems: { label: string; service: Service['id'] | 'other' }[] = [
  { label: 'Set up my new phone', service: 'setup' },
  { label: 'Move photos and contacts', service: 'transfer' },
  { label: 'Transfer WhatsApp chats', service: 'chats' },
  { label: 'My phone keeps freezing', service: 'performance' },
  { label: 'My phone keeps restarting', service: 'performance' },
  { label: 'An update failed', service: 'updates' },
  { label: 'I can’t access my account', service: 'account' },
  { label: 'Back up my photos', service: 'backup' },
  { label: 'My storage is full', service: 'cleanup' },
  { label: 'I keep seeing pop-ups', service: 'cleanup' },
  { label: 'Something else', service: 'other' },
]

export type Enquire = (message: string) => void
