import { Cpu, Layers } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { exposureAreas, skillGroups, skillStats } from '../config/skills.data';

const Skills = () => {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="px-6 sm:px-9">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            index="03"
            title="Skills"
            icon={Cpu}
            subtitle="The stack I work with across security, data and software."
            action={
              <p className="text-xs text-gray-600 tabular-nums">
                {skillStats.tools} tools / {skillStats.groups} groups
              </p>
            }
          />

          <Reveal>
            <div className="hud-panel p-5 sm:p-6">
              <p className="hud-label mb-6">// stack</p>
              <div className="grid gap-5 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="flex items-center gap-2 text-xs text-gray-400 mb-2.5">
                      <group.icon className="w-3.5 h-3.5 text-neon" strokeWidth={1.5} />
                      {group.title}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pl-6">
                      {group.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 sm:mt-14" id="exposure">
            <div className="mb-5 sm:mb-6 flex items-start gap-3">
              <Layers className="mt-1 w-4 h-4 shrink-0 text-neon/70" strokeWidth={1.5} />
              <div>
                <p className="hud-label mb-1">// areas of exposure</p>
                <h3 className="text-xl font-semibold text-gray-100 tracking-tight">
                  Areas of Exposure
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  Broader domains I have worked in or studied alongside my core security focus.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {exposureAreas.map((area, index) => (
                <Reveal key={area.title} delay={index * 0.06}>
                  <div className="hud-panel hud-panel-hover h-full p-4 sm:p-5">
                    <p className="flex items-center gap-2 text-sm text-gray-200 mb-3">
                      <area.icon className="w-4 h-4 shrink-0 text-neon" strokeWidth={1.5} />
                      {area.title}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {area.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
