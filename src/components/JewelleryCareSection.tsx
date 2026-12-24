import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  Sun, 
  AlertCircle, 
  Check, 
  X, 
  Play, 
  RotateCcw,
  Clock
} from 'lucide-react';
import { CARE_TOPICS } from '../data/styleAndCare';

export const JewelleryCareSection: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState(CARE_TOPICS[0].id);
  const activeTopic = CARE_TOPICS.find(t => t.id === selectedTopicId) || CARE_TOPICS[0];

  return (
    <section id="care-section" className="py-16 bg-[#F8F4EE] border-t border-b border-[#EFE7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF1E4] border border-[#E5C9A3] text-[#7E192B] text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles size={13} className="text-[#C59B27]" />
            <span>Anti-Tarnish Science & Maintenance</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A0D17] tracking-tight">
            How to Care for Your Anti-Tarnish Jewellery
          </h2>
          <p className="text-sm text-[#5C453C] mt-2 leading-relaxed">
            Our 18K vacuum PVD bonded pieces are designed for carefree daily wear. Follow these simple tips to maintain radiant showroom gleam for years.
          </p>
        </div>

        {/* Interactive Care Topic Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {CARE_TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopicId(topic.id)}
              className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                selectedTopicId === topic.id
                  ? 'border-[#7E192B] bg-white shadow-sm'
                  : 'border-[#EDE4DA] bg-[#FAF7F2] hover:bg-white hover:border-[#DFC4A0]'
              }`}
            >
              <span className="text-xs font-bold text-[#53101B] line-clamp-1">{topic.title}</span>
              <span className="text-[11px] text-[#8C6D62] mt-1 line-clamp-1">{topic.summary}</span>
            </button>
          ))}
        </div>

        {/* Selected Care Topic Dossier */}
        <div className="bg-white rounded-3xl border border-[#EDE4DA] p-6 sm:p-8 shadow-xs">
          <div className="max-w-3xl mb-6">
            <h3 className="font-serif text-2xl font-bold text-[#53101B] mb-2">
              {activeTopic.title}
            </h3>
            <p className="text-sm text-[#5C453C] leading-relaxed">
              {activeTopic.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Guidelines */}
            <div className="md:col-span-7 space-y-4">
              <h4 className="text-xs font-bold text-[#53101B] uppercase tracking-wider">
                Step-by-Step Protocol
              </h4>
              <ul className="space-y-2.5 text-xs text-[#5C453C]">
                {activeTopic.guidelines.map((g, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-[#FAF6F0] rounded-xl border border-[#EFE7DE]">
                    <span className="w-5 h-5 rounded-full bg-[#FAF1E4] text-[#7E192B] font-bold flex items-center justify-center shrink-0 text-[11px]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{g}</span>
                  </li>
                ))}
              </ul>

              {activeTopic.mythVsFact && (
                <div className="p-4 bg-[#FAF1E4] rounded-2xl border border-[#E5C9A3] mt-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E192B] block mb-1">
                    Myth vs. Reality
                  </span>
                  <p className="text-xs text-[#5C453C] mb-1">
                    <strong>Myth:</strong> {activeTopic.mythVsFact.myth}
                  </p>
                  <p className="text-xs text-[#53101B] font-medium">
                    <strong className="text-emerald-700">GVE Fact:</strong> {activeTopic.mythVsFact.fact}
                  </p>
                </div>
              )}
            </div>

            {/* Dos & Don'ts */}
            <div className="md:col-span-5 space-y-4">
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
                <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                  <Check size={14} className="text-emerald-700" />
                  <span>DO'S</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-950">
                  {activeTopic.dos.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-2xl">
                <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-2">
                  <X size={14} className="text-rose-700" />
                  <span>DON'TS</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-rose-950">
                  {activeTopic.donts.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-600">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
