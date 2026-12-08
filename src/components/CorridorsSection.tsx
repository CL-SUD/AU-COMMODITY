import { SITE_CONFIG } from "@/config/site";
import {
  EditorialReveal,
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "./EditorialReveal";

export function CorridorsSection() {
  const { corridors } = SITE_CONFIG;

  return (
    <section
      id="corridors"
      className="border-b border-[#E5E7EB] bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial headline + geographic thesis */}
          <EditorialReveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A8823A] uppercase">
              {corridors.eyebrow}
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#111827] md:text-4xl">
              {corridors.headline}
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-[#4B5563]">
              {corridors.description}
            </p>

            <p className="mt-8 border-t border-[#E5E7EB] pt-6 font-[family-name:var(--font-serif)] text-lg leading-relaxed text-[#111827]/85 italic">
              &ldquo;{corridors.thesisNote}&rdquo;
            </p>
          </EditorialReveal>

          {/* Right: Clean structured list with 1px dividers */}
          <div className="lg:col-span-7">
            <EditorialStaggerGrid className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {corridors.nodes.map((node, index) => (
                <EditorialStaggerItem key={node.desk}>
                  <div className="group grid grid-cols-1 gap-4 py-7 transition-colors duration-[250ms] ease-out sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-5">
                      <span className="tabular-data text-[11px] font-semibold tracking-[0.18em] text-[#A8823A] uppercase">
                        0{index + 1} • {node.cadence}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-semibold tracking-[-0.02em] text-[#111827] transition-colors duration-[250ms] ease-out group-hover:text-[#A8823A]">
                        {node.desk}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#4B5563] uppercase">
                        {node.corridor}
                      </p>
                    </div>

                    <div className="sm:col-span-7 sm:pt-5">
                      <p className="text-sm leading-[1.7] text-[#4B5563]">
                        {node.role}
                      </p>
                    </div>
                  </div>
                </EditorialStaggerItem>
              ))}
            </EditorialStaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
