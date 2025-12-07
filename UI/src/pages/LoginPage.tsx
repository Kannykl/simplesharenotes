import { Button } from '@/components/ui/button'
import { Github } from 'lucide-react'

export function LoginPage() {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

  const handleLogin = () => {
    window.location.href = `${API_URL}/auth/github/login`;
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#fdfbf7] p-4 relative overflow-hidden">
      {/* Иконки в верхнем правом углу */}
      <div className="absolute top-6 right-6 z-10">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-stone-600 hover:text-stone-900 hover:bg-stone-200/50"
          onClick={handleLogin}
        >
          <Github className="h-5 w-5" />
        </Button>
      </div>

      {/* Декоративные элементы фона (светлые) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-100/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-stone-100/50 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
