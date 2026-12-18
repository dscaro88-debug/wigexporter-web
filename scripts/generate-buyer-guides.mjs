import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, FRESHNESS, AUTHOR, PUBLISHER, BYLINE } from './site-meta.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = 'https://wigexporter.com';
const VERSION = '20260925-1';

// Buyer-guide pages: problem-led SEO pages around procurement questions.
// English only (no es/de/fr variants) on purpose — they carry a self-ref canonical
// and NO hreflang alternates, so they never create the duplicate-hreflang bug.
// New entries here are picked up automatically by generate-sitemap.mjs.
const guides = [
  {
    slug: 'wholesale-hair-extensions-moq',
    title: 'Wholesale Hair Extensions MOQ: What Actually Sets the Minimum',
    description: 'How minimum order quantities work for wholesale hair extensions, and the factors that change your real MOQ per style and market.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Wholesale hair extensions MOQ, explained.',
    intro: 'Minimum order quantity is not one number across a catalogue. It is set per construction, material and whether the item is private-label. Here is what moves it.',
    answer: 'Wholesale hair extension MOQ is set per construction, material and whether the item is private-label, so there is no site-wide number. Piece count per style, colour spread and custom packaging all raise the minimum. New brands can often start with a smaller development run and scale afterwards.',
    sections: [
      ['Why MOQ is not one number', 'Extensions are made in very different ways — clip-in, tape-in, weft, nano-ring — and in human or synthetic fibre. A single site-wide MOQ would misrepresent how the product is actually built. Suppliers that quote one number for everything are usually quoting a stock line, not your specification.'],
      ['What typically moves your MOQ', 'Piece count per style, how many colour codes you spread across the range, custom packaging, and whether the item is made-to-order versus kept in stock. More shades and bespoke packs raise the minimum because each adds setup.'],
      ['How to get a useful MOQ answer', 'Share your target product, construction, colour count and volume. A supplier confirms the exact minimum per reference during the specification review — not before, because the number depends on the brief.'],
      ['MOQ versus a development run', 'New brands can often start with a smaller development run to approve a reference, then scale. Ask specifically about a first-run minimum rather than the full production MOQ.']
    ],
    faqs: [
      ['Is there a single MOQ for all extensions?', 'No. It is set per construction, material and private-label status, and confirmed against your specific brief.'],
      ['Can a new brand order a small first run?', 'Often yes, as a development run. The exact minimum is confirmed per product and brief.'],
      ['Do more colours increase MOQ?', 'Usually, because each shade adds setup. Discuss your colour spread early so the minimum reflects it.']
    ],
    related: ['hair-extensions-lead-time', 'private-label-wig-supplier-uk', 'hair-extensions-quality-checklist']
  },
  {
    slug: 'oem-hair-topper-manufacturer',
    title: 'OEM Hair Topper Manufacturer: How to Brief a Factory',
    description: 'What an OEM hair topper manufacturer needs from you, and how to turn a brief into an approved, repeatable topper reference.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Briefing an OEM hair topper manufacturer.',
    intro: 'With OEM, you supply the specification and the factory builds to it. The brief — not the catalogue photo — defines the product. Here is how to write one that works.',
    answer: 'An OEM hair topper manufacturer builds to your written specification rather than to a catalogue style. The brief must cover base material, construction, size, density, colour reference and the target wearer. A representative sample is then approved and documented as the repeatable reference before bulk.',
    sections: [
      ['What "OEM" means for toppers', 'You own the specification: base material, construction, size, density, colour reference and target wearer. The factory executes it and documents the result as a reference.'],
      ['The brief that actually works', 'Cover base material (human or synthetic), construction (mono, silk or lace base), size, density, colour reference, and the wearer profile. Vague briefs produce vague samples.'],
      ['From brief to approved reference', 'A representative sample is approved, documented and used as the repeatable standard. Changes after approval need a new reference, so approve carefully.'],
      ['What to confirm in writing', 'MOQ, lead time, price, and which facts are confirmed versus open before the order. Keep this in the quotation, not in email threads.']
    ],
    faqs: [
      ['Do I need a full tech pack?', 'A clear brief with material, construction, size, density and colour reference is enough to start.'],
      ['How is a topper reference approved?', 'Via a representative sample documented against your specification.'],
      ['Can the same topper be private-label?', 'Yes, with logo and packaging applied per your brand brief.']
    ],
    related: ['how-to-choose-wig-manufacturer', 'custom-hair-colour-matching', 'hair-topper-vs-wig']
  },
  {
    slug: 'private-label-wig-supplier-uk',
    title: 'Private Label Wig Supplier for the UK: What Salons and Brands Should Check',
    description: 'A practical checklist for UK salons and hair brands evaluating a private-label wig supplier — from specification to packaging and compliance.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Choosing a private-label wig supplier in the UK.',
    intro: 'UK salons and emerging brands can launch a wig range without owning a factory — but the supplier must build to your brief and keep it repeatable. Check these points.',
    answer: 'A UK private-label wig supplier should build to your brief, keep the reference repeatable across batches, and support logo, shade labels, care cards and retail packaging. Check sample approval, MOQ, lead time and packaging cost before ordering. You do not need your own factory to launch a range.',
    sections: [
      ['Start from your market, not a catalogue', 'Define the wearer, price tier and sales channel before comparing suppliers. The right partner fits your segment, not a generic list.'],
      ['Specification control', 'Can the supplier build to your brief — cap construction, fibre, density, colour — and keep it repeatable across batches? If not, your "brand" drifts.'],
      ['Packaging and brand', 'Logo, shade/SKU labels, care cards and retail boxes; confirm MOQ and cost per packaging brief. Packaging is part of the product, not an afterthought.'],
      ['UK/EU practicalities', 'Compliance documents on request, express sample shipping (about 3–5 working days to the UK), and Incoterms for bulk. Confirm these early.']
    ],
    faqs: [
      ['Can a UK salon launch a private-label wig range?', 'Yes, with a right-sized brief and packaging plan — you do not need your own factory.'],
      ['What should I verify before ordering?', 'Sample approval, confirmed MOQ and lead time, and an approved packaging reference.'],
      ['Do you handle UK shipping?', 'Samples ship by DHL/UPS express; bulk by air or sea per Incoterms.']
    ],
    related: ['starting-a-hair-brand-checklist', 'private-label-packaging-requirements', 'hair-extensions-supplier-certifications']
  },
  {
    slug: 'hair-extensions-supplier-certifications',
    title: 'Hair Extensions Supplier Certifications: What UK/EU Buyers Should Ask For',
    description: 'Which compliance and material documents matter when sourcing hair extensions for the UK and EU, and how to request them without delay.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Certifications that matter for UK/EU buyers.',
    intro: 'Certification is market-specific. Ask for documents relevant to your destination, not a generic certificate list, and line them up at the brief stage.',
    answer: 'Certification requirements depend on your product and destination, not on a generic list. For UK and EU sales, ask the supplier which composition statements, REACH-related documents and test reports they hold and can issue. Request them at brief stage, and never treat a certificate as a substitute for a physical sample.',
    sections: [
      ['Certifications are market-specific', 'The documents you need depend on where you sell. A supplier should tell you what it can actually provide for your market, not hand over an unrelated certificate.'],
      ['Material and composition', 'Composition statements, and where relevant fibre identification for synthetic lines, are the baseline. They support, but do not replace, a physical reference.'],
      ['Compliance for the EU/UK', 'REACH-related documentation and any required test reports may apply. Confirm what the supplier holds and can issue for your product and destination.'],
      ['How to request without delay', 'Name your market and product at brief stage so documents are prepared alongside the sample, not chased after.']
    ],
    faqs: [
      ['Which certificates do I need for the UK?', 'It depends on product and claim. Ask the supplier to confirm the documents available for your market.'],
      ['Are test reports always available?', 'They are provided on request where the supplier holds them; confirm availability early.'],
      ['Does certification replace a sample?', 'No. Documents support the file; a physical reference still approves the product.']
    ],
    related: ['wholesale-hair-extensions-moq', 'private-label-wig-supplier-uk', 'hair-extensions-quality-checklist']
  },
  {
    slug: 'how-to-choose-wig-manufacturer',
    title: 'How to Choose a Wig Manufacturer for Your Brand',
    description: 'Selection criteria for a wig manufacturer: specification control, sampling discipline, repeatability and commercial terms.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Choosing a wig manufacturer for your brand.',
    intro: 'Price is the easiest thing to compare and the worst thing to decide on. Compare manufacturers on the same written brief and approved reference instead.',
    answer: 'Choose a wig manufacturer on specification control, sampling discipline, batch-to-batch repeatability and written commercial terms, not on price alone. Compare suppliers against the same written brief and the same approved reference. Ambiguity in MOQ, lead time or open items is where margin leaks after reorder.',
    howTo: {
      name: 'How to choose a wig manufacturer for your brand',
      steps: [
        ['Write one comparable brief', 'Describe construction, material, size, density and colour reference so every supplier answers the same question.'],
        ['Test specification control', 'Ask whether the manufacturer builds to your brief and documents it. A showroom photo is not a contract.'],
        ['Check the sample-approval step', 'Ask how an approved sample is recorded, so reordering cannot drift into looks-like-the-photo ambiguity.'],
        ['Test repeatability', 'Ask how the reference is held stable across batches: material source, construction checks and documented deviations.'],
        ['Confirm commercial terms', 'Get MOQ, lead time, price and open items in writing before production begins.'],
      ]
    },
    sections: [
      ['Specification, not showroom', 'Choose a manufacturer who builds to your brief and documents it. A showroom photo is not a contract.'],
      ['Sampling discipline', 'A clear sample-approval step prevents "looks like the photo" ambiguity at reorder. Ask how approval is recorded.'],
      ['Repeatability', 'Ask how the reference is kept stable across batches — material source, construction checks, documented deviations.'],
      ['Commercial clarity', 'MOQ, lead time, price and open items confirmed in writing before production. Ambiguity here is where margins leak.']
    ],
    faqs: [
      ['What matters more than price?', 'Repeatability and sample-approval discipline. They protect your brand at reorder.'],
      ['Should I visit the factory?', 'If volume justifies it. Otherwise a documented reference system is the working proxy.'],
      ['How do I compare two manufacturers?', 'On the same written brief and approved reference — not catalogue photos.']
    ],
    related: ['oem-hair-topper-manufacturer', 'wig-sampling-process', 'starting-a-hair-brand-checklist']
  },
  {
    slug: 'human-hair-vs-synthetic-extensions',
    title: 'Human Hair vs Synthetic Extensions: A B2B Buying Guide',
    description: 'How to choose between human hair and synthetic extensions for wholesale, by wearer profile, margin and care.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Human hair vs synthetic extensions.',
    intro: 'This is not "one is better". It is two different value propositions. Choose by wearer profile, margin and care, and stock both tiers with clear guidance.',
    answer: 'Human hair and synthetic extensions are different value propositions, not better and worse. Human hair suits clients who heat-style, colour and expect long wear; synthetic suits entry price points, colour consistency and low maintenance. Most wholesale ranges carry both tiers with clear care guidance so buyers self-select correctly.',
    sections: [
      ['The real difference', 'Human hair behaves like natural hair and can be heat-styled within limits. Synthetic holds its style, costs less, but reacts to heat differently.'],
      ['Wearer profile fit', 'Daily wear and styling flexibility favour human hair. Fashion and occasional wear favour synthetic for price and style-hold.'],
      ['Margin and stock', 'Synthetic usually has a lower unit cost and simpler stock. Human hair is higher value with narrower shade batches to manage.'],
      ['What to confirm per line', 'For synthetic: fibre quality and heat tolerance. For human: grade, processing and how cuticle alignment is maintained.']
    ],
    faqs: [
      ['Which sells better for salons?', 'It depends on the client. Offer both tiers with honest care guidance.'],
      ['Is synthetic lower quality?', 'Not necessarily — it is a different value proposition focused on style-hold and price.'],
      ['Can both be private-label?', 'Yes, with appropriate care and label content per line.']
    ],
    related: ['remy-human-hair-supplier', 'hair-extensions-quality-checklist', 'hair-extensions-supplier-certifications']
  },
  {
    slug: 'wig-sampling-process',
    title: 'Wig Sampling Process: How to Approve a Reference Before Bulk',
    description: 'A step-by-step sampling workflow that turns a wig idea into an approved, repeatable production reference.',
    eyebrow: 'BUYER GUIDE',
    h1: 'The wig sampling process, step by step.',
    intro: 'A representative sample converts a visual impression into an approved standard. Run this workflow before any bulk commitment.',
    answer: 'The wig sampling process runs one sequence: share a written brief, receive a representative sample, inspect it against that brief, record corrections, then approve the sample as the reference. Bulk is measured against that approved reference. Expect a few working days to a couple of weeks, depending on construction.',
    howTo: {
      name: 'How to approve a wig or hair sample reference before bulk',
      steps: [
        ['Write the brief', 'Set construction, fibre, density, colour and any packaging direction before sampling starts.'],
        ['Receive a representative sample', 'Samples are supplied at sample price plus shipping at the buyer cost.'],
        ['Review it against the brief', 'Check construction, fibre, density and colour against what you specified, not against a listing photo.'],
        ['Request corrections', 'Document every deviation from the brief and ask for a corrected sample rather than approving and hoping.'],
        ['Approve the reference', 'Record the approved sample in writing. Bulk is then measured against that reference.'],
      ]
    },
    sections: [
      ['Why sample first', 'A sample is the only way to agree on construction, fibre, density and colour before money is tied up in production.'],
      ['The sampling steps', 'Brief, representative sample, documented review, corrections, approved reference. Each step is recorded against the brief.'],
      ['What to document', 'Construction, fibre, density, colour, and any deviation from the brief. The document is the reorder contract.'],
      ['Cost and timing', 'Samples are supplied at sample price plus shipping at the buyer’s cost; timing is confirmed per construction.']
    ],
    faqs: [
      ['Are samples free?', 'No. Human-hair samples are high-value and supplied at sample price plus shipping at the buyer’s cost.'],
      ['How long does sampling take?', 'A few working days to a couple of weeks, depending on construction.'],
      ['What if the sample is wrong?', 'Request corrections and re-approve before bulk — do not approve and hope.']
    ],
    related: ['how-to-choose-wig-manufacturer', 'hair-extensions-quality-checklist', 'custom-hair-colour-matching']
  },
  {
    slug: 'private-label-packaging-requirements',
    title: 'Private Label Hair Packaging Requirements (UK/EU)',
    description: 'The packaging inputs a private-label hair supplier needs, and the market requirements that affect your pack.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Private-label packaging requirements.',
    intro: 'Packaging is approved as its own reference. Give the supplier the right inputs early and the pack matches your brand, not a generic box.',
    answer: 'Private-label packaging is approved as its own reference, separately from the product. Give the supplier your vector logo files, shade or SKU naming, care content, barcode or labelling needs and retail format early. Minimums and cost are confirmed per packaging brief, and changing artwork after approval restarts that approval.',
    howTo: {
      name: 'How to prepare private-label hair packaging requirements',
      steps: [
        ['Define the packaging brief', 'Set product, market, channel, quantity and packaging level, right-sized to launch rather than to a wish list.'],
        ['Send vector artwork', 'Supply AI, EPS, SVG or print-ready PDF logo files with brand colours, language and dimensions.'],
        ['Choose the pack format', 'Decide between labels, backing cards, care cards, pouches and retail boxes, since each adds structure and print decisions.'],
        ['Confirm market requirements', 'Check UK and EU language, barcode and mandatory pack information for each destination.'],
        ['Approve the pack reference', 'Approve packaging as its own reference, alongside the product specification.'],
      ]
    },
    sections: [
      ['Start with the brief', 'Product, market, channel, quantity and packaging level. Right-size the pack to launch, not to a maximalist wish list.'],
      ['Artwork inputs', 'Vector logo, brand colours, language, barcode or QR, legal text and dimensions. Raster logos are checked for quality before artwork begins.'],
      ['Pack format options', 'Labels, backing cards, care cards, pouches, retail boxes. Each adds structure, material and print decisions.'],
      ['Market requirements', 'UK/EU language and any mandatory pack information. Confirm per destination so the pack clears the market.']
    ],
    faqs: [
      ['What file should I send?', 'A vector file (AI, EPS, SVG or print-ready PDF). Raster quality is checked first.'],
      ['Is there a fixed packaging MOQ?', 'No — it depends on structure, material, print and quantity, confirmed after the brief.'],
      ['Can packaging be approved separately?', 'Yes, as its own reference alongside the product specification.']
    ],
    related: ['private-label-wig-supplier-uk', 'starting-a-hair-brand-checklist', 'custom-hair-colour-matching']
  },
  {
    slug: 'hair-extensions-lead-time',
    title: 'Hair Extensions Lead Time: Sampling vs Production',
    description: 'How lead times work for hair extensions, and why sampling and production windows are quoted separately.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Hair extensions lead time, two clocks.',
    intro: 'Sampling and production are different windows. Treat them as two separate clocks and put both in writing.',
    answer: 'Sampling and production are two separate clocks. Sampling typically takes a few working days to a couple of weeks depending on construction, while production lead time is confirmed per order volume and stated in writing. Express sample shipments to the UK and EU usually arrive in three to five working days.',
    sections: [
      ['Two clocks', 'Sampling and production do not run on the same timeline. Assuming they match is how launches slip.'],
      ['Sampling window', 'Driven by construction complexity and colour matching. Simple stock lines are faster than bespoke builds.'],
      ['Production window', 'Driven by order volume, material availability and custom packaging. It is quoted per order, not assumed.'],
      ['Keep it written', 'Both windows appear in your quotation. If a window is only "verbal", treat it as unknown.']
    ],
    faqs: [
      ['How long is sampling?', 'A few working days to a couple of weeks by construction.'],
      ['Why is production longer?', 'Volume, material and custom packaging add time beyond sampling.'],
      ['Can I expedite?', 'Discuss at brief stage. Express sample shipping to the UK/EU is about 3–5 working days.']
    ],
    related: ['wholesale-hair-extensions-moq', 'wig-sampling-process', 'wholesale-wig-shipping-uk-eu']
  },
  {
    slug: 'starting-a-hair-brand-checklist',
    title: 'Starting a Hair Brand: A B2B Checklist',
    description: 'The sourcing and specification steps to launch a hair brand, from first sample to repeatable reference.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Starting a hair brand, checklist.',
    intro: 'You do not need your own factory to launch a hair brand. You need a coherent brief, approved references and written commercial terms.',
    answer: 'To start a hair brand you need a coherent product brief, an approved sample reference, a packaging and shade system, and written commercial terms. You do not need your own factory. Work with a supplier that builds to your brief and keeps it repeatable, then scale volume once the reference holds.',
    howTo: {
      name: 'How to start a hair brand without your own factory',
      steps: [
        ['Define the brand brief', 'Set the wearer, price tier, sales channel and range shape before approaching suppliers.'],
        ['Pick a development pathway', 'Choose private label or bespoke, right-sized to what you can launch.'],
        ['Approve both references', 'Product and packaging each get an approved sample, not one vague approval.'],
        ['Confirm commercial terms', 'MOQ, lead time, price and shipping confirmed in writing before you scale beyond the first run.'],
        ['Scale after the reference holds', 'Move to repeat volume only once the approved reference proves repeatable.'],
      ]
    },
    sections: [
      ['Define the brand before the product', 'Wearer, price tier, channel and range shape. A clear brand brief makes supplier answers useful.'],
      ['Pick a development pathway', 'Private label versus bespoke. Right-size to launch; you can deepen the programme later.'],
      ['Approve references', 'Product and packaging each get an approved sample. Two references, not one vague "ok".'],
      ['Confirm commercial terms', 'MOQ, lead time, price and shipping in writing before you scale beyond the first run.']
    ],
    faqs: [
      ['Do I need my own factory?', 'No — a private-label or OEM supplier coordinates manufacturing for you.'],
      ['What is the first deliverable?', 'An approved sample reference, not a bulk order.'],
      ['How many SKUs to start?', 'Fewer, coherent SKUs beat a wide untested range.']
    ],
    related: ['private-label-wig-supplier-uk', 'private-label-packaging-requirements', 'hair-topper-vs-wig']
  },
  {
    slug: 'remy-human-hair-supplier',
    title: 'What "Remy Human Hair" Means When Sourcing B2B',
    description: 'Cut through the Remy label: what it should mean for wholesale, and what to verify with a supplier.',
    eyebrow: 'BUYER GUIDE',
    h1: 'What "Remy" should mean when you source.',
    intro: 'Remy is one of the most loosely used words in hair. A sample and a reference are the only real check.',
    answer: 'Remy describes hair where the cuticle is kept aligned and running in one direction, which reduces tangling and matting. The term is used loosely at wholesale, so the only reliable check is a physical sample: inspect cuticle alignment, strand direction and behaviour after washing before accepting the claim.',
    sections: [
      ['The claim', 'Remy means cuticle-aligned human hair. Properly done, it tangles less and behaves more like natural hair.'],
      ['Why verification matters', 'The term is used loosely across the trade. A supplier’s label is not proof; a sample is.'],
      ['What to confirm', 'Grade, processing, and how cuticle alignment is maintained per batch. Ask specifically, do not assume.'],
      ['Set the reference', 'Approve a representative Remy sample and keep it as the reorder standard. Re-check bulk against it.']
    ],
    faqs: [
      ['Is all Remy the same?', 'No — grade and processing vary. Verify by sample, not by the word.'],
      ['Does Remy cost more?', 'Typically yes; the value is in behaviour and longevity, not the label.'],
      ['How do I protect quality at reorder?', 'Keep an approved reference and re-check bulk against it.']
    ],
    related: ['human-hair-vs-synthetic-extensions', 'hair-extensions-quality-checklist', 'wig-sampling-process']
  },
  {
    slug: 'hair-topper-vs-wig',
    title: 'Hair Topper vs Wig: Which to Stock for Your Market',
    description: 'A buying-side comparison of hair toppers and wigs to help salons and distributors choose their assortment.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Hair topper vs wig: which to stock.',
    intro: 'Toppers and wigs solve different problems. Stocking both tiers — with a clear reason for each — usually converts better than guessing.',
    answer: 'A hair topper covers thinning at the crown or part line and blends with the wearer’s own hair; a wig covers the whole scalp. Toppers suit early-stage thinning and a lower price point, while wigs suit fuller coverage. Stocking both tiers with clear fitting guidance usually converts better than committing to one.',
    sections: [
      ['Coverage difference', 'Toppers target partial coverage (crown or thinning areas). Wigs cover the full head.'],
      ['Wearer profile', 'Toppers suit thinning or top-of-head concerns. Wigs suit full-coverage needs.'],
      ['Assortment strategy', 'Toppers often convert salon clients first; wigs follow as needs grow. Stock both with intent.'],
      ['Specification overlap', 'The same base decisions — fibre, colour, density — apply to both, so a shared colour system helps.']
    ],
    faqs: [
      ['Which should a new salon stock first?', 'Often toppers, then wigs as clients mature.'],
      ['Are toppers cheaper?', 'Usually lower unit cost than full wigs; margin differs by tier.'],
      ['Can both be private-label?', 'Yes, with shared colour and packaging systems.']
    ],
    related: ['oem-hair-topper-manufacturer', 'hair-extensions-supplier-certifications', 'starting-a-hair-brand-checklist']
  },
  {
    slug: 'wholesale-wig-shipping-uk-eu',
    title: 'Wholesale Wig Shipping to the UK & EU: Timelines and Terms',
    description: 'How wig orders ship to the UK and EU, sample versus bulk routes, and the terms to confirm before ordering.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Wholesale wig shipping to the UK & EU.',
    intro: 'Shipping is two routes — sample and bulk — with different speed and cost. Confirm the terms, not the assumption.',
    answer: 'Wholesale wig shipping runs on two routes: express samples by DHL or UPS, usually three to five working days to the UK and EU, and bulk by air or sea. Terms are set by Incoterms and confirmed per order. Confirm the delivery terms in writing rather than assuming a window.',
    sections: [
      ['Sample shipping', 'DHL/UPS express, China to UK/EU in about 3–5 working days. Fast enough to keep development moving.'],
      ['Bulk shipping', 'Air or sea to optimise cost. Timing and cost are confirmed per order volume.'],
      ['Incoterms', 'Confirm who handles freight and risk at each stage. The term decides where your cost and responsibility start.'],
      ['Plan around both clocks', 'Sample approval precedes bulk, so start the sample clock early — shipping is rarely the bottleneck.']
    ],
    faqs: [
      ['How fast are samples?', 'About 3–5 working days express to the UK and EU.'],
      ['Sea or air for bulk?', 'Depends on urgency versus cost; both are supported.'],
      ['Who arranges customs?', 'Confirmed via Incoterms in your quotation.']
    ],
    related: ['hair-extensions-lead-time', 'wig-sampling-process', 'private-label-wig-supplier-uk']
  },
  {
    slug: 'custom-hair-colour-matching',
    title: 'Custom Hair Colour Matching for Private Label',
    description: 'How custom colour matching works for private-label hair, from shade reference to repeatable colour.',
    eyebrow: 'BUYER GUIDE',
    h1: 'Custom hair colour matching.',
    intro: 'Colour is where private-label ranges win or drift. Start from a physical reference and keep an approved shade as the standard.',
    answer: 'Custom colour matching starts from a physical reference, not from a screen. Submit the target shade or swatch, agree the hair quality and colour standard, and approve a physical sample as the shade reference. Every reorder is then checked against that approved reference, while screen colour is only for shortlisting.',
    sections: [
      ['Start from a reference', 'A physical shade reference beats a screen colour. Screens lie about hair tone and depth.'],
      ['Colour systems', 'Structured charts — for example a 31-shade system — make repeats consistent across batches and seasons.'],
      ['Approval', 'Approve a physical colour reference and document the code. The code, not memory, drives reorder.'],
      ['Repeatability', 'Keep the approved shade as the reorder standard and re-check bulk against it.']
    ],
    faqs: [
      ['Can you match my brand colour?', 'Yes, against a physical reference. Screen colours are indicative only.'],
      ['How many shades to launch?', 'A focused, coherent set beats a sprawling untested one.'],
      ['Is colour stable at reorder?', 'With an approved reference, yes — re-check against it.']
    ],
    related: ['private-label-packaging-requirements', 'remy-human-hair-supplier', 'hair-extensions-quality-checklist']
  },
  {
    slug: 'hair-extensions-quality-checklist',
    title: 'Hair Extensions Quality Checklist Before You Reorder',
    description: 'The checks to run on a hair extensions sample before committing to a repeatable bulk reference.',
    eyebrow: 'BUYER GUIDE',
    h1: 'A pre-reorder quality checklist.',
    intro: 'Before bulk, run these checks on the sample and document the result. That document is what bulk is measured against.',
    answer: 'Before reordering, check construction and how the piece wears, then fibre behaviour — cuticle alignment for human hair, heat tolerance or style hold for synthetic — then colour against your approved physical shade reference. Document the approved sample and judge bulk against that document rather than a listing photo.',
    howTo: {
      name: 'How to check a hair extensions sample before you reorder',
      steps: [
        ['Check construction first', 'Inspect weft or seam quality, clip or tape security, and how the piece lies against the head.'],
        ['Check the fibre', 'For human hair look at cuticle alignment and behaviour; for synthetic look at heat tolerance and style hold.'],
        ['Check the colour', 'Match against your approved physical shade reference, never against a screen.'],
        ['Document the sample', 'Record construction, fibre, density and colour so bulk is judged against the document, not a listing photo.'],
        ['Re-check bulk against the reference', 'Compare production against the approved reference to catch tone or construction drift early.'],
      ]
    },
    sections: [
      ['Construction check', 'Weft or seam quality, clip or tape security, and how the piece lies against the head. Poor construction fails first.'],
      ['Fibre check', 'For human hair, cuticle alignment and behaviour. For synthetic, heat tolerance and style-hold.'],
      ['Colour check', 'Match to your approved shade reference, not a screen. Tone drift is the common reorder complaint.'],
      ['Reference it', 'Document the approved sample so bulk is judged against it, not against a photo from the listing.']
    ],
    faqs: [
      ['What is the first check?', 'Construction and how it wears, before colour.'],
      ['Do I need a lab?', 'Usually a documented sample reference is enough; formal tests are available on request.'],
      ['How do I avoid drift at reorder?', 'Re-check bulk against the approved reference, not against memory.']
    ],
    related: ['wig-sampling-process', 'remy-human-hair-supplier', 'hair-extensions-supplier-certifications']
  },
  {
    slug: "keratin-tip-hair-extensions-wholesale",
    title: "Keratin Tip Hair Extensions Wholesale: K-Tip, I-Tip, U-Tip and V-Tip",
    description: "How keratin tip hair extensions differ by tip format, what to specify at wholesale, and how to sample the bond before a repeat order.",
    eyebrow: "BUYER GUIDE",
    h1: "Keratin tip hair extensions at wholesale.",
    intro: "Keratin tip is a family, not one product. The tip format decides the tool, the wear time and the client it suits, so fixing the format first is what makes a wholesale range coherent.",
    answer: "Keratin tip hair extensions are pre-bonded strands sold by tip format: K-tip and U-tip are heat-fused keratin bonds, round and flat respectively; V-tip is a flat fusion bond for fine hair; I-tip is a cold micro-link applied with a ring. At wholesale, specify tip format, strand weight, length, hair grade, colour and packaging before sampling.",
    sections: [
      ["What keratin tip actually covers", "The trade uses keratin tip loosely. K-tip and U-tip are heat-fused keratin bonds, one round and one flat; V-tip is a flat fusion bond aimed at fine hair; I-tip is a cold micro-link fixed with a ring. Different tools, different wear profiles, different client conversations. A wholesale range should name the format on every line."],
      ["What to specify in the brief", "Tip format and bond size, grams per strand, length, hair grade, colour reference, pack count and packaging. The same hair in two tip formats is two products, so treat each as its own reference rather than one line with an option."],
      ["Sampling the bond, not just the hair", "A keratin tip sample has to show the bond as well as the fibre: how it melts, how flat it sits, whether it leaves residue and how the strand holds after washing. Ask for the same colour and length across the formats you are comparing so the decision is about the tip."],
      ["Repeat orders and bond consistency", "Bonds are sensitive to batch and heat settings. Keep an approved sample as the written reference and re-check each batch against it, rather than assuming the next delivery matches the first."]
    ],
    faqs: [
      ["Which tip format should a salon range start with?", "K-tip or U-tip for heat-fused application and I-tip for a cold ring method. Choose by the stylists tools and client base, then sample that format."],
      ["Can I mix tip formats in one order?", "Yes, but each format is specified and approved separately. Confirm it in the written quotation."],
      ["Does tip format change MOQ?", "MOQ is set per product, construction and colour, so it can differ between formats. Confirm per line."]
    ],
    category: ['k-tip-human-hair-extensions.html', 'Keratin tip (K-tip) human hair extensions'],
    related: ["nano-ring-hair-extensions-wholesale", "hair-extensions-quality-checklist", "wig-sampling-process"]
  },
  {
    slug: "nano-ring-hair-extensions-wholesale",
    title: "Nano Ring Hair Extensions Wholesale: Spec, Supplier and Sampling",
    description: "What to confirm when buying nano ring hair extensions wholesale: ring size, strand weight, hair grade, colour and what a good sample shows.",
    eyebrow: "BUYER GUIDE",
    h1: "Nano ring hair extensions at wholesale.",
    intro: "Nano ring is chosen for discretion and gentle wear. Those two promises live in the ring and the crimp, so the sample has to prove both before a wholesale order.",
    answer: "Nano ring hair extensions use a small metal ring, typically 0.9 mm, or 0.7 mm for fine hair, crimped with pliers and no glue or heat, so the strand can be reused. At wholesale, confirm ring size, strand weight, length, hair grade, colour reference and pack format, then approve a sample that shows ring colour, hold and reuse after removal.",
    sections: [
      ["Why nano ring suits fine hair", "The smaller ring sits flatter and is less visible than a micro ring, and no heat or glue means a lower damage profile for fragile natural hair. That is the sales argument to the salon, and the sample has to support it."],
      ["What to confirm in the specification", "Ring size, material and colour, strand weight, length, hair grade, colour reference and pack count. Ask how the ring is matched to the hair colour, because a pale ring on dark hair is visible immediately."],
      ["What a nano ring sample should show", "Crimp hold on a test strand, ring colour against the hair, how the ring sits when the hair moves, and whether the strand releases cleanly for reuse. Check the tip and the bond, not only the texture."],
      ["Reorder risk", "Ring supply and crimp settings vary between batches. Approve the sample reference in writing and re-check ring colour and hold on each delivery."]
    ],
    faqs: [
      ["Can nano ring be used on fine or thin hair?", "Yes. A 0.7 mm ring is aimed at very fragile strands, while 0.9 mm is the standard size. Confirm on a sample."],
      ["Is nano ring reusable?", "The ring is crimped and can be opened again, so the strand can be reused. Confirm the process with the supplied care guidance."],
      ["What is the difference between nano ring and micro ring?", "Nano ring is smaller, sits flatter and is chosen for discretion and fine hair. Micro ring is the larger standard ring."]
    ],
    category: ['nano-ring-human-hair-extensions.html', 'Nano ring human hair extensions'],
    related: ["keratin-tip-hair-extensions-wholesale", "hair-extensions-quality-checklist", "hair-extensions-lead-time"]
  },
  {
    slug: "tape-in-hair-extensions-wholesale",
    title: "Tape-In Hair Extensions Wholesale: Spec, MOQ and Reorder Guide",
    description: "A practical guide to buying tape-in hair extensions wholesale: panel formats, tape types, weights and the details to lock before reordering.",
    eyebrow: "BUYER GUIDE",
    h1: "Tape-in hair extensions at wholesale.",
    intro: "With tape-in, the tape is half the product. Hair quality, panel weight and tape type together decide wear time and client comfort, so specify all three.",
    answer: "Tape-in extensions are pre-taped panels sold in packs. At wholesale, confirm tape type, whether classic, invisible or re-tapeable, panel width, grams per panel, length, hair grade, colour reference and packaging before approving a sample, because tape and weight affect wear time and client comfort.",
    sections: [
      ["The tape is the product", "Classic, invisible and re-tapeable tape behave differently in wear and removal. A buyer comparing two quotes may be comparing two tape types without knowing it, so make the tape explicit in the brief."],
      ["What to specify", "Tape type and face width, grams per panel, length, hair grade, colour reference, strands per pack and packaging. Confirm whether replacement tape tabs are supplied, because that changes the salon experience."],
      ["Sampling tape-in", "Look at the tape edge, how flat the panel sits, whether the adhesive releases cleanly and whether residue stays on the client or on the tab. Wash and dry one panel before approving."],
      ["Reorder and re-tape", "Tape stock and adhesive batches can change slightly. Keep the approved sample and confirm that the same tape is quoted on every reorder."]
    ],
    faqs: [
      ["Which tape type should I launch with?", "Classic tape is the common starting point; invisible and re-tapeable suit premium ranges. Decide by price tier and sample both."],
      ["Can tape-ins be re-taped?", "Yes, where the panel construction allows it. Confirm the tape type and replacement tabs in the quotation."],
      ["How many panels are in a pack?", "It varies by product. Confirm the pack format per item in the written specification."]
    ],
    category: ['tape-in-human-hair-extensions.html', 'Tape-in human hair extensions'],
    related: ["clip-in-hair-extensions-wholesale", "hair-extensions-quality-checklist", "custom-hair-colour-matching"]
  },
  {
    slug: "clip-in-hair-extensions-wholesale",
    title: "Clip-In Hair Extensions Wholesale: Sets, Weights and MOQ",
    description: "How clip-in hair extension sets are specified at wholesale: piece count, grams per set, lengths, colours and what makes a repeatable range.",
    eyebrow: "BUYER GUIDE",
    h1: "Clip-in hair extensions at wholesale.",
    intro: "Clip-ins are sold as sets, and the set map, not the hair alone, is what a buyer is quoting. Get the pieces and weights right and the range repeats cleanly.",
    answer: "Clip-in hair extensions are sold as sets, commonly seven or eight pieces, or as single pieces and ponytails. At wholesale, specify set map, grams per set, clip count and layout, length, hair grade, colour reference and packaging, then approve a sample against that written brief.",
    sections: [
      ["Sets, maps and weights", "A set is a layout: how many pieces, what width each piece is and how the total grams are spread. Two sets with the same total weight can behave differently if one puts more hair in the crown piece. Write the map down."],
      ["What to specify", "Set map, grams per set, clip count and clip layout, length, hair grade, colour reference and packaging. Confirm whether the clips are individually sewn and how they are matched to the hair colour."],
      ["Sampling clip-ins", "Check the seam or weft quality, how the pieces lie on the head, clip security and how the set compares with the stated weight. Wash one piece and re-check the ends."],
      ["Repeat orders", "Weights and blends drift easily. Approve a sample reference, keep the written specification, and compare the next batch against it."]
    ],
    faqs: [
      ["Should I start with 7-piece or 8-piece sets?", "It depends on your clients density. Request one sample set of each and judge the layout on a head, not on a table."],
      ["Can I order single clip-in pieces?", "Yes, where the construction allows it. Confirm feasibility and minimums with the brief."],
      ["Do clip-in colours match the colour chart?", "Human hair shades follow the colour chart; confirm a physical reference before production."]
    ],
    category: ['clip-in-human-hair-extensions.html', 'Clip-in human hair extensions'],
    related: ["hair-extensions-quality-checklist", "human-hair-vs-synthetic-extensions", "wig-sampling-process"]
  },
  {
    slug: "weft-hair-extensions-wholesale",
    title: "Weft Hair Extensions Wholesale: Machine, Hand-Tied and Genius Weft",
    description: "A buyer comparison of machine weft, double weft, hand-tied weft and genius weft for wholesale hair extension ranges.",
    eyebrow: "BUYER GUIDE",
    h1: "Weft hair extensions at wholesale.",
    intro: "Wefts are sold by track construction. The track decides how thin it sits, whether it can be cut and how it is fitted, so pick the construction before the colour range.",
    answer: "Weft hair extensions are sold by track construction. Machine weft, including standard and double weft, is durable and cuttable; hand-tied weft is an ultra-thin hand-sewn row that should not be cut; genius weft is a single-line machine weft that is thin like hand-tied yet cuttable. Confirm track type, width, grams per pack, length, grade and colour.",
    sections: [
      ["Three weft families", "Machine weft is the workhorse: reinforced, durable, cuttable. Hand-tied weft is the premium option: ultra-thin and flush, but it must not be cut. Genius weft sits between them: one thin line, cuttable."],
      ["Double weft and density", "Double weft doubles the track for clients who want more volume per row. It adds thickness as well as hair, so specify it only where the wearer and the fitting method support it."],
      ["What to specify", "Track type, width, grams per pack, length, hair grade, colour reference and packaging. Confirm whether the track is sealed and whether it can be cut and resealed."],
      ["Sampling and reorder", "Feel the track thickness with eyes closed, check the stitching, wash a section and check shedding at the cut edge. Approve the sample and hold it for reorders."]
    ],
    faqs: [
      ["What is the difference between machine, hand-tied and genius weft?", "Machine weft is durable and cuttable; hand-tied is ultra-thin but not cuttable; genius weft is a thin single-line machine weft that can be cut."],
      ["Can double weft be used for fine hair?", "It is thicker than a single track, so use it where the client wants volume and the fitting method can carry it."],
      ["Should I stock more than one weft type?", "Most ranges carry a workhorse machine weft and one premium option. Sample both on the same colour."]
    ],
    category: ['machine-weft-human-hair-extensions.html', 'Machine weft human hair extensions'],
    related: ["keratin-tip-hair-extensions-wholesale", "hair-extensions-quality-checklist", "remy-human-hair-supplier"]
  },
  {
    slug: "613-blonde-hair-extensions-wholesale",
    title: "613 Blonde Hair Extensions Wholesale: Colour, Care and Reorder",
    description: "What to confirm when sourcing 613 blonde hair extensions wholesale, from shade reference to processing and tone at reorder.",
    eyebrow: "BUYER GUIDE",
    h1: "613 blonde hair extensions at wholesale.",
    intro: "613 is the lightest platinum reference in the trade. It is also where colour drift and fibre stress show first, so the brief has to pin down shade and processing together.",
    answer: "613 is a lightest platinum blonde shade reference. At wholesale, confirm whether the shade is achieved on natural light hair or by lightening, agree a physical shade reference, and check tone, elasticity and shedding on the sample. Blonde processing is where reorder drift most often appears.",
    sections: [
      ["What 613 means", "It is a colour code for the lightest platinum level, not a quality grade. Two suppliers quoting 613 can be quoting two different tones and two different processing routes."],
      ["Natural donor or lightened", "Light hair can come from a natural donor or from a lightening process. Ask which, because it changes cost, care and the shade range that can be achieved."],
      ["Colour reference and approval", "Approve a physical swatch under more than one light. Screens and photos both shift blonde, and the difference between two platinum tones is obvious in person."],
      ["Sampling and reorder checks", "Check tone, dryness at the ends, elasticity and shedding after washing. Hold the approved swatch and compare each batch against it."]
    ],
    faqs: [
      ["Is 613 the same as platinum blonde?", "It is the lightest common shade code in the trade, close to platinum. Confirm the exact tone on a physical reference."],
      ["Can 613 be toned to a warmer blonde?", "Yes, with care. Confirm whether toning is on the hair or left to the salon, and what the care guide says."],
      ["Does 613 cost more?", "Light shades usually carry a different cost from darkness. Ask for the quotation on the exact length and weight."]
    ],
    category: ['human-hair-extensions.html', 'Human hair extensions range'],
    related: ["custom-hair-colour-matching", "hair-extensions-quality-checklist", "remy-human-hair-supplier"]
  },
  {
    slug: "hair-extensions-manufacturer-china",
    title: "Hair Extensions Manufacturer in China: How to Vet a Factory",
    description: "How to assess a hair extensions manufacturer in China: specification control, sampling discipline, documents and factory-direct terms.",
    eyebrow: "BUYER GUIDE",
    h1: "Vetting a hair extensions manufacturer in China.",
    intro: "Any supplier can send a good photo. The question is whether they can repeat it. Vet the system, not the sample alone.",
    answer: "To vet a hair extensions manufacturer in China, send every candidate the same written brief, compare samples against that brief, and confirm how the approved reference is documented and held for repeat orders. Check whether you are dealing with a factory or an agent, what documents come with a raw-material batch, and what the quotation includes.",
    sections: [
      ["Factory, trader or agent", "Ask who makes the product and whether they own the production line. A trading company can still be a good partner, but you need to know which one you are buying from before you rely on lead times."],
      ["Send the same brief to every candidate", "Construction, fibre, length, weight, colour reference and packaging. Candidates who cannot answer in those terms are selling stock, not building your product."],
      ["Documents and traceability", "Ask which documents are supplied with a raw-material batch and which are separate tests. Get the answer in writing before you order."],
      ["Terms and next steps", "MOQ, lead time, price, freight terms and what is still open. If a term is not in the quotation, treat it as unknown."]
    ],
    faqs: [
      ["How do I know it is a real factory?", "Ask who makes the product, request factory-direct documents and judge the answer by whether they can build to your written brief."],
      ["Should I visit the factory?", "If volume justifies it. Otherwise a documented sample reference and written terms are the working check."],
      ["Do I need an inspection agent?", "For larger orders, a third-party inspection can help. For a first run, the sample approval and a written spec do more."]
    ],
    category: ['trade-account.html', 'Apply for a trade account'],
    related: ["hair-extensions-wholesale-suppliers", "how-to-choose-wig-manufacturer", "hair-extensions-supplier-certifications"]
  },
  {
    slug: "hair-extensions-wholesale-suppliers",
    title: "Hair Extensions Wholesale Suppliers: Factory vs Distributor vs Stockist",
    description: "The difference between buying hair extensions from a factory, a distributor or a local stockist, and how to choose by your market.",
    eyebrow: "BUYER GUIDE",
    h1: "Hair extensions wholesale suppliers compared.",
    intro: "Suppliers look alike on a price list but behave differently. Knowing which kind you are talking to tells you what it can actually do for your brand.",
    answer: "Hair extensions wholesale suppliers fall into three groups: factories that make to a brief, distributors that hold another brand, and local stockists who ship fast in small quantities. Factories suit private label and specification control; stockists suit speed and low minimums. Confirm which one you are speaking to before comparing price.",
    sections: [
      ["Three supplier types", "Factories make to a brief and hold the specification. Distributors carry another brand and supply from stock. Local stockists hold small quantities close to your market and ship fast. Each is a valid model, but only one gives you private-label control."],
      ["What each is good at", "Factories suit specification control, private label and repeatable batches. Distributors suit quick access to an established brand. Stockists suit speed, low minimums and samples for a new salon."],
      ["Questions that reveal the type", "Ask who makes the product, whether the colour can be matched to your reference and what happens when you reorder. A stockist will answer with availability; a factory will answer with a specification."],
      ["Mixing them is fine", "Many brands start with a stockist to test demand and move to a factory for their own line. Just be clear which supplier is doing which job."]
    ],
    faqs: [
      ["Is buying direct from a factory always cheaper?", "Not always. Factor in sampling, MOQ and freight. Compare on landed cost for the same specification."],
      ["Can a stockist do private label?", "Usually only labels on stock. True private label with your construction and packaging is a factory conversation."],
      ["How do I compare quotes from different supplier types?", "On the same written brief: construction, fibre, length, weight and colour reference."]
    ],
    category: ['human-hair-extensions.html', 'Human hair extensions wholesale range'],
    related: ["hair-extensions-manufacturer-china", "wholesale-hair-extensions-moq", "private-label-wig-supplier-uk"]
  },
  {
    slug: "private-label-hair-extensions-manufacturer",
    title: "Private Label Hair Extensions Manufacturer: From Brief to Launch",
    description: "What a private-label hair extensions manufacturer needs from you, and how to go from brief to approved product and packaging.",
    eyebrow: "BUYER GUIDE",
    h1: "Private label hair extensions manufacturing.",
    intro: "Private label is a specification relationship, not a sticker. The factory builds to your brief, so the brief is what you are really buying.",
    answer: "A private-label hair extensions manufacturer builds the product and packaging to your brief. Prepare the product specification, an approved sample reference, shade and SKU naming, logo artwork and packaging format; then confirm MOQ, lead time and cost in writing before production.",
    sections: [
      ["What private label changes", "You choose the construction, fibre, length, weight, colour reference and packaging. The factory documents and repeats it. That control is the product."],
      ["The five inputs", "A written product brief, a physical colour and construction reference, approved logo artwork in vector format, packaging format and quantity plan, and the market you are selling into."],
      ["Approve product and packaging separately", "Product and pack are two references. Approve the product first, then the packaging artwork, so a change to one does not reopen the other."],
      ["Scaling the range", "Launch with a focused shade and length set, prove sell-through, then add shades and lengths. Wider ranges multiply minimums and stock risk."]
    ],
    faqs: [
      ["Do I need my own factory to launch a brand?", "No. A private-label manufacturer produces to your brief and keeps the reference repeatable."],
      ["What is the minimum order for private label?", "It depends on construction, packaging and colour count. Confirm per item after the brief."],
      ["Who owns the packaging design?", "You do. The factory applies your artwork once approved."]
    ],
    category: ['customization.html', 'Private label and customisation'],
    related: ["private-label-packaging-requirements", "starting-a-hair-brand-checklist", "oem-hair-topper-manufacturer"]
  },
  {
    slug: "hair-extensions-sample-order",
    title: "Wholesale Hair Extension Samples: What to Request and How to Judge Them",
    description: "How to order hair extension samples at wholesale, what to ask for and the checks that show whether a supplier can repeat the quality.",
    eyebrow: "BUYER GUIDE",
    h1: "Ordering wholesale hair extension samples.",
    intro: "A sample is the only evidence that survives contact with a client. Treat it as a test of the supplier’s system, not a free preview.",
    answer: "Wholesale hair extension samples are paid at sample price plus shipping and are the practical way to judge a supplier. Request a sample in the construction, length, weight and colour you intend to sell, check the construction, fibre and colour, then keep the approved piece as the reference for bulk production.",
    sections: [
      ["Samples are paid, and why", "Human hair samples carry real value, so they are supplied at sample price plus shipping. That cost is not a problem; it keeps the sample serious for both sides and can be set against the first order."],
      ["What to request", "The exact construction, length, weight and colour you plan to sell, plus one comparison piece if you are deciding between two fibres. Ask for the sample to come with the relevant spec details."],
      ["How to judge a sample", "Check construction first, then fibre behaviour after washing, then colour against a physical reference. Write down what passed and what did not, so the bulk order has something to be measured against."],
      ["From sample to approved reference", "The approved sample becomes the written reference. Record construction, length, grams and colour, and use it at reorder."]
    ],
    faqs: [
      ["Are samples free?", "No. Samples are supplied at sample price plus shipping, which the buyer covers."],
      ["How many pieces should I order?", "Enough to judge construction, fibre and colour, usually one or two pieces in the construction you intend to sell."],
      ["Can sample cost be credited to my first order?", "Ask at the quotation stage; terms vary by supplier."]
    ],
    category: ['sample.html', 'Sample order information'],
    related: ["wig-sampling-process", "hair-extensions-quality-checklist", "wholesale-hair-extensions-moq"]
  }
];

const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function faqSchema(g) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }))
  };
}

// Answer engines need a dated, attributed document — not just a Q&A list.
// Every guide is therefore declared as an Article with a named author and a real
// review date, so an engine can tell how current and how sourced the page is.
function articleSchema(g) {
  const url = `${base}/${g.slug}.html`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: g.title,
    description: g.description,
    url,
    mainEntityOfPage: url,
    articleSection: 'Buyer guides',
    ...FRESHNESS,
    author: AUTHOR,
    publisher: PUBLISHER,
    inLanguage: 'en-GB',
    isAccessibleForFree: true,
    about: { '@type': 'Thing', name: g.h1 }
  };
}

// Only the guides that document a real sequence get HowTo markup. Steps are
// taken from the page's own section content so the markup cannot drift from the text.
function howToSchema(g) {
  if (!g.howTo) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${base}/${g.slug}.html#howto`,
    name: g.howTo.name,
    description: g.description,
    ...FRESHNESS,
    author: AUTHOR,
    publisher: PUBLISHER,
    inLanguage: 'en-GB',
    step: g.howTo.steps.map(([name, text], index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name,
      text
    }))
  };
}

function buildGuide(g) {
  const url = `${base}/${g.slug}.html`;
  const relatedLinks = g.related.map((slug) => {
    const target = guides.find((x) => x.slug === slug);
    const label = target ? target.title : slug;
    return `<li><a href="${slug}.html">${esc(label)}</a></li>`;
  }).join('');
  const sections = g.sections.map(([h2, body]) => `<section class="content-section"><div class="section-heading"><div><h2>${esc(h2)}</h2></div><p>${esc(body)}</p></div></section>`).join('');
  const faqs = g.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(g.title)}</title>
  <meta name="description" content="${esc(g.description)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index,follow">
  <meta property="og:title" content="${esc(g.title)}">
  <meta property="og:description" content="${esc(g.description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="DS HAIR | WigExporter">
  <meta property="og:locale" content="en_GB">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(g.title)}">
  <meta name="twitter:description" content="${esc(g.description)}">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="site.css?v=${VERSION}">
</head>
<body>
  <div class="notice">Buyer guide · Wholesale · OEM · Private label</div>
  <header class="site-header"><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button><nav id="primary-nav" class="primary-nav" aria-label="Primary navigation"></nav><a class="wordmark" href="index.html" aria-label="DS HAIR home"><strong>DS HAIR</strong><span>WIGEXPORTER · GLOBAL B2B</span></a><div class="header-tools"><a class="trade-link" href="trade-account.html">TRADE ACCOUNT</a><a class="quote-link" href="contact.html">REQUEST QUOTE</a></div></header>
  <main>
    <section class="page-hero"><div><p class="eyebrow">${esc(g.eyebrow)}</p><h1>${esc(g.h1)}</h1></div><p>${esc(g.intro)}</p></section>
    <section class="answer-block"><p class="eyebrow">SHORT ANSWER</p><h2>The short answer.</h2><p>${esc(g.answer)}</p></section>
    <p class="form-note full">Reviewed by ${esc(BYLINE)} &middot; Last reviewed ${esc(SITE.reviewedLabel)}</p>
${sections}
    <section class="content-section"><div class="section-heading"><div><p class="eyebrow">QUESTIONS BUYERS ASK</p><h2>Before you shortlist a supplier.</h2></div></div><div class="faq-list">${faqs}</div></section>
    <section class="content-section"><div class="section-heading"><div><p class="eyebrow">RELATED BUYER GUIDES</p><h2>Keep reading.</h2></div></div><ul class="tick-list">${relatedLinks}</ul>${g.category ? `<p class="form-note full">See the range: <a href="${g.category[0]}">${esc(g.category[1])}</a>.</p>` : ''}<p class="form-note full">Ready to discuss a specification? <a href="trade-account.html">Apply for a trade account</a> or <a href="contact.html">contact the sourcing team</a>. See our <a href="trade-account.html#faq">Trade Account FAQ</a> for MOQ, lead time, certification and shipping.</p></section>
  </main>
  <footer class="site-footer"></footer>
  <script type="application/ld+json">${JSON.stringify(articleSchema(g))}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema(g))}</script>${g.howTo ? `\n  <script type="application/ld+json">${JSON.stringify(howToSchema(g))}</script>` : ''}
  <script src="script.js?v=${VERSION}"></script>
</body>
</html>`;
}

for (const g of guides) {
  fs.writeFileSync(path.join(root, `${g.slug}.html`), buildGuide(g));
}
console.log(`Generated ${guides.length} buyer-guide pages.`);
