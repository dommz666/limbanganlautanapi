import React from 'react';

export const ArchiveSection: React.FC = () => {
  const drops = [
    {
      code: 'DROP 03 // NOCTURNAL SECTOR',
      year: 'OCT 2025',
      location: 'STADION GELORA BUNG KARNO // CURVA NORD',
      itemsCount: '4 ORDNANCE TYPES',
      status: 'ARCHIVED / DEPLETED',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
      notes: 'Deployment of high-candela magnesium torches and dual-tube crimson screens during continental derby fixture. Zero misfire rate recorded across 40 units deployed simultaneously at T-minus 5 minutes.'
    },
    {
      code: 'DROP 02 // DENSE PERIMETER',
      year: 'JUN 2025',
      location: 'MAGUWOHARJO STADIUM // SOUTH TERRACE',
      itemsCount: '3 SMOKE VARIANTS',
      status: 'ARCHIVED / DEPLETED',
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80',
      notes: 'Testing of cool-burning cobalt and deep emerald smoke canisters. High particulate density maintained in crosswinds up to 28 knots without thermal risk to nearby textiles.'
    },
    {
      code: 'DROP 01 // FOUNDATION SPEC',
      year: 'JAN 2025',
      location: 'INDUSTRIAL TEST GROUNDS // SEKTOR BARAT',
      itemsCount: 'PROTOTYPE SERIES',
      status: 'ARCHIVED / DEPLETED',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80',
      notes: 'Initial production batch of MK-1 cold-handle casings. Validated waterproofing under submerged conditions for 120 seconds prior to wire pull.'
    }
  ];

  return (
    <section className="w-full bg-white border-b border-hairline py-12 md:py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-secondary tracking-widest uppercase">
              DOCUMENTATION // HISTORICAL DEPLOYMENTS
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-primary tracking-tight uppercase">
              SEKTOR ARCHIVE
            </h2>
          </div>
          <div className="font-mono text-xs text-secondary">
            TOTAL HISTORICAL CAMPAIGNS: [03 COMPLETED]
          </div>
        </div>

        {/* Drops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {drops.map((drop, idx) => (
            <div key={idx} className="border border-hairline bg-white flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] bg-surface overflow-hidden border-b border-hairline">
                  <img
                    src={drop.image}
                    alt={drop.code}
                    className="w-full h-full object-cover filter contrast-125 grayscale-[30%] hover:grayscale-0 transition-all duration-150"
                  />
                  <div className="absolute top-2 left-2 font-mono text-[10px] bg-black text-white px-1.5 py-0.5 uppercase">
                    {drop.status}
                  </div>
                </div>

                <div className="p-5 space-y-3 font-mono">
                  <div className="flex justify-between items-center text-[11px] text-secondary border-b border-hairline pb-2">
                    <span>{drop.year}</span>
                    <span>{drop.itemsCount}</span>
                  </div>
                  <h3 className="text-base font-bold text-primary font-sans uppercase tracking-tight">
                    {drop.code}
                  </h3>
                  <div className="text-[11px] text-secondary uppercase">
                    LOCATION: {drop.location}
                  </div>
                  <p className="text-xs text-secondary leading-relaxed pt-2 border-t border-hairline font-sans">
                    {drop.notes}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-surface border-t border-hairline font-mono text-[10px] text-secondary flex justify-between">
                <span>VERIFIED OPERATIONAL LOG</span>
                <span>SEC-CODE: 0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
