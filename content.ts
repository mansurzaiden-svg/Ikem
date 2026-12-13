export type Lang = "ru" | "en"

export type PhotoId = "mobile" | "skidSite" | "skidTank" | "frame" | "furnace" | "sludge"

export const photos: Record<PhotoId, { src: string; width: number; height: number }> = {
  sludge: { src: "/images/challenge/oil-sludge-dumping.jpg", width: 1170, height: 632 },
  furnace: { src: "/images/work/furnace-unit-workshop.jpg", width: 1154, height: 842 },
  mobile: { src: "/images/work/mobile-unit-workshop.jpg", width: 1267, height: 768 },
  skidSite: { src: "/images/work/skid-module-site.jpg", width: 1270, height: 767 },
  skidTank: { src: "/images/work/skid-module-tank.jpg", width: 1145, height: 692 },
  frame: { src: "/images/work/frame-construction.jpg", width: 1170, height: 2532 },
}

export type StageId =
  | "activation"
  | "catalyst"
  | "reactor"
  | "furnace"
  | "separation"
  | "desulfurization"
  | "oxidation"

export const stageOrder: StageId[] = [
  "activation",
  "catalyst",
  "reactor",
  "furnace",
  "separation",
  "desulfurization",
  "oxidation",
]

type Technology = {
  id: string
  name: string
  tag: string
  photo?: PhotoId
  photoCaption?: string
  simple: string
  technical: string
  problem: string
  feedstock: string[]
  process: string[]
  outputs: string[]
  value: string[]
  confirm?: string
}

type Stage = {
  name: string
  short: string
  what: string
  why: string
  input: string
  output: string
  next: string
  optional?: boolean
  photo?: PhotoId
  photoCaption?: string
}

const en = {
  nav: {
    home: "Home",
    about: "About",
    technologies: "Technologies",
    how: "How It Works",
    work: "Our Work",
    partners: "Partners",
    contacts: "Contacts",
    menu: "Menu",
    close: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Engineering company · Kazakhstan",
    title: "We turn hydrocarbon waste into commercial products",
    lead: "IKEM Technologies develops compact modular units based on thermocatalytic destruction with an oil-soluble catalyst-modifier — for upgrading mini-refineries and for processing oil sludge, used oils and other hydrocarbon waste right where it is generated.",
    ctaPrimary: "Explore technologies",
    ctaSecondary: "About the company",
    photoCaption: "Truck-mounted processing unit in the workshop",
    facts: [
      { value: "up to 90%", label: "yield of light fractions in refinery upgrade mode" },
      { value: "0.1–2 MPa", label: "reaction pressure in flow reactors" },
      { value: "3 sites", label: "industrial-scale trials" },
    ],
  },
  about: {
    eyebrow: "About us",
    title: "A new-generation engineering company",
    paragraphs: [
      "IKEM Technologies is an engineering company that turns low-margin feedstock, hydrocarbon waste and the environmental problems of industrial enterprises into profit.",
      "Together with PSI Kazakhstan LLP, our team developed a technology built on a proprietary catalytic system and specialised equipment. The complex physical-chemical process is packaged into compact modules that are assembled on a “Lego principle”.",
    ],
    areasTitle: "Two areas of work",
    areas: [
      {
        title: "Mini-refinery upgrade",
        text: "Mobile modular units integrated into an existing refinery chain without capital construction or production shutdown, increasing the yield of light fractions (gasoline, diesel).",
      },
      {
        title: "Hydrocarbon waste processing",
        text: "Safe recycling of toxic waste for the oil & gas, energy and mining industries — turning hazardous waste into liquid commercial petroleum products.",
      },
    ],
    proofTitle: "Verified status",
    proof: [
      "Upgrade technologies and the “Waste to commercial product” concept were trialled at industrial scale at three operating sites.",
      "The method is included in the draft BAT (Best Available Techniques) Handbook of the Republic of Kazakhstan, category “Waste Recovery”.",
      "The developments are listed in the Register of Green Technologies (International Green Technologies and Investment Projects Center).",
    ],
  },
  challenge: {
    eyebrow: "Why it matters",
    title: "Kazakhstan’s environmental challenge",
    lead: "Industrial waste is not just a disposal problem. It is also a resource that may be recovered and reused.",
    photoCaption: "A dump truck unloads oil sludge into an open pit in the steppe. Waste like this is often stored in the open instead of being processed.",
    photoAlt: "Orange dump truck pouring black oil sludge into an open earthen pit on flat steppe land",
    photoBadge: "Real photo · Kazakhstan",
    points: [
      { title: "Industry creates waste", text: "Oil production, refining and other industries in Kazakhstan’s industrial regions produce oil sludge, used oils and other hydrocarbon waste." },
      { title: "Open storage is risky", text: "If this waste is stored or handled poorly, it can harm soil, water and the nature around it." },
      { title: "Waste still has value", text: "Much of this waste still contains oil components. They can be recovered instead of being thrown away." },
      { title: "Processing helps", text: "Technologies that process this waste can help reduce how much of it piles up and make better use of resources." },
    ],
    transition: "IKEM Technologies works on solutions that can transform certain hydrocarbon wastes into useful products, helping reduce waste accumulation and recover valuable resources.",
    cta: "See how the technology works",
  },
  team: {
    eyebrow: "Our team",
    title: "The people behind the project",
    photoPending: "Photo will be added",
    members: [
      {
        name: "Mariyam Duysengali",
        role: "Founder & Project Initiator",
        bio: "Mariyam initiated the project concept, identified the problem it addresses, and helped shape the project’s initial vision and direction.",
        initials: "MD",
      },
      {
        name: "Uteshkali Duysengali",
        role: "Technical Partner & Engineering Lead",
        bio: "Uteshkali contributes engineering knowledge and technical expertise, and supports the practical implementation of the project.",
        initials: "UD",
      },
    ],
  },
  tech: {
    eyebrow: "Technologies",
    title: "What we do — and how it works",
    lead: "Every IKEM solution is built around one method: thermocatalytic destruction of hydrocarbon feedstock in the presence of an oil-soluble catalyst-modifier. Below, each technology is explained twice — simply, and in technical terms.",
    simpleLabel: "Simple",
    technicalLabel: "Technical",
    labels: {
      problem: "What problem it solves",
      feedstock: "Feedstock",
      process: "What happens",
      outputs: "Outputs",
      value: "Why it is useful",
      confirm: "Requires technical confirmation",
    },
    photoNote: "Real IKEM photo",
    items: [
      {
        id: "core",
        name: "Thermocatalytic destruction",
        tag: "Core method",
        photo: "frame",
        photoCaption: "Installation with process vessels on a steel platform during assembly",
        simple:
          "Heavy oil and oily waste are made of long, tangled molecules. A special catalyst that dissolves in oil helps break these molecules into shorter ones — the same kind that make up gasoline and diesel — at relatively low pressure and moderate temperature.",
        technical:
          "Thermocatalytic destruction of hydrocarbon feedstock in the presence of an oil-soluble catalyst-modifier. Feedstock undergoes mechanochemical activation, hydrodynamic catalyst injection, and reaction in flow reactors at 0.1–2 MPa with formation of hydrogen and a co-catalyst, followed by heating in a furnace at 350–420 °C and fractionation.",
        problem:
          "Heavy feedstock and hydrocarbon waste are difficult to process with conventional methods and are often stored or disposed of instead of being used.",
        feedstock: [
          "Crude oil, fuel oil and heavy residues",
          "High-sulphur, heavy paraffinic and bitumen oils",
          "Oil sludge and hydrocarbon waste",
        ],
        process: [
          "Mechanochemical activation of the feedstock",
          "Hydrodynamic injection and mixing of the catalyst",
          "Reaction in flow reactors at 0.1–2 MPa",
          "Heating in a furnace at 350–420 °C",
          "Fractionation in a separation column",
        ],
        outputs: ["Gasoline", "Diesel fuel", "Solvents", "Modified road bitumen"],
        value: [
          "Low operating pressure — lower capital cost (CAPEX)",
          "Works for both refinery upgrades and mobile waste processing",
          "Packaged in compact modules",
        ],
        confirm:
          "Catalyst composition, exact reaction mechanism and material balance are not published on the official website.",
      },
      {
        id: "cracking",
        name: "Catalytic cracking for mini-refineries",
        tag: "Mode 1 · Stationary",
        photo: "skidSite",
        photoCaption: "Skid-mounted IKEM module delivered to an industrial site",
        simple:
          "A small refinery gets an extra module that pre-treats its oil. As a result, more of each barrel turns into valuable fuel — gasoline and diesel — instead of heavy leftovers.",
        technical:
          "The catalytic mechanochemical activation block is integrated into the existing refinery chain. It treats hydrocarbons with destruction of long hydrocarbon bonds, enabling efficient rectification and an increased yield of distillate (light) fractions of up to 90%.",
        problem:
          "Mini-refineries with shallow conversion depth get a low share of light products from their feedstock, which limits profitability.",
        feedstock: ["Any crude oil", "Fuel oil (mazut)", "Heavy residues"],
        process: [
          "Feedstock passes through the catalytic mechanochemical activation block",
          "Long hydrocarbon bonds are broken",
          "Activated feedstock goes to the existing rectification",
        ],
        outputs: ["Gasoline", "Diesel fuel", "Commercial petroleum products meeting GOST"],
        value: [
          "Light-fraction yield up to 90%",
          "Modules are installed without capital construction or plant shutdown",
          "Commercial products meet GOST; the company also states Euro-5 quality",
        ],
        confirm:
          "The website uses both “catalytic cracking” and “thermocatalytic cracking” for this application. Whether these names describe distinct process regimes needs technical confirmation.",
      },
      {
        id: "mobile",
        name: "Mobile waste processing — “plant on wheels”",
        tag: "Mode 2 · Mobile",
        photo: "mobile",
        photoCaption: "Truck-mounted processing unit in the workshop",
        simple:
          "Instead of moving dangerous waste across the country, the processing unit travels to the waste. On site, the waste is turned into fuel products that can be sold — it is not burned.",
        technical:
          "A mobile unit with capacity of up to 30 tonnes per day. Smooth rectification is provided by a universal film evaporator (UPRA) capable of fractionating even extra-heavy, high-viscosity oil. Modern automation allows round-the-clock operation; units can operate autonomously on truck platforms.",
        problem:
          "Toxic hydrocarbon waste accumulates at fields, landfills and sludge pits; transporting and storing it is costly and hazardous.",
        feedstock: [
          "Used oils: automotive, aviation, transformer, industrial",
          "Oil sludge, pit oil and mixed oil waste",
          "Oil-containing sludge and coal tar",
        ],
        process: [
          "The unit arrives at the site where the waste is located",
          "Waste is pre-treated in the catalytic activation block",
          "Fractionation in the UPRA film evaporator",
          "Optional desulphurisation and tar oxidation",
        ],
        outputs: ["Synthetic diesel fuel", "Gasoline", "Bitumen from the bottom residue"],
        value: [
          "Up to 90% of waste processed into marketable fuel, bottom residue into bitumen",
          "No direct combustion of waste",
          "Works in remote areas close to the waste source",
        ],
      },
      {
        id: "desulfurization",
        name: "Desulphurisation block",
        tag: "Optional stage",
        simple:
          "Heavy oils usually contain more sulphur, which is toxic in fuel. This optional module filters sulphur out so that the final products are cleaner.",
        technical:
          "Desulphurisation based on filtration through alumina (aluminium-oxide) catalysts, with low operating costs and high product quality. Whether it is needed depends on the physical-chemical properties of the feedstock.",
        problem: "Sulphur content in products obtained from heavy, high-sulphur feedstock.",
        feedstock: ["Fractions obtained from high-sulphur feedstock"],
        process: ["Filtration through alumina catalysts"],
        outputs: ["Products with reduced sulphur content"],
        value: ["Low operating costs", "Higher product quality"],
        confirm: "Target sulphur levels and catalyst lifetime are not published.",
      },
      {
        id: "oxidation",
        name: "Tar oxidation — bitumen production",
        tag: "Final stage",
        simple:
          "The heaviest leftover — tar — is not thrown away. It is processed into bitumen that can be used for roads and construction.",
        technical:
          "An oxidation unit for tar (gudron) producing modified road or construction bitumen, packed into big-bags or metal euro-barrels. The modular oxidation block is presented as a key economic and environmental element for waste-free processing.",
        problem: "Heavy bottom residue that would otherwise remain as waste.",
        feedstock: ["Tar (gudron) / bottom residue"],
        process: ["Oxidation of tar in a modular unit", "Packaging into big-bags or euro-barrels"],
        outputs: ["Modified road bitumen", "Construction bitumen"],
        value: ["Supports waste-free processing", "Adds a commercial product"],
        confirm: "Bitumen grades and oxidation parameters are not published.",
      },
      {
        id: "extensions",
        name: "Additional blocks: rubber and PET",
        tag: "Possible extension",
        simple:
          "The modular system can, according to the company, be extended with blocks that turn rubber products and PET plastic into a liquid that is then processed into fuel.",
        technical:
          "Possible integration of additional blocks for processing rubber goods (RTI) and PET waste to obtain petroleum products from pyrolysis liquid.",
        problem: "Rubber and plastic waste streams.",
        feedstock: ["Rubber goods (RTI)", "PET waste"],
        process: ["Pyrolysis to liquid", "Processing of pyrolysis liquid into petroleum products"],
        outputs: ["Petroleum products from pyrolysis liquid"],
        value: ["Extends the range of processable waste"],
        confirm:
          "Presented on the website as a possibility; implementation status and parameters require confirmation.",
      },
    ] as Technology[],
  },
  how: {
    eyebrow: "How it works",
    title: "How Raw Materials Become Useful Products",
    lead: "Explore how raw materials move through the IKEM system, from preparation and processing to the production of finished products. Select a stage or start the process demonstration.",
    conceptual:
      "Conceptual visualisation. Geometry and layout are illustrative and do not reproduce the exact engineering design of IKEM installations.",
    start: "Start process",
    stop: "Stop",
    reset: "Reset view",
    stagesTitle: "Process stages",
    optional: "Optional",
    labels: {
      what: "What happens",
      why: "Why it is needed",
      input: "Input",
      output: "Output",
      next: "Next",
    },
    hint: "Drag to rotate · pinch or scroll to zoom",
    fallbackTitle: "3D view is unavailable on this device",
    fallbackText: "Your browser does not support WebGL. The process stages are still fully described in the panel.",
    loading: "Loading 3D model…",
    feed: "Feedstock",
    products: "Products",
    stages: {
      activation: {
        name: "Raw Material Preparation",
        short: "Preparation",
        what: "The raw material is first prepared for processing. It is cleaned and treated to prepare it for the later stages of production.",
        why: "This is necessary to prepare the raw material for mixing with the catalyst and further processing.",
        input: "Crude oil, fuel oil, heavy oil residues, or oil waste.",
        output: "Prepared raw material.",
        next: "The prepared raw material moves to the next stage — mixing with the catalyst.",
      },
      catalyst: {
        name: "Catalyst Addition",
        short: "Catalyst",
        what: "A special catalyst is added to the prepared raw material. The mixture is thoroughly stirred so that the catalyst is evenly distributed through the raw material.",
        why: "The catalyst helps speed up the required processing steps.",
        input: "Prepared raw material and catalyst.",
        output: "A mixture of raw material and catalyst.",
        next: "The prepared mixture is sent to the reactors for further processing.",
      },
      reactor: {
        name: "Reactor Processing",
        short: "Reactors",
        what: "The mixture enters special reactors, where it is processed at a pressure of 0.1 to 2 MPa. This stage brings about the changes to the raw material required by the IKEM process.",
        why: "Processing helps prepare the raw material for the next stage — heating.",
        input: "Raw material mixed with the catalyst.",
        output: "Processed mixture.",
        next: "After the reactors, the mixture is sent to the heating furnace.",
      },
      furnace: {
        name: "Heating",
        short: "Heating",
        what: "In the furnace, the raw material is heated to a temperature of 350–420 °C. This is an important part of the processing.",
        why: "The high temperature creates the conditions needed to separate the raw material into individual products.",
        input: "The mixture after processing in the reactors.",
        output: "Heated raw material.",
        next: "After heating, the raw material moves into the separation system.",
        photo: "furnace",
        photoCaption: "Heating furnace and control panel in the IKEM installation",
      },
      separation: {
        name: "Fraction Separation",
        short: "Separation",
        what: "The heated raw material enters a special column, where it is separated into several parts called fractions. Each fraction contains substances with similar properties.",
        why: "This makes it possible to obtain different useful products from one raw material.",
        input: "Heated raw material.",
        output: "Gasoline and diesel fractions, solvents, and the heavy residue — gudron.",
        next: "If necessary, the fuel fractions undergo sulfur removal. The heavy residue is sent for bitumen production.",
      },
      desulfurization: {
        name: "Sulfur Removal",
        short: "Sulfur Removal",
        what: "At this stage, some of the sulfur contained in certain petroleum products is removed using special cleaning materials.",
        why: "Reducing sulfur content helps improve the quality of petroleum products.",
        input: "Petroleum fractions that contain sulfur.",
        output: "Petroleum products with reduced sulfur content.",
        next: "After cleaning, the petroleum products are ready for further use.",
        optional: true,
      },
      oxidation: {
        name: "Bitumen Production",
        short: "Bitumen",
        what: "After separation, a heavy petroleum product remains — gudron. It undergoes special treatment using oxygen to produce bitumen.",
        why: "This makes it possible to use the heavy processing residue to produce a useful material.",
        input: "Gudron — the heavy residue after raw material separation.",
        output: "Road or construction bitumen.",
        next: "The bitumen is ready for further use.",
      },
    } as Record<StageId, Stage>,
  },
  work: {
    eyebrow: "Our work",
    title: "Equipment and installations",
    lead: "Real photographs of IKEM equipment and installation work.",
    filters: { all: "All", equipment: "Equipment", installation: "Installation" },
    open: "Open photo",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    items: [
      { photo: "mobile", category: "equipment", caption: "Truck-mounted processing unit in the workshop" },
      { photo: "frame", category: "installation", caption: "Steel structure and process vessels during installation" },
      { photo: "skidSite", category: "equipment", caption: "Skid-mounted module delivered to site" },
      { photo: "skidTank", category: "installation", caption: "Module placed on a concrete pad next to a storage tank" },
      { photo: "furnace", category: "equipment", caption: "Heating furnace and control panel in the workshop" },
    ] as { photo: PhotoId; category: "equipment" | "installation"; caption: string }[],
  },
  approach: {
    eyebrow: "Our approach",
    title: "Waste becomes a resource",
    lead: "Compact, technological “micro-refineries” aligned with the concepts of carbon neutrality and the circular economy.",
    points: [
      {
        title: "Process, don’t burn",
        text: "Waste is not incinerated — it is processed into commercial petroleum products. There is no direct combustion, evaporation or storage emissions from oil sludge.",
      },
      {
        title: "Go to the source",
        text: "Units can operate autonomously on truck platforms in hard-to-reach areas close to where waste is generated: oil fields, landfills, chemical dumps.",
      },
      {
        title: "Modular by design",
        text: "Modules are assembled on a “Lego principle” and integrated without capital construction or stopping production.",
      },
      {
        title: "Aligned with regulation",
        text: "Included in the draft BAT Handbook of Kazakhstan, supporting compliance with the Environmental Code and potentially lower emission-charge coefficients (kэ = 0.1–0.3 instead of 1.0).",
      },
    ],
    note: "Economic and environmental effects depend on feedstock and site conditions and are stated according to company data.",
  },
  partners: {
    eyebrow: "Partners & recognition",
    title: "Developed together. Recognised officially.",
    partnerLabel: "Technology partner",
    partnerName: "PSI Kazakhstan LLP",
    partnerText: "Co-developed the technology with the IKEM team.",
    recognitionLabel: "Recognition",
    recognition: [
      {
        name: "Register of Green Technologies",
        text: "International Green Technologies and Investment Projects Center",
        href: "https://greenregister.igtipc.org",
      },
      {
        name: "Draft BAT Handbook of the Republic of Kazakhstan",
        text: "Category “Waste Recovery”",
      },
    ],
  },
  contacts: {
    eyebrow: "Contacts",
    title: "Let’s discuss your feedstock",
    lead: "Tell us what you process or what waste you need to handle — we will discuss which configuration fits.",
    phone: "Phone",
    email: "Email",
    website: "Website",
    location: "Location",
    locationValue: "Republic of Kazakhstan",
    write: "Write an email",
    call: "Call",
  },
  footer: {
    rights: "IKEM Technologies. All rights reserved.",
    tagline: "Waste into income.",
  },
}

export type Content = typeof en

const ru: Content = {
  nav: {
    home: "Главная",
    about: "О компании",
    technologies: "Технологии",
    how: "Как это работает",
    work: "Наша работа",
    partners: "Партнёры",
    contacts: "Контакты",
    menu: "Меню",
    close: "Закрыть меню",
    language: "Язык",
  },
  hero: {
    eyebrow: "Инжиниринговая компания · Казахстан",
    title: "Превращаем углеводородные отходы в коммерческий продукт",
    lead: "IKEM Technologies разрабатывает компактные модульные установки на основе термокаталитической деструкции с маслорастворимым катализатором-модификатором — для модернизации мини-НПЗ и переработки нефтешламов, отработанных масел и других углеводородных отходов прямо на месте их образования.",
    ctaPrimary: "Смотреть технологии",
    ctaSecondary: "О компании",
    photoCaption: "Установка на грузовой платформе в цеху",
    facts: [
      { value: "до 90%", label: "выход светлых фракций при модернизации НПЗ" },
      { value: "0,1–2 МПа", label: "давление реакции в проточных реакторах" },
      { value: "3 объекта", label: "апробация в промышленном масштабе" },
    ],
  },
  about: {
    eyebrow: "О компании",
    title: "Инжиниринговая компания нового поколения",
    paragraphs: [
      "IKEM Technologies — инжиниринговая компания, которая превращает низкомаржинальное сырьё, углеводородные отходы и экологические проблемы промышленных предприятий в чистую прибыль.",
      "Совместно с ТОО «PSI Kazakhstan» наша команда разработала технологию, основанную на уникальной каталитической системе и специализированном оборудовании. Сложный физико-химический процесс упакован в компактные модули, которые монтируются по «Lego-принципу».",
    ],
    areasTitle: "Два направления",
    areas: [
      {
        title: "Модернизация мини-НПЗ",
        text: "Мобильные модульные комплексы встраиваются в существующую цепочку завода без капитального строительства и остановки производства и увеличивают выход светлых фракций (бензин, дизель).",
      },
      {
        title: "Переработка углеводородных отходов",
        text: "Безопасная утилизация токсичных отходов для нефтегазовой, энергетической и горнодобывающей промышленности — опасные отходы превращаются в ликвидные коммерческие нефтепродукты.",
      },
    ],
    proofTitle: "Подтверждённый статус",
    proof: [
      "Технологии модернизации и концепция «Отходы в коммерческий продукт» апробированы в промышленном масштабе на трёх действующих объектах.",
      "Метод включён в проект Справочника НДТ (наилучших доступных техник) РК в категории «Восстановление отходов».",
      "Разработки включены в Реестр зелёных технологий (Международный центр зелёных технологий и инвестиционных проектов).",
    ],
  },
  challenge: {
    eyebrow: "Почему это важно",
    title: "Экологический вызов Казахстана",
    lead: "Промышленные отходы — это не только проблема утилизации. Это ещё и ресурс, который можно вернуть и использовать повторно.",
    photoCaption: "Самосвал выгружает нефтешлам в открытый котлован в степи. Такие отходы часто хранят под открытым небом вместо переработки.",
    photoAlt: "Оранжевый самосвал выгружает чёрный нефтешлам в открытый земляной котлован на равнинной степи",
    photoBadge: "Реальное фото · Казахстан",
    points: [
      { title: "Промышленность создаёт отходы", text: "Добыча и переработка нефти и другие производства в промышленных регионах Казахстана образуют нефтешламы, отработанные масла и другие углеводородные отходы." },
      { title: "Открытое хранение опасно", text: "Если такие отходы неправильно хранить или обращаться с ними, они могут навредить почве, воде и окружающей природе." },
      { title: "В отходах есть ценность", text: "Многие такие отходы всё ещё содержат нефтяные компоненты. Их можно вернуть, а не просто выбросить." },
      { title: "Переработка помогает", text: "Технологии переработки таких отходов могут помочь сократить их накопление и бережнее использовать ресурсы." },
    ],
    transition: "IKEM Technologies разрабатывает решения, которые позволяют превращать определённые углеводородные отходы в полезные продукты, помогая сокращать накопление отходов и возвращать ценные ресурсы.",
    cta: "Посмотреть, как работает технология",
  },
  team: {
    eyebrow: "Наша команда",
    title: "Люди, стоящие за проектом",
    photoPending: "Фото будет добавлено",
    members: [
      {
        name: "Марьям Дуйсенгали",
        role: "Основатель и инициатор проекта",
        bio: "Марьям инициировала концепцию проекта, определила проблему, которую он решает, и участвовала в формировании первоначального видения и направления проекта.",
        initials: "МД",
      },
      {
        name: "Утешкали Дуйсенгали",
        role: "Технический партнёр и руководитель инженерного направления",
        bio: "Утешкали вносит инженерные знания и техническую экспертизу, а также поддерживает практическую реализацию проекта.",
        initials: "УД",
      },
    ],
  },
  tech: {
    eyebrow: "Технологии",
    title: "Что мы делаем — и как это работает",
    lead: "В основе всех решений IKEM лежит один метод: термокаталитическая деструкция углеводородного сырья в присутствии маслорастворимого катализатора-модификатора. Каждая технология объяснена дважды — простыми словами и технически.",
    simpleLabel: "Просто",
    technicalLabel: "Технически",
    labels: {
      problem: "Какую проблему решает",
      feedstock: "Сырьё",
      process: "Что происходит",
      outputs: "Продукты",
      value: "Чем полезна",
      confirm: "Требует технического подтверждения",
    },
    photoNote: "Реальное фото IKEM",
    items: [
      {
        id: "core",
        name: "Термокаталитическая деструкция",
        tag: "Базовый метод",
        photo: "frame",
        photoCaption: "Установка с технологическими аппаратами на металлической площадке во время монтажа",
        simple:
          "Тяжёлая нефть и нефтесодержащие отходы состоят из длинных, «спутанных» молекул. Специальный катализатор, растворяющийся в нефти, помогает разбить их на более короткие — такие, из которых состоят бензин и дизель, — при сравнительно низком давлении и умеренной температуре.",
        technical:
          "Термокаталитическая деструкция углеводородного сырья в присутствии маслорастворимого катализатора-модификатора. Сырьё проходит механохимическую активацию, гидродинамический ввод катализатора и реакцию в проточных реакторах при 0,1–2 МПа с образованием водорода и сокатализатора, затем нагревается в печи при 350–420 °C и подаётся в колонну разделения.",
        problem:
          "Тяжёлое сырьё и углеводородные отходы сложно перерабатывать традиционными методами, и их часто хранят или утилизируют вместо полезного использования.",
        feedstock: [
          "Нефть, мазут и тяжёлые остатки",
          "Высокосернистые, тяжёлые парафинистые и битумные нефти",
          "Нефтешламы и углеводородные отходы",
        ],
        process: [
          "Механохимическая активация сырья",
          "Гидродинамический ввод и смешение катализатора",
          "Реакция в проточных реакторах при 0,1–2 МПа",
          "Нагрев в печи при 350–420 °C",
          "Фракционирование в колонне разделения",
        ],
        outputs: ["Бензин", "Дизельное топливо", "Растворители", "Модифицированный дорожный битум"],
        value: [
          "Низкое рабочее давление — меньше капитальные затраты (CAPEX)",
          "Подходит и для модернизации НПЗ, и для мобильной переработки отходов",
          "Упакована в компактные модули",
        ],
        confirm:
          "Состав катализатора, точный механизм реакции и материальный баланс на официальном сайте не опубликованы.",
      },
      {
        id: "cracking",
        name: "Каталитический крекинг для мини-НПЗ",
        tag: "Режим 1 · Стационарно",
        photo: "skidSite",
        photoCaption: "Модуль IKEM на раме, доставленный на промышленную площадку",
        simple:
          "Небольшой НПЗ получает дополнительный модуль, который подготавливает нефть. В результате большая часть сырья превращается в ценное топливо — бензин и дизель, — а не в тяжёлые остатки.",
        technical:
          "Каталитический блок механохимической активации встраивается в существующую цепочку завода. Он обрабатывает углеводороды с разрушением длинных углеводородных связей, что обеспечивает эффективную ректификацию и увеличение выхода дистиллятных (светлых) фракций до 90%.",
        problem:
          "Мини-НПЗ с невысокой глубиной переработки получают малую долю светлых нефтепродуктов из сырья, что ограничивает рентабельность.",
        feedstock: ["Любая нефть", "Мазут", "Тяжёлые остатки"],
        process: [
          "Сырьё проходит через каталитический блок механохимической активации",
          "Разрушаются длинные углеводородные связи",
          "Активированное сырьё поступает на существующую ректификацию",
        ],
        outputs: ["Бензин", "Дизельное топливо", "Товарные нефтепродукты по ГОСТ"],
        value: [
          "Выход светлых фракций до 90%",
          "Монтаж без капитального строительства и остановки производства",
          "Товарные нефтепродукты по ГОСТ; компания также заявляет качество Евро-5",
        ],
        confirm:
          "На сайте для этого применения используются названия «каталитический крекинг» и «термокаталитический крекинг». Описывают ли они разные режимы процесса — требует технического подтверждения.",
      },
      {
        id: "mobile",
        name: "Мобильная переработка отходов — «завод на колёсах»",
        tag: "Режим 2 · Мобильно",
        photo: "mobile",
        photoCaption: "Установка на грузовой платформе в цеху",
        simple:
          "Вместо того чтобы везти опасные отходы через всю страну, установка приезжает к отходам. На месте отходы превращаются в топливо, которое можно продать, — их не сжигают.",
        technical:
          "Мобильная установка производительностью до 30 тонн в сутки. Плавную ректификацию обеспечивает универсальный плёночный испаритель (УПРА), способный фракционировать даже сверхтяжёлую нефть повышенной вязкости. Современная автоматика обеспечивает круглосуточную работу; установки могут работать автономно на грузовых платформах.",
        problem:
          "Токсичные углеводородные отходы накапливаются на месторождениях, полигонах и в шламонакопителях; их перевозка и хранение дороги и опасны.",
        feedstock: [
          "Отработанные масла: автомобильные, авиационные, трансформаторные, индустриальные",
          "Нефтешламы, амбарная нефть и смеси нефтяных отходов",
          "Маслошламы и каменноугольная смола",
        ],
        process: [
          "Установка приезжает на объект, где находится отход",
          "Предварительная обработка в каталитическом блоке активации",
          "Фракционирование в плёночном испарителе УПРА",
          "При необходимости — сероочистка и окисление гудрона",
        ],
        outputs: ["Синтетическое дизельное топливо", "Бензин", "Битум из кубового остатка"],
        value: [
          "До 90% отходов перерабатывается в товарное топливо, кубовый остаток — в битум",
          "Без прямого сжигания отходов",
          "Работа в труднодоступной местности рядом с источником отходов",
        ],
      },
      {
        id: "desulfurization",
        name: "Блок сероочистки",
        tag: "Опциональный этап",
        simple:
          "В тяжёлой нефти обычно больше серы, а сера в топливе токсична. Этот дополнительный модуль отфильтровывает серу, чтобы конечные продукты были чище.",
        technical:
          "Сероочистка на основе фильтрации алюмооксидными катализаторами с низкими операционными затратами и высоким качеством продукции. Необходимость блока зависит от физико-химических свойств сырья.",
        problem: "Содержание серы в продуктах из тяжёлого высокосернистого сырья.",
        feedstock: ["Фракции, полученные из высокосернистого сырья"],
        process: ["Фильтрация через алюмооксидные катализаторы"],
        outputs: ["Продукты с пониженным содержанием серы"],
        value: ["Низкие операционные затраты", "Более высокое качество продукции"],
        confirm: "Целевое содержание серы и срок службы катализатора не опубликованы.",
      },
      {
        id: "oxidation",
        name: "Окисление гудрона — получение битума",
        tag: "Заключительный этап",
        simple:
          "Самый тяжёлый остаток — гудрон — не выбрасывается. Из него получают битум для дорог и строительства.",
        technical:
          "Окислительная установка гудрона с получением модифицированного дорожного или строительного битума, который упаковывается в биг-бэги или металлические евробочки. Окислительный модульный блок — важное экономическое и экологическое решение для безотходной переработки.",
        problem: "Тяжёлый кубовый остаток, который иначе остался бы отходом.",
        feedstock: ["Гудрон / кубовый остаток"],
        process: ["Окисление гудрона в модульной установке", "Упаковка в биг-бэги или евробочки"],
        outputs: ["Модифицированный дорожный битум", "Строительный битум"],
        value: ["Безотходная переработка", "Дополнительный товарный продукт"],
        confirm: "Марки битума и параметры окисления не опубликованы.",
      },
      {
        id: "extensions",
        name: "Дополнительные блоки: РТИ и ПЭТ",
        tag: "Возможное расширение",
        simple:
          "По данным компании, модульную систему можно дополнить блоками, которые превращают резиновые изделия и ПЭТ-пластик в жидкость, перерабатываемую затем в топливо.",
        technical:
          "Возможность интеграции дополнительных блоков переработки отходов РТИ и ПЭТ для получения нефтепродуктов из пиролизной жидкости.",
        problem: "Отходы резинотехнических изделий и пластика.",
        feedstock: ["Резинотехнические изделия (РТИ)", "Отходы ПЭТ"],
        process: ["Пиролиз до жидкости", "Переработка пиролизной жидкости в нефтепродукты"],
        outputs: ["Нефтепродукты из пиролизной жидкости"],
        value: ["Расширяет перечень перерабатываемых отходов"],
        confirm:
          "На сайте представлено как возможность; статус внедрения и параметры требуют подтверждения.",
      },
    ],
  },
  how: {
    eyebrow: "Как это работает",
    title: "Как сырьё превращается в полезные продукты",
    lead: "Посмотрите, как сырьё проходит через установку IKEM: от подготовки и обработки до получения готовых продуктов. Выберите этап или запустите демонстрацию процесса.",
    conceptual:
      "Концептуальная визуализация. Геометрия и компоновка условны и не воспроизводят точную инженерную конструкцию установок IKEM.",
    start: "Запустить процесс",
    stop: "Стоп",
    reset: "Сбросить вид",
    stagesTitle: "Этапы процесса",
    optional: "Опционально",
    labels: {
      what: "Что происходит",
      why: "Зачем это нужно",
      input: "На входе",
      output: "На выходе",
      next: "Далее",
    },
    hint: "Перетаскивайте для вращения · щипок или колесо для масштаба",
    fallbackTitle: "3D-просмотр недоступен на этом устройстве",
    fallbackText: "Ваш браузер не поддерживает WebGL. Все этапы процесса по-прежнему описаны в панели.",
    loading: "Загрузка 3D-модели…",
    feed: "Сырьё",
    products: "Продукты",
    stages: {
      activation: {
        name: "Подготовка сырья",
        short: "Активация",
        what: "Сначала сырьё подготавливают к переработке. Его очищают и обрабатывают, чтобы подготовить к дальнейшим этапам производства.",
        why: "Это необходимо, чтобы сырьё было готово к смешиванию с катализатором и дальнейшей обработке.",
        input: "Нефть, мазут, тяжёлые нефтяные остатки или нефтяные отходы.",
        output: "Подготовленное сырьё.",
        next: "Подготовленное сырьё поступает на следующий этап — смешивание с катализатором.",
      },
      catalyst: {
        name: "Добавление катализатора",
        short: "Катализатор",
        what: "К подготовленному сырью добавляют специальный катализатор. Смесь тщательно перемешивают, чтобы катализатор равномерно распределился в сырье.",
        why: "Катализатор помогает ускорить необходимые процессы переработки.",
        input: "Подготовленное сырьё и катализатор.",
        output: "Смесь сырья с катализатором.",
        next: "Готовая смесь направляется в реакторы для дальнейшей обработки.",
      },
      reactor: {
        name: "Обработка в реакторах",
        short: "Реакторы",
        what: "Смесь поступает в специальные реакторы, где проходит обработку под давлением от 0,1 до 2 МПа. На этом этапе происходят необходимые для технологии IKEM изменения состава сырья.",
        why: "Обработка помогает подготовить сырьё к следующему этапу — нагреванию.",
        input: "Сырьё, смешанное с катализатором.",
        output: "Обработанная смесь.",
        next: "После реакторов смесь направляется в нагревательную печь.",
      },
      furnace: {
        name: "Нагрев сырья",
        short: "Нагрев",
        what: "В печи сырьё нагревается до температуры 350–420 °C. Это важная часть процесса переработки.",
        why: "Высокая температура создаёт условия для дальнейшего разделения сырья на отдельные продукты.",
        input: "Смесь после обработки в реакторах.",
        output: "Нагретое сырьё.",
        next: "После нагревания сырьё поступает в систему разделения.",
        photo: "furnace",
        photoCaption: "Установка в цеху с печью нагрева и щитом управления",
      },
      separation: {
        name: "Разделение на фракции",
        short: "Разделение",
        what: "Нагретое сырьё поступает в специальную колонну. Там его разделяют на несколько частей — фракций. Каждая фракция содержит вещества с похожими свойствами.",
        why: "Это позволяет получить разные полезные продукты из одного исходного сырья.",
        input: "Нагретое сырьё.",
        output: "Бензиновые и дизельные фракции, растворители и тяжёлый остаток — гудрон.",
        next: "Полученные топливные фракции при необходимости проходят очистку от серы. Тяжёлый остаток направляется на производство битума.",
      },
      desulfurization: {
        name: "Сероочистка",
        short: "Сероочистка",
        what: "На этом этапе из некоторых нефтепродуктов удаляют часть содержащейся в них серы. Для этого используются специальные очищающие материалы.",
        why: "Снижение содержания серы помогает улучшить качество нефтепродуктов.",
        input: "Нефтяные фракции, содержащие серу.",
        output: "Нефтепродукты с пониженным содержанием серы.",
        next: "После очистки нефтепродукты готовы к дальнейшему использованию.",
        optional: true,
      },
      oxidation: {
        name: "Производство битума",
        short: "Битум",
        what: "После разделения остаётся тяжёлый нефтяной продукт — гудрон. Его подвергают специальной обработке с использованием кислорода, чтобы получить битум.",
        why: "Это позволяет использовать тяжёлый остаток переработки для производства полезного материала.",
        input: "Гудрон — тяжёлый остаток после разделения сырья.",
        output: "Дорожный или строительный битум.",
        next: "Битум готов к дальнейшему использованию.",
      },
    },
  },
  work: {
    eyebrow: "Наша работа",
    title: "Оборудование и монтаж",
    lead: "Реальные фотографии оборудования и монтажных работ IKEM.",
    filters: { all: "Все", equipment: "Оборудование", installation: "Монтаж" },
    open: "Открыть фото",
    close: "Закрыть",
    prev: "Предыдущее фото",
    next: "Следующее фото",
    items: [
      { photo: "mobile", category: "equipment", caption: "Установка на грузовой платформе в цеху" },
      { photo: "frame", category: "installation", caption: "Металлоконструкция и технологические аппараты во время монтажа" },
      { photo: "skidSite", category: "equipment", caption: "Модуль на раме, доставленный на площадку" },
      { photo: "skidTank", category: "installation", caption: "Модуль на бетонной площадке рядом с резервуаром" },
      { photo: "furnace", category: "equipment", caption: "Печь нагрева и щит управления в цеху" },
    ],
  },
  approach: {
    eyebrow: "Наш подход",
    title: "Отходы становятся ресурсом",
    lead: "Компактные, технологичные «микро-НПЗ», соответствующие концепции углеродной нейтральности и экономике замкнутого цикла.",
    points: [
      {
        title: "Перерабатывать, а не сжигать",
        text: "Отходы не сжигаются — они перерабатываются в коммерческие нефтепродукты. Нет прямого горения, испарений и выбросов при хранении нефтешламов.",
      },
      {
        title: "Работать у источника",
        text: "Установки могут работать автономно на грузовых платформах в труднодоступной местности рядом с источниками отходов: месторождения, полигоны, химотвалы.",
      },
      {
        title: "Модульность",
        text: "Модули монтируются по «Lego-принципу» и встраиваются без капитального строительства и остановки производства.",
      },
      {
        title: "Соответствие требованиям",
        text: "Включение в проект Справочника НДТ РК помогает соответствовать Экологическому кодексу и позволяет рассчитывать на понижающий коэффициент (kэ = 0,1–0,3 вместо 1,0).",
      },
    ],
    note: "Экономические и экологические эффекты зависят от сырья и условий объекта и приведены по данным компании.",
  },
  partners: {
    eyebrow: "Партнёры и признание",
    title: "Разработано вместе. Признано официально.",
    partnerLabel: "Технологический партнёр",
    partnerName: "ТОО «PSI Kazakhstan»",
    partnerText: "Совместно с командой IKEM разработал технологию.",
    recognitionLabel: "Признание",
    recognition: [
      {
        name: "Реестр зелёных технологий",
        text: "Международный центр зелёных технологий и инвестиционных проектов",
        href: "https://greenregister.igtipc.org",
      },
      {
        name: "Проект Справочника НДТ Республики Казахстан",
        text: "Категория «Восстановление отходов»",
      },
    ],
  },
  contacts: {
    eyebrow: "Контакты",
    title: "Обсудим ваше сырьё",
    lead: "Расскажите, что вы перерабатываете или какие отходы нужно утилизировать, — обсудим подходящую конфигурацию.",
    phone: "Телефон",
    email: "Почта",
    website: "Сайт",
    location: "Расположение",
    locationValue: "Республика Казахстан",
    write: "Написать письмо",
    call: "Позвонить",
  },
  footer: {
    rights: "IKEM Technologies. Все права защищены.",
    tagline: "Отходы в доходы.",
  },
}

export const content: Record<Lang, Content> = { en, ru }

export const contact = {
  phone: "+77752680110",
  phoneDisplay: "+7 775 268 01 10",
  email: "uteshkali@gmail.com",
  website: "https://ikem.kz",
  websiteDisplay: "ikem.kz",
}
