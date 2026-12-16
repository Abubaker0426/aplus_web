import { Smartphone, BatteryCharging, Mic, Droplets, Cpu, Camera, MessageCircle, Wrench, ShieldCheck } from 'lucide-react'

export const repairs = [
  {
    id: 'screen',
    title: 'Screen & Display Replacement',
    detail: 'Choose from quality original and OLED display options, fitted with care and tested before handover.',
    time: 'Same Day',
    icon: Smartphone,
  },
  {
    id: 'battery',
    title: 'Battery Replacement',
    detail: 'Get your day back with a high-capacity replacement battery, tested for reliable performance.',
    time: 'Same Day',
    icon: BatteryCharging,
  },
  {
    id: 'charging-audio',
    title: 'Charging Port, Mic & Speaker Repair',
    detail: 'Troubleshooting and repair for charging problems, unclear calls, or sound that has stopped working.',
    time: 'Same Day',
    icon: Mic,
  },
  {
    id: 'water-damage',
    title: 'Water Damage Diagnosis & Cleanup',
    detail: 'Prompt inspection and careful internal cleanup to assess liquid exposure and possible next steps.',
    time: 'Diagnosis first',
    icon: Droplets,
  },
  {
    id: 'motherboard',
    title: 'Motherboard & IC Micro-Soldering',
    detail: 'Specialist board-level fault finding and precision component repair for complex device issues.',
    time: 'Assessment needed',
    icon: Cpu,
  },
  {
    id: 'glass-camera',
    title: 'Back Glass & Camera Lens Replacement',
    detail: 'Restore protection and clear photos with careful back-glass and camera-lens replacement.',
    time: 'Same Day',
    icon: Camera,
  },
]

export const steps = [
  { number: '01', title: 'Free Diagnosis & Quote', description: 'Tell us what’s happening. We’ll check your phone and explain the repair and price before any work begins.', icon: MessageCircle },
  { number: '02', title: 'Expert Repair', description: 'Our repair team gets to work using quality replacement parts and careful, experienced hands.', icon: Wrench },
  { number: '03', title: 'Quality Check & Warranty', description: 'We test the repair with you and explain the warranty and care guidance for your device.', icon: ShieldCheck },
]

