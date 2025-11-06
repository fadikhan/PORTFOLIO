import { Bebas_Neue } from 'next/font/google';
import SocialSection from '@/components/SocialSection';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export default function InfoPage() {
  return (
    <>
      <div className="min-h-screen relative bg-cover bg-center bg-no-repeat overflow-hidden">
        {/* Desktop Background */}
        <div 
          className="hidden md:block absolute inset-0" 
          style={{ backgroundImage: 'url(/info-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}
        />
        
        {/* Mobile Background */}
        <div 
          className="md:hidden absolute inset-0" 
          style={{ backgroundImage: 'url(/info-bg-mobile.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}
        />
        
        {/* Optional overlay for better text readability - adjust opacity as needed */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
        
        {/* Main Content */}
        <div className="pt-24 sm:pt-32 pb-20 relative z-10 min-h-screen flex items-start md:items-center">
          <div className="w-full max-w-7xl mx-auto">
            {/* Text Content */}
            <div className="space-y-1 md:space-y-6 px-4 sm:px-6 md:px-12 max-w-3xl">
              <h1 className={`text-4xl md:text-7xl font-black text-gray-900 leading-none uppercase tracking-tighter ${bebasNeue.className}`} style={{ fontWeight: 900 }}>
                Crafting Visual
                <br />
                Stories with AI
              </h1>

              <div className="text-gray-800">
                <p className="text-base md:text-lg leading-relaxed italic">
                  "The moment I understand the image completely, it stops being art."
                </p>
              </div>

              <div className="md:pt-4">
                <p className="text-lg md:text-xl font-bold text-gray-900">Muhammad Afrasyab</p>
                <p className="text-xs md:text-sm text-gray-700 mt-1">AI Filmmaker & Graphic Designer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Social Section - Outside the background container */}
      <div className="relative z-20">
        <SocialSection />
      </div>
    </>
  );
}
