import { useLanguage } from '../i18n/LanguageContext';
import React from 'react';
import { WarningIcon } from './Icons';

export const SafetySection: React.FC = () => {
  const { t } = useLanguage();
  const protocols = [
    {
      step: '01',
      title: t("ENVIRONMENT & WIND VECTOR ANALYSIS"),
      instruction: t("Always examine wind velocity and direction before igniting hand flares or smoke canisters. Stand facing downwind so particulates and radiant heat blow away from your face, body, and adjacent spectators. Never ignite under enclosed roofs, within tunnels, or near combustible banners.")
    },
    {
      step: '02',
      title: t("PULL-RING DEPLOYMENT PROTOCOL"),
      instruction: t("Firmly grasp the cold-touch base handle with your dominant hand. Extend arm at a 45-degree angle pointing downward and away from your body. With the opposite hand, pull the ignition ring straight and firmly in one decisive motion. Never aim or angle towards people or playing fields.")
    },
    {
      step: '03',
      title: t("POST-BURN SAFE QUENCHING"),
      instruction: t("Pyrotechnic metal casings retain extreme residual temperatures (up to 300°C) for several minutes after flame extinction. Immediately submerge burned shells into a bucket of water or moist sand. Never throw burning or smoldering canisters into dry waste bins.")
    },
    {
      step: '04',
      title: t("STORAGE & LEGAL MANDATES"),
      instruction: t("Store ordnance strictly in cool, dry, dark environments away from children, direct sunlight, and static sources. Products are strictly restricted to verified adults aged 18 and older. Compliance with regional public safety statutes is the sole responsibility of the purchaser.")
    }
  ];

  return (
    <section className="w-full bg-white border-b border-hairline py-12 md:py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="border-b border-hairline pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-accent font-mono text-xs font-bold tracking-widest uppercase mb-1">
              <WarningIcon className="w-4 h-4 text-accent" />
              <span>{t("MANDATORY PROTOCOL // 18+ ENFORCEMENT")}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-primary tracking-tight uppercase">{t("SAFETY DIRECTIVES")}</h2>
          </div>
          <div className="font-mono text-xs text-secondary">{t("SPECIFICATION STANDARD: EN 16263 / T4")}</div>
        </div>

        {/* Warning Callout Box */}
        <div className="p-6 bg-surface border-l-4 border-accent font-mono text-xs md:text-sm text-primary leading-relaxed space-y-2">
          <div className="font-bold uppercase tracking-wider text-accent">{t("CLASSIFICATION: CLASS 1.4G PYROTECHNIC ARTICLES")}</div>
          <p>{t("Signal flares and high-output smoke screens generate intense thermite reactions and dense aerosol dispersions. Incorrect handling can result in severe cutaneous burns, permanent ocular damage, or hazardous fume inhalation. Review all four protocol directives prior to live deployment.")}</p>
        </div>

        {/* Protocols Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {protocols.map((p) => (
            <div key={p.step} className="border border-hairline p-6 bg-white space-y-3">
              <div className="flex justify-between items-center border-b border-hairline pb-2 font-mono">
                <span className="text-xs text-secondary font-bold">{t("PROTOCOL //")} {p.step}</span>
                <span className="text-[10px] bg-surface text-primary px-2 py-0.5 uppercase border border-hairline">{t("REQUIRED")}</span>
              </div>
              <h3 className="font-bold text-sm md:text-base text-primary uppercase tracking-tight">
                {p.title}
              </h3>
              <p className="font-mono text-xs text-secondary leading-relaxed">
                {p.instruction}
              </p>
            </div>
          ))}
        </div>

        {/* Emergency Response Footnote */}
        <div className="border border-hairline p-5 font-mono text-xs text-secondary space-y-2">
          <div className="font-bold text-primary uppercase">{t("FIRST AID & EMERGENCY CONTINGENCY:")}</div>
          <p>{t("In the event of accidental thermal contact: Flood burned area immediately with abundant cold potable water for a minimum of 15 minutes. Do not remove adhered clothing from burn site. Seek emergency medical evaluation without delay.")}</p>
        </div>
      </div>
    </section>
  );
};
