// Update this array with the actual names of your image files
const PHOTOS = [
  { src: '/images/1.jpg', label: '01' },
  { src: '/images/2.jpg', label: '02' },
  { src: '/images/3.jpg', label: '03' },
  { src: '/images/4.jpg', label: '04' },
  { src: '/images/5.jpg', label: '05' },
  { src: '/images/6.jpg', label: '06' },
  { src: '/images/7.jpg', label: '07' },
  { src: '/images/8.jpg', label: '08' },
  { src: '/images/9.jpg', label: '09' },
  { src: '/images/10.jpg', label: '10' },
  { src: '/images/11.jpg', label: '11' },
  { src: '/images/12.jpg', label: '12' },
  { src: '/images/13.jpg', label: '13' }
];

// This duplicates the array so the scrolling animation loops seamlessly
const STRIP = [...PHOTOS, ...PHOTOS];

function Sprockets() {
  return (
    // Increased gap and padding for bigger sprockets
    <div className="flex gap-3 px-3 py-2 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          // Increased width (w-8) and height (h-4) of the sprockets
          className="flex-shrink-0 w-8 h-4 rounded-sm bg-gray-600"
        />
      ))}
    </div>
  );
}

export default function FilmReel() {
  return (
    <div className="w-full overflow-hidden bg-gray-900 py-2 select-none" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
      <div
        className="flex"
        // Increased the animation duration slightly since the elements are wider now
        style={{ animation: 'scrollFilm 30s linear infinite', width: 'max-content' }}
      >
        {STRIP.map((photo, i) => (
          // Increased frame width from 140 to 220
          <div key={i} className="flex-shrink-0 flex flex-col" style={{ width: 220 }}>
            <Sprockets />
            <div
              className="mx-3 rounded overflow-hidden relative"
              style={{
                // Increased image height from 100 to 160
                height: 160,
                boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.15)',
              }}
            >
              {/* THE NEW IMAGE TAG */}
              <img 
                src={photo.src} 
                alt={`Family moment ${photo.label}`} 
                className="w-full h-full object-cover absolute inset-0"
              />

              {/* film grain overlay */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
                }}
              />
              <span
                // Increased text size from text-xs to text-sm
                className="absolute bottom-2 right-3 text-white text-sm font-mono opacity-70 z-10"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}
              >
                {photo.label}
              </span>
            </div>
            <Sprockets />
          </div>
        ))}
      </div>
    </div>
  );
}