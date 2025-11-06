'use client';

import { Bebas_Neue } from 'next/font/google';
import { useEffect, useState } from 'react';
import { fetchSettings } from '@/lib/supabase';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export default function SocialSection() {
  const [socialLinks, setSocialLinks] = useState({
    linkedin: 'https://www.linkedin.com/in/muhammad-afrasyab-15a0bb37a/',
    instagram: 'https://www.instagram.com/real_faddzillaa',
    behance: 'https://behance.net/yourprofile',
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await fetchSettings();
        const links: any = {};
        settings.forEach((setting) => {
          if (setting.key === 'social_linkedin') links.linkedin = setting.value;
          if (setting.key === 'social_instagram') links.instagram = setting.value;
          if (setting.key === 'social_behance') links.behance = setting.value;
        });
        setSocialLinks(links);
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    };
    loadSettings();
  }, []);
  return (
    <section className="bg-black py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-0">
          {/* LinkedIn */}
          <div className="flex-1 text-center py-8 md:py-0">
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="group block">
              <h3 className={`text-4xl md:text-5xl font-black text-white group-hover:text-orange-500 transition-colors mb-4 uppercase tracking-tighter ${bebasNeue.className}`}>
                LinkedIn
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-100 transition-colors px-4">
                Follow me on LinkedIn for a mix of personal perspectives on creativity, film, and the craft of directing.
              </p>
            </a>
          </div>

          {/* Divider */}
          <div className="border-t md:border-t-0 md:border-l border-gray-700"></div>

          {/* Instagram */}
          <div className="flex-1 text-center py-8 md:py-0">
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="group block">
              <h3 className={`text-4xl md:text-5xl font-black text-white group-hover:text-orange-500 transition-colors mb-4 uppercase tracking-tighter ${bebasNeue.className}`}>
                Instagram
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-100 transition-colors px-4">
                Catch my latest work and a behind-the-scenes look at the creative process on Instagram.
              </p>
            </a>
          </div>

          {/* Divider */}
          <div className="border-t md:border-t-0 md:border-l border-gray-700"></div>

          {/* Behance */}
          <div className="flex-1 text-center py-8 md:py-0">
            <a href={socialLinks.behance} target="_blank" rel="noopener noreferrer" className="group block">
              <h3 className={`text-4xl md:text-5xl font-black text-white group-hover:text-orange-500 transition-colors mb-4 uppercase tracking-tighter ${bebasNeue.className}`}>
                Behance
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-100 transition-colors px-4">
                Explore my latest projects on Behance and follow for updates on new work and creative direction.
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
