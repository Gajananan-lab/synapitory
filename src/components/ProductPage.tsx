import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, ChartNoAxesCombined, CircleAlert, FileCheck2, GitBranch, Layers3, Network, ShieldCheck, Waypoints } from 'lucide-react';
import { SynapitoryLogo } from './SynapitoryLogo';

const liveUrl = 'http://app.synapitory.com';

const capabilities = [
  {
    number: '01', icon: Boxes, title: 'A clearer supplier picture',
    body: 'Bring supplier profiles, contacts, supplied materials, documents, and review history into one dependable working view.',
    outcome: 'Know who supplies what, and where the record stands.',
  },
  {
    number: '02', icon: ChartNoAxesCombined, title: 'Performance with context',
    body: 'Review delivery consistency, quality observations, and procurement history together, so a change in performance is easier to interpret.',
    outcome: 'Spot a pattern before it becomes a missed commitment.',
  },
  {
    number: '03', icon: Network, title: 'Dependencies you can follow',
    body: 'Connect suppliers to materials, products, and services to see where concentration or single-source exposure may affect operations.',
    outcome: 'Trace the impact beyond the first supplier in the chain.',
  },
  {
    number: '04', icon: ShieldCheck, title: 'Risk reviews teams can explain',
    body: 'Use configurable indicators, levels, notes, and review history to make risk assessments consistent and easier to revisit.',
    outcome: 'Keep the reasoning beside the assessment.',
  },
];

const workflow = [
  ['Bring the picture together', 'Organize supplier, material, performance, and review records in a shared workspace.'],
  ['Understand what is connected', 'Follow supplier-to-material relationships and identify important points of concentration.'],
  ['Review what is changing', 'Compare delivery and quality history with the risk indicators your team tracks.'],
  ['Align on the next move', 'Prepare a focused view of exposure, thresholds, and mitigation considerations for procurement and risk reviews.'],
];

const roadmap = [
  { stage: 'Foundation', state: 'Current product direction', title: 'Make supplier intelligence usable every day', body: 'Structured supplier profiles, performance records, risk assessments, dependency context, and organized reporting form the practical core of Synap Core.' },
  { stage: 'Connected insight', state: 'Planned evolution', title: 'Bring more signals into the same decision', body: 'Build toward richer lead-time drift views, threshold-guided disruption summaries, and clearer portfolio-level context for procurement planning.' },
  { stage: 'Scaled intelligence', state: 'Future direction', title: 'Explore GPU-accelerated forecasting and briefings', body: 'As scale and validated needs call for it, explore NVIDIA RAPIDS for accelerated data and graph analytics, model training for forecasting, and private, optimized inference for executive briefings.' },
];

export function ProductPage() {
  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#2B3142]">
      <header className="sticky top-0 z-40 border-b border-[#E0E2E7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-10">
          <a href="/" aria-label="Synapitory home" className="shrink-0"><SynapitoryLogo variant="light" /></a>
          <nav aria-label="Product navigation" className="hidden items-center gap-7 text-sm text-[#5C6275] md:flex">
            <a className="transition-colors hover:text-[#08165A]" href="#capabilities">Capabilities</a>
            <a className="transition-colors hover:text-[#08165A]" href="#workflow">How it works</a>
            <a className="transition-colors hover:text-[#08165A]" href="#roadmap">Roadmap</a>
          </nav>
          <a href={liveUrl} className="header-cta-uiverse inline-flex h-10 shrink-0 items-center justify-center px-4 sm:px-[22px]">
            <span className="header-cta-uiverse-txt">Open Synap Core <ArrowUpRight className="ml-1 inline h-4 w-4" /></span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-white">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-10 lg:pb-24 lg:pt-24">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E2E5EC] bg-[#F7F8FA] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#5C6275]"><span className="h-2 w-2 rounded-full bg-[#F96501]" /> SUPPLIER INTELLIGENCE, MADE CONNECTED</div>
              <h1 className="display-hero max-w-[760px] text-[#08165A]">See the network behind every <span className="text-[#F96501]">supply decision.</span></h1>
              <p className="mt-6 max-w-[590px] text-base leading-7 text-[#4A5064] sm:text-lg sm:leading-8">Synap Core gives procurement and operations teams one place to understand supplier performance, trace critical dependencies, and bring clearer risk context into the decisions ahead.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={liveUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F96501] px-6 py-3.5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-[#e05900]">Open Synap Core <ArrowRight className="h-4 w-4" /></a>
                <a href="#capabilities" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2F2F2] px-6 py-3.5 text-[0.9375rem] font-medium text-[#08165A] transition-colors hover:bg-[#E8EAF0]">Explore capabilities <ArrowDown className="h-4 w-4" /></a>
              </div>
              <p className="mt-4 text-xs text-[#747A89]">Supplier records · Performance reviews · Risk context · Connected dependencies</p>
            </div>

            <div className="relative mx-auto w-full max-w-[570px] rounded-[28px] border border-[#E5E8EF] bg-[#F7F8FA] p-4 shadow-[0_24px_70px_rgba(8,22,90,0.09)] sm:p-6">
              <div className="flex items-center justify-between border-b border-[#E2E5EC] pb-4">
                <div><p className="text-xs font-medium uppercase tracking-[.14em] text-[#747A89]">Portfolio view</p><h2 className="mt-1 text-lg font-semibold">A connected supply picture</h2></div>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-[#5C6275]">Illustrative view</span>
              </div>
              <div className="relative mt-5 grid grid-cols-[1fr_48px_1fr] items-center gap-y-4 sm:grid-cols-[1fr_64px_1fr]">
                <div className="space-y-3">
                  <div className="rounded-xl border border-[#DDE2EC] bg-white p-3"><span className="text-[10px] font-semibold uppercase tracking-wider text-[#747A89]">Supplier</span><p className="mt-1 text-sm font-semibold text-[#08165A]">Northstar Metals</p><p className="mt-1 text-xs text-[#73798A]">Core materials · 3 linked items</p></div>
                  <div className="rounded-xl border border-[#DDE2EC] bg-white p-3"><span className="text-[10px] font-semibold uppercase tracking-wider text-[#747A89]">Supplier</span><p className="mt-1 text-sm font-semibold text-[#08165A]">Harbor Components</p><p className="mt-1 text-xs text-[#73798A]">Assemblies · 2 linked items</p></div>
                </div>
                <div className="flex flex-col items-center gap-7 text-[#F96501]" aria-hidden="true"><span className="h-px w-8 bg-[#F96501]/50 sm:w-12" /><GitBranch className="h-5 w-5" /><span className="h-px w-8 bg-[#F96501]/50 sm:w-12" /></div>
                <div className="rounded-xl border border-[#F3C6A9] bg-[#FFF8F3] p-4"><span className="text-[10px] font-semibold uppercase tracking-wider text-[#B94A08]">Business need</span><p className="mt-1 text-sm font-semibold text-[#08165A]">Assembly line A</p><div className="mt-3 flex items-center gap-2 rounded-lg bg-white p-2.5 text-xs text-[#5C6275]"><CircleAlert className="h-4 w-4 shrink-0 text-[#F96501]" /> Concentrated material exposure</div></div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#E2E5EC] pt-4 text-center">
                <div><p className="text-xs text-[#747A89]">Supplier context</p><p className="mt-1 text-xs font-semibold text-[#08165A]">Together</p></div><div><p className="text-xs text-[#747A89]">Dependency path</p><p className="mt-1 text-xs font-semibold text-[#08165A]">Traceable</p></div><div><p className="text-xs text-[#747A89]">Review focus</p><p className="mt-1 text-xs font-semibold text-[#08165A]">Actionable</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#F96501]">A sharper operating view</p><h2 className="display-section mt-3">From supplier records to decisions your team can stand behind.</h2><p className="mt-5 text-base leading-7 text-[#5C6275]">Synap Core brings the everyday details of supplier management closer to the questions that matter when plans change.</p></div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {capabilities.map(({ number, icon: Icon, title, body, outcome }) => <article key={number} className="rounded-2xl border border-[#E2E5EC] bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[.12em] text-[#9A9EAA]">{number}</span><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E9] text-[#F96501]"><Icon className="h-5 w-5" /></span></div><h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#5C6275]">{body}</p><p className="mt-5 border-t border-[#EEF0F4] pt-4 text-xs font-medium leading-5 text-[#08165A]">{outcome}</p></article>)}
            </div>
          </div>
        </section>

        <section id="workflow" className="scroll-mt-20 bg-[#08165A] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-10">
            <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#FFAE28]">How the work connects</p><h2 className="display-section mt-3 text-white">A practical path from scattered facts to shared focus.</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/70">The goal is not another dashboard to watch. It is a clearer way for teams to assemble context, review exposure, and prepare the next conversation.</p><a href={liveUrl} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#08165A] transition-colors hover:bg-[#FFF2E9]">Explore Synap Core <ArrowRight className="h-4 w-4" /></a></div>
            <ol className="divide-y divide-white/15 border-y border-white/15">
              {workflow.map(([title, body], index) => <li key={title} className="grid gap-3 py-5 sm:grid-cols-[48px_1fr] sm:gap-5"><span className="font-[var(--font-display)] text-sm font-semibold text-[#FFAE28]">0{index + 1}</span><div><h3 className="text-lg font-medium text-white">{title}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-white/70">{body}</p></div></li>)}
            </ol>
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#F96501]">Built for the people making the call</p><h2 className="display-section mt-3">Shared context for the conversations supply risk demands.</h2></div><p className="max-w-xl text-base leading-7 text-[#5C6275]">Procurement, operations, and risk teams can work from the same supplier history and dependency context—then carry a more consistent view into planning, renewal, and committee reviews.</p></div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[{ icon: Waypoints, title: 'Procurement teams', body: 'Compare suppliers with a fuller view of reliability, supplied items, and relevant history.' }, { icon: Layers3, title: 'Operations & sourcing', body: 'Understand which products, materials, or services may be affected when a supplier changes.' }, { icon: FileCheck2, title: 'Risk & leadership', body: 'Review threshold context, documented assessments, and mitigation considerations in a structured way.' }].map(({ icon: Icon, title, body }) => <article key={title} className="rounded-2xl border border-[#E2E5EC] bg-white p-6"><Icon className="h-5 w-5 text-[#F96501]" /><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5C6275]">{body}</p></article>)}
            </div>
          </div>
        </section>

        <section id="roadmap" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#F96501]">A thoughtful roadmap</p><h2 className="display-section mt-3">Grow the intelligence as the operating picture grows.</h2><p className="mt-5 text-base leading-7 text-[#5C6275]">The roadmap builds from useful supplier foundations toward richer forecasting and, over time, high-scale accelerated analytics where the data and use cases justify it.</p></div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {roadmap.map((item, index) => <article key={item.stage} className={`relative rounded-2xl border p-6 sm:p-7 ${index === 0 ? 'border-[#F2B18A] bg-[#FFF8F3]' : 'border-[#E2E5EC] bg-[#F8F9FB]'}`}><div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[.14em] text-[#08165A]">{item.stage}</span><span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-[#747A89]">{item.state}</span></div><h3 className="mt-6 text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#5C6275]">{item.body}</p>{index === 2 && <div className="mt-5 flex flex-wrap gap-2">{['RAPIDS · cuDF · cuGraph · cuML', 'NeMo · NIM', 'Triton serving'].map((label) => <span key={label} className="rounded-full border border-[#E2E5EC] bg-white px-3 py-1.5 text-[10px] font-medium text-[#5C6275]">{label}</span>)}</div>}</article>)}
            </div>
            <div className="mt-5 flex gap-3 rounded-xl border border-[#E2E5EC] bg-[#F8F9FB] p-4 text-xs leading-5 text-[#747A89]"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F96501]" /><p>GPU-accelerated analytics, model training, and NVIDIA inference services are future roadmap directions. Synap Core’s current product direction centers on structured supplier records, reviews, dependency context, and reporting.</p></div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-7 overflow-hidden rounded-[28px] bg-[#08165A] px-6 py-9 text-white sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12">
            <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#FFAE28]">A connected view starts here</p><h2 className="display-section mt-3 text-white">Bring your supplier picture into focus.</h2><p className="mt-4 text-sm leading-6 text-white/70">Explore the live Synap Core workspace and see how supplier intelligence can support clearer day-to-day decisions.</p></div>
            <a href={liveUrl} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F96501] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#e05900]">Open Synap Core <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#E0E2E7] bg-white py-6"><div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 text-xs text-[#747A89] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10"><a href="/" aria-label="Synapitory home"><SynapitoryLogo variant="light" /></a><p>©2026 Synapitory. Supplier Intelligence &amp; Risk Forecasting.</p><a href={liveUrl} className="font-medium text-[#08165A] hover:text-[#F96501]">Open Synap Core <ArrowUpRight className="inline h-3.5 w-3.5" /></a></div></footer>
    </div>
  );
}
