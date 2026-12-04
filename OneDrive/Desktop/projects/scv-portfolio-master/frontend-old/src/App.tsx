import Home from './pages/Home'
import CustomCursor from './components/CustomCursor'
import { TooltipProvider } from './components/ui/tooltip'
import { FloatingDock } from './components/ui/floating-dock'
import { FiGithub, FiLinkedin, FiMail, FiFileText } from 'react-icons/fi'
import { NeuralBackground } from './components/Hero'

const DOCK_ITEMS = [
  { href: 'https://github.com/lord-scv',                      icon: FiGithub,   label: 'GitHub' },
  { href: 'https://linkedin.com/in/sai-chaitanya-vukkalkar', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:s.vukkalkar06@gmail.com',                  icon: FiMail,     label: 'Email' },
  { href: '/resume.pdf',                                     icon: FiFileText, label: 'Resume' },
]

export default function App() {
  return (
    <TooltipProvider>
      <div className="relative min-h-screen bg-[#0a0a0f] text-[#EDEAE4]">
        {/* Full-page fixed particles neural network background */}
        <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
          <NeuralBackground />
        </div>
        
        <div className="relative z-10">
          <CustomCursor />
          <Home />
          <FloatingDock items={DOCK_ITEMS} />
        </div>
      </div>
    </TooltipProvider>
  )
}
