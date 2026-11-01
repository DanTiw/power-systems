const PUBLIC_ORIGIN = (process.env.PUBLIC_ORIGIN || "").replace(/\/$/, "");

const productData = [
  {
    path: "/products/mcc-panels-manufacturer/", title: "Motor control centre panels", shortTitle: "MCC panels", family: "Low-voltage power", mark: "MCC",
    summary: "Centralized control and protection for motor-driven systems across industrial applications.",
    overview: "Vanguard Power Systems's motor control centre panels control and protect motor-driven systems. Feeder arrangements, Form 4B segregation, and busbar configurations match CPRI and ERDA type-tested standards.",
    features: ["Centralized motor control and telemetry", "Fixed and draw-out feeder options", "Integrated protection with MCCB, MCB, and thermal overload relays", "Designed for operational safety, Form 4B segregation, and service access"],
    specs: [["Voltage", "415 V AC · 50 Hz"], ["Current rating", "Up to 3200 A"], ["Breaking capacity", "50 kA / 1s"], ["Protection", "IP42 / IP54 (Form 4B)"]],
    applications: ["Manufacturing plants", "Process industries", "Water treatment facilities"]
  },
  {
    path: "/products/power-control-centre/", title: "Power control centre panels", shortTitle: "PCC panels", family: "Low-voltage power", mark: "PCC",
    summary: "High-capacity power distribution with control and protection for industrial and infrastructure environments.",
    overview: "Power control centre panels manage heavy-duty main low-tension distribution. Vanguard Power Systems's panels incorporate air circuit breakers (ACBs) with fault tolerance up to 65 kA for substations.",
    features: ["Capacity up to 6300 A with electrolytic copper busbars", "ACB and MCCB protection with microprocessor trip units", "High fault tolerance tested up to 65 kA / 1s", "Fixed and draw-out configurations with Form 4B compartmentalization"],
    specs: [["Voltage", "415 V AC · 50 Hz"], ["Current rating", "100 A to 6300 A"], ["Breaking capacity", "65 kA / 1s"], ["Protection", "IP54 / IP55 (Form 4B)"]],
    applications: ["Heavy industrial facilities", "Infrastructure projects", "Commercial complexes"]
  },
  {
    path: "/products/automatic-mains-failure-panel/", title: "Automatic mains failure panel", shortTitle: "AMF panel", family: "Low-voltage power", mark: "AMF",
    summary: "Automatic changeover between mains supply and DG backup with intelligent system monitoring.",
    overview: "Automatic mains failure panels monitor the three-phase grid supply and switch to backup diesel generators during power outages. This changeover maintains continuous operation for critical process loads.",
    features: ["Microprocessor AMF controller with auto-start sequence", "Mechanically and electrically interlocked 4-pole contactors / ACBs", "Overload, under/over voltage, and reverse power protection", "RS485 / Modbus telemetry for remote SCADA integration"],
    specs: [["Voltage", "415 V AC · 50 Hz"], ["Current rating", "63 A to 2000 A"], ["Breaking capacity", "Up to 50 kA"], ["Protection", "IP54 / IP65"]],
    applications: ["Commercial facilities", "Continuous process plants", "Solar and DG hybrid microgrids"]
  },
  {
    path: "/products/automatic-power-factor-correction/", title: "Automatic power factor correction panels", shortTitle: "APFC panels", family: "Low-voltage power", mark: "APFC",
    summary: "Intelligent reactive power management maintains system power factor close to unity.",
    overview: "APFC panels continuously monitor lagging power factor and switch MPP/APP capacitor banks through detuned harmonic reactors. This automatic staging prevents DISCOM low power factor penalties and cuts line losses.",
    features: ["Intelligent microprocessor APFC relay (8 to 16 stages)", "Heavy-duty capacitor duty contactors or thyristor rapid switching", "Detuned copper-wound harmonic filtering reactors (7% / 14%)", "Internal thermal management with forced exhaust ventilation"],
    specs: [["Voltage", "415 V AC · 3-Phase"], ["Current rating", "50 kVAr to 1000 kVAr"], ["Breaking capacity", "Up to 50 kA"], ["Protection", "IP42 / IP54"]],
    applications: ["Industrial manufacturing plants", "DISCOM HT/LT bulk consumers", "Commercial complexes"]
  },
  {
    path: "/products/variable-frequency-drive-panels/", title: "Variable frequency drive panels", shortTitle: "VFD panels", family: "Low-voltage power", mark: "VFD",
    summary: "Precision motor speed control and soft ramp-up for dynamic process loads.",
    overview: "VFD panels provide controlled acceleration, harmonic mitigation, and precise speed regulation for pumps, fans, and compressors. Controlled ramp-up reduces starting surges and operational energy consumption.",
    features: ["Variable frequency drive with line/load choke integration", "Bypass DOL/Star-Delta starter provision for critical redundancy", "Integrated control, thermal protection, and harmonic mitigation", "Thermostatically controlled forced-air enclosure cooling"],
    specs: [["Voltage", "415 V / 690 V AC"], ["Current rating", "0.75 kW to 500 kW"], ["Breaking capacity", "Up to 50 kA"], ["Protection", "IP42 / IP54 / IP55"]],
    applications: ["Centrifugal pumps", "Industrial chillers and compressors", "Conveyor and material handling systems"]
  },
  {
    path: "/products/string-combiner-box/", title: "String combiner box", shortTitle: "String combiner box", family: "Solar electrical", mark: "SCB",
    summary: "Aggregates PV array strings with DC surge protection and gPV fuse isolation up to 1500 V DC.",
    overview: "String combiner boxes bundle multiple DC photovoltaic strings into centralized inputs for inverters. IP65 and IP66 UV-resistant enclosures protect internal switchgear in outdoor solar installations.",
    features: ["1000 V / 1500 V DC gPV fuse protection per string (positive and negative)", "Type II / Type I+II DC surge protection devices (SPDs)", "Integrated DC disconnect switch for safe field maintenance", "FRP / Polycarbonate weatherproof UV-resistant enclosures"],
    specs: [["Voltage", "Up to 1500 V DC"], ["Current rating", "15 A to 32 A / string"], ["Breaking capacity", "15 kA DC Withstand"], ["Protection", "IP65 / IP66 Outdoor"]],
    applications: ["Utility-scale solar power plants", "Ground-mounted PV projects", "C&I solar rooftop arrays"]
  },
  {
    path: "/products/string-monitoring-box-manufacturer-in-india/", title: "String monitoring box", shortTitle: "String monitoring box", family: "Solar electrical", mark: "SMB",
    summary: "Smart PV string telemetry box with Hall-effect current sensors and RS485 Modbus telemetry.",
    overview: "String monitoring boxes measure DC current across individual photovoltaic strings. SCADA systems use this real-time telemetry to identify underperforming modules, array soiling, and cable faults.",
    features: ["High-accuracy shunt / Hall-effect sensor string measurement", "Integrated bus voltage, internal temperature, and SPD status telemetry", "RS485 Modbus RTU interface with galvanic isolation", "Ruggedized outdoor IP65/IP66 enclosure for varied operating conditions"],
    specs: [["Voltage", "Up to 1500 V DC"], ["Current rating", "Up to 30 A / channel"], ["Breaking capacity", "15 kA DC Withstand"], ["Protection", "IP65 / IP66 (UV Protected)"]],
    applications: ["Utility-scale solar PV farms", "Solar performance monitoring", "Large C&I solar plants"]
  },
  {
    path: "/products/disconnect-box/", title: "Disconnect box", shortTitle: "Disconnect box", family: "Distribution and protection", mark: "ISO",
    summary: "Heavy-duty rotary isolation switchgear provides safe, visible circuit disconnection.",
    overview: "Disconnect boxes provide a lockable isolation point for equipment during maintenance or emergency shutdowns. Switch architecture complies with applicable safety requirements and IEC isolation standards.",
    features: ["Padlockable rotary operating handle in OFF position", "High-endurance load break switch mechanism (AC-23A / DC-21B)", "Compact powder-coated CRCA or polycarbonate enclosures", "Interlocked door prevents opening under energized load"],
    specs: [["Voltage", "Up to 1500 V DC / 1000 V AC"], ["Current rating", "100 A to 800 A"], ["Breaking capacity", "25 kA / 1s Withstand"], ["Protection", "IP65 Lockable"]],
    applications: ["Solar PV inverter isolation", "Industrial machinery feeder points", "Hazardous maintenance zones"]
  },
  {
    path: "/products/dc-distribution-board/", title: "DC distribution board", shortTitle: "DC distribution board", family: "Distribution and protection", mark: "DC",
    summary: "Centralized DC power collection, string protection, and isolation for utility solar farms.",
    overview: "DC distribution boards collect power from multiple SCBs or battery storage banks. Integrated MCCBs and tested surge protection devices route bulk DC power safely to central inverters.",
    features: ["Configurable input/output busbar architecture with tin-plated copper", "High breaking capacity DC MCCBs or switch disconnectors", "Type II / Type I+II DC surge protection with remote status contacts", "Weatherproof outdoor canopy enclosure with IP65 protection"],
    specs: [["Voltage", "Up to 1500 V DC"], ["Current rating", "100 A to 1600 A DC"], ["Breaking capacity", "25 kA DC Withstand"], ["Protection", "IP65 Outdoor Enclosure"]],
    applications: ["Utility-scale solar power plants", "Battery Energy Storage Systems (BESS)", "Industrial DC distribution"]
  },
  {
    path: "/products/ac-distribution-board/", title: "AC distribution board", shortTitle: "AC distribution board", family: "Distribution and protection", mark: "AC",
    summary: "Collects multi-inverter AC power for step-up transformers or local HT/LT load centers.",
    overview: "AC distribution boards consolidate low-voltage feeds from distributed string inverters. Assemblies incorporate circuit breaker protection, multifunction energy metering, and dispatch feeds for transformer yards.",
    features: ["Multi-inverter input grouping with individual MCCB isolation", "Class 0.2S / 0.5S digital energy metering for DISCOM audit", "High-capacity copper busbars with heat-shrinkable insulation sleeves", "Robust IP65 powder-coated enclosure suitable for outdoor yard mounting"],
    specs: [["Voltage", "Up to 1000 V AC · 50 Hz"], ["Current rating", "100 A to 2500 A"], ["Breaking capacity", "Up to 50 kA / 1s"], ["Protection", "IP65 Weatherproof"]],
    applications: ["Solar rooftop and ground-mount systems", "Commercial and industrial generation", "BOP distribution yards"]
  },
  {
    path: "/products/low-voltage-panel/", title: "Low-voltage power panels", shortTitle: "Low voltage panels", family: "Low-voltage power", mark: "LV",
    summary: "Custom engineered, CPRI-tested switchgear assemblies configured to project single-line diagrams.",
    overview: "Vanguard Power Systems's custom low-voltage assemblies combine PCC, MCC, APFC, and AMF sections in unified switchgear suites. Fabrication at the Sample Warehouse aligns every panel with project tender and utility specifications.",
    features: ["Complete single-line diagram (SLD) custom fabrication and layout", "Form 3b / Form 4b internal compartmental separation", "CPRI / ERDA type-tested design compliance with IEC 61439-1/2", "99.9% IACS conductivity electrolytic grade copper busbars"],
    specs: [["Voltage", "415 V / 690 V AC · 50 Hz"], ["Current rating", "100 A to 6300 A"], ["Breaking capacity", "Up to 65 kA / 1s"], ["Protection", "IP42 / IP54 / IP55"]],
    applications: ["Industrial process plants", "Infrastructure and commercial complexes", "Renewable energy substations"]
  }
];

const articles = [
  {
    path: "/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/",
    title: "Understanding MCC panels, types, functions, applications, and benefits",
    description: "A practical introduction to motor control centre panels, their functions, feeder arrangements, protection, and industrial applications.",
    category: "Electrical panels", read: "MCC panels",
    excerpt: "Motors drive pumps, compressors, fans, conveyors, and other plant equipment. An MCC brings motor control and protection together in a coordinated panel system.",
    sections: [
      ["What an MCC panel does", "A Motor Control Centre groups motor feeders in one assembly. Each feeder can combine switching, control, and protection selected for the motor and the driven equipment."],
      ["Choosing a feeder arrangement", "Fixed and withdrawable arrangements suit different maintenance and operating needs. The right choice depends on the plant layout, continuity requirements, service access, and project specification."],
      ["Protection and applications", "Motor overload and short-circuit protection should be coordinated with the motor and upstream system. MCCs are used across manufacturing, process facilities, utilities, and other sites with multiple motor loads."]
    ]
  },
  {
    path: "/electrical-panel/how-to-choose-the-right-lt-panels-for-your-industrial-facility/",
    title: "How to choose the right LT panels for your industrial facility",
    description: "A selection guide for low-tension panels that covers electrical load, system requirements, operating conditions, safety, and long-term service.",
    category: "Electrical panels", read: "LT panels",
    excerpt: "Low-tension panels sit at the centre of a facility's power distribution. Selection begins with the installation's load, operating environment, protection needs, and future plans.",
    sections: [
      ["Start with the electrical load", "Document connected loads, demand, source arrangement, fault level, and expected growth. These inputs shape busbar ratings, feeder count, and the overall panel arrangement."],
      ["Match the panel to the site", "Temperature, dust, moisture, access, cable entry, and available electrical-room space affect enclosure and layout choices. Share site conditions early in the engineering process."],
      ["Review safety and service", "Specify protection, isolation, interlocks, labelling, and access for inspection. Confirm applicable standards and test requirements for the project before procurement."],
      ["Plan for the full lifecycle", "Consider maintenance access, spare capacity, documentation, and the availability of replacement components. A project-specific review helps align the panel with the facility's operating needs."]
    ]
  },
  {
    path: "/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/",
    title: "Choosing the right electrical panels for solar projects",
    description: "Engineering considerations for specifying electrical panels in solar projects, with details on protection coordination, fault levels, and site conditions.",
    category: "Solar projects", read: "Solar panel selection",
    excerpt: "Solar panels connect generation equipment to collection, protection, monitoring, and distribution systems. Their design needs to follow the project's electrical architecture.",
    sections: [
      ["Engineer before procurement", "Start with the project single-line diagram, inverter data, string plan, cable schedule, and operating environment. Panel configurations should match those project inputs."],
      ["Coordinate faults and protection", "Review fault levels and protection coordination across the DC and AC systems. Fuse, breaker, and surge protection selections should be checked against the installation design."],
      ["Consider the site environment", "Ambient conditions, installation location, enclosure exposure, cable routing, and service access all influence panel specification. Clarify these conditions with the project team."],
      ["Confirm monitoring and handover", "Define monitoring interfaces, communication requirements, labelling, test documents, and commissioning responsibilities so the equipment fits the plant's operating plan."]
    ]
  },
  {
    path: "/electrical-panel/7-common-mistakes-epcs-make-while-specifying-electrical-panels-for-solar-projects/",
    title: "7 common mistakes EPCs make while specifying electrical panels for solar projects",
    description: "Seven solar panel specification gaps to review early, with details on lifecycle cost, fault levels, site conditions, maintenance, and project coordination.",
    category: "Solar projects", read: "EPC checklist",
    excerpt: "A panel specification affects protection, installation, service, and project coordination. Reviewing the design assumptions early can help teams avoid avoidable gaps.",
    sections: [
      ["1. Treating panels as a commodity", "A panel is part of the electrical system. Review how it connects to the inverter, cables, protection scheme, monitoring, and site layout."],
      ["2. Looking only at purchase price", "Compare the specified configuration, protection, enclosure, testing, documentation, and service requirements over the equipment lifecycle."],
      ["3. Underestimating fault levels", "Confirm prospective fault current and check that selected equipment and protection arrangements suit the project design."],
      ["4. Ignoring site conditions", "Account for temperature, dust, moisture, sunlight, mounting, and cable entry when selecting the enclosure and installation details."],
      ["5. Overlooking maintenance access", "Allow room for safe inspection, operation, and replacement of serviceable components."],
      ["6. Leaving monitoring interfaces unclear", "Specify communication protocol, signal list, alarms, and handoff to the plant monitoring system."],
      ["7. Coordinating too late", "Share drawings, inverter data, and protection requirements with the panel engineering team before procurement deadlines."]
    ]
  },
  {
    path: "/electrical-panel/electrical-panel-manufacturer-in-india/",
    title: "How to select the right electrical panel manufacturer for industrial applications",
    description: "A buyer's guide to reviewing a panel manufacturer's engineering experience, product range, quality process, testing, and project support.",
    category: "Manufacturer selection", read: "Buyer's guide",
    excerpt: "Choosing a panel manufacturer affects engineering, safety, delivery coordination, and support. Compare the supplier's capabilities with the needs of your project.",
    sections: [
      ["Review relevant experience", "Look for experience with the voltage levels, loads, operating environment, and industries relevant to the project. Ask how the engineering team handles project-specific requirements."],
      ["Compare product and engineering range", "A suitable manufacturer should be able to discuss the required panel types, drawings, protection approach, and interfaces with the wider electrical system."],
      ["Check quality and testing", "Ask about quality processes, inspection points, routine tests, documentation, and how compliance is demonstrated for the project."],
      ["Discuss delivery and support", "Confirm responsibilities for approvals, manufacturing milestones, installation coordination, handover documents, and after-sales support before placing an order."]
    ]
  }
];

const staticPages = {
  "/": { kind: "home", title: "Industrial electrical panel manufacturer", metaTitle: "Industrial electrical panel manufacturer | Vanguard Power Systems", description: "Vanguard Power Systems designs and manufactures low-voltage panels, solar electrical panels, and distribution and protection systems at the Sample Warehouse.", kicker: "Switchgear manufacturing", summary: "Electrical systems designed around the work they need to do.", source: "Captured public company material" },
  "/products/": { kind: "products", title: "Electrical panels and power distribution solutions", metaTitle: "Electrical panels and power distribution solutions | Vanguard Power Systems", description: "Explore Vanguard Power Systems's low-voltage power, solar electrical, and distribution and protection panels.", kicker: "Product portfolio", summary: "Panel families for industrial, infrastructure, commercial, and renewable energy applications.", source: "Captured public product catalog" },
  "/about-vanguard-power-systems/": { kind: "about", title: "Engineering reliable power solutions", metaTitle: "About Vanguard Power Systems | Industrial electrical panel manufacturer", description: "Learn about Vanguard Power Systems, its electrical panel engineering and manufacturing work, and its Sample Warehouse.", kicker: "About Vanguard Power Systems", summary: "An engineering and manufacturing company focused on power distribution and control panels.", source: "Captured public company material" },
  "/electrical-panels-blog/": { kind: "articles", title: "Ideas for better electrical systems", metaTitle: "Electrical panels and industrial automation insights | Vanguard Power Systems", description: "Read Vanguard Power Systems articles on electrical panels, industrial power systems, solar projects, and product selection.", kicker: "Insights", summary: "Practical notes for engineers, EPC teams, and specialists who specify electrical systems.", source: "Captured public article archive" },
  "/contact-us-electrical-panel-manufacturer-in-india/": { kind: "contact", title: "Talk through your project", metaTitle: "Contact Vanguard Power Systems | Electrical panel manufacturer", description: "Learn what information helps start an electrical panel project conversation with Vanguard Power Systems.", kicker: "Contact", summary: "Prepare the application, site conditions, electrical drawings, and project timeline for your enquiry.", source: "Captured public contact page; direct contact details omitted from this redesign" },
  "/manufacturing-and-capabilities/": { kind: "manufacturing", title: "Manufacturing, testing, and engineering", metaTitle: "Manufacturing and capabilities | Vanguard Power Systems", description: "Explore Vanguard Power Systems's published fabrication, manufacturing, electrical testing, and design capabilities at its Sample Warehouse.", kicker: "Capabilities", summary: "Engineering, fabrication, and testing connected across the panel lifecycle.", source: "Captured public manufacturing page" },
  "/careers/": { kind: "careers", title: "Careers in electrical panel manufacturing", metaTitle: "Careers at Vanguard Power Systems", description: "Explore the values and work described on Vanguard Power Systems' public careers page.", kicker: "Careers", summary: "Learn about work across electrical engineering, manufacturing, and renewable energy systems.", source: "Captured public careers page; direct contact details omitted from this redesign" },
  "/faqs/": { kind: "faqs", title: "Frequently asked questions", metaTitle: "Electrical panel FAQs | Vanguard Power Systems", description: "Answers to common questions about low-voltage panels, MCC and PCC panels, solar panels, APFC panels, and project enquiries.", kicker: "Help centre", summary: "Start with common panel and project questions, then contact the team with your application details.", source: "Captured public FAQ page" },
  "/category/electrical-panel/": { kind: "category", title: "Electrical panel guides", metaTitle: "Electrical panel guides | Vanguard Power Systems", description: "Guides to MCC panels, low-tension panels, solar project specifications, and electrical panel selection.", kicker: "Article collection", summary: "Electrical panel articles from the Vanguard Power Systems insights archive.", category: "Electrical panels", source: "Captured WordPress category archive" },
  "/category/manufacturer/": { kind: "category", title: "Choosing a panel manufacturer", metaTitle: "Manufacturer selection articles | Vanguard Power Systems", description: "Guidance on reviewing electrical panel manufacturers, engineering, quality, testing, and support.", kicker: "Article collection", summary: "Questions to ask when comparing an electrical panel manufacturer.", category: "Manufacturer", source: "Captured WordPress category archive" },
  "/category/tips/": { kind: "category", title: "Electrical panel selection tips", metaTitle: "Electrical panel tips | Vanguard Power Systems", description: "Practical tips for selecting electrical panels and planning industrial and solar electrical systems.", kicker: "Article collection", summary: "A focused collection of electrical panel selection guidance.", category: "Tips", source: "Captured WordPress category archive" }
};

const aliases = new Map([
  ["/low-voltage-panel", "/products/low-voltage-panel/"],
  ["/low-voltage-panel/", "/products/low-voltage-panel/"],
  ["/products/motor-control-centre/", "/products/mcc-panels-manufacturer/"],
  ["/products/string-combiner-box", "/products/string-combiner-box/"],
  ["/products/string-monitoring-box/", "/products/string-monitoring-box-manufacturer-in-india/"]
]);

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const publicUrl = (path) => (PUBLIC_ORIGIN ? `${PUBLIC_ORIGIN}${path}` : path);
const productByPath = new Map(productData.map((product) => [product.path, product]));
const articleByPath = new Map(articles.map((article) => [article.path, article]));
const allPublicPaths = [...Object.keys(staticPages), ...productData.map((product) => product.path), ...articles.map((article) => article.path)];

export function getPublicPaths() {
  return [...allPublicPaths];
}

export function getPublicAliases() {
  return [...aliases.entries()].map(([source, destination]) => ({ source, destination }));
}

export function resolvePublicPath(pathname) {
  if (aliases.has(pathname)) return { type: "redirect", location: aliases.get(pathname), status: 301 };
  if (pathname === "/author/admin" || pathname === "/author/admin/") return { type: "retired" };
  if (staticPages[pathname] || productByPath.has(pathname) || articleByPath.has(pathname)) return { type: "page", path: pathname };
  const slashPath = pathname.endsWith("/") ? pathname : pathname + "/";
  if (allPublicPaths.includes(slashPath) && pathname !== "/") return { type: "redirect", location: slashPath, status: 301 };
  return { type: "not-found" };
}

function header(activePath) {
  const navItems = [
    ["/products/", "Products"],
    ["/about-vanguard-power-systems/", "Company"],
    ["/manufacturing-and-capabilities/", "Capabilities"],
    ["/electrical-panels-blog/", "Insights"],
    ["/contact-us-electrical-panel-manufacturer-in-india/", "Contact"]
  ];
  const links = navItems.map(([href, label]) => {
    const isCurrent = activePath === href || (activePath.startsWith("/products/") && href === "/products/") || (activePath.startsWith("/electrical-panel/") && href === "/electrical-panels-blog/");
    return "<a href=\"" + href + "\"" + (isCurrent ? " aria-current=\"page\"" : "") + ">" + label + "</a>";
  }).join("");
  return "<a class=\"skip-link\" href=\"#main\">Skip to main content</a><div class=\"site-shell\"><div class=\"utility-bar\"><div class=\"container utility-inner\"><span class=\"utility-branding\"><span class=\"status-beacon\" aria-hidden=\"true\"><i class=\"beacon-core\"></i><i class=\"beacon-ring\"></i><i class=\"beacon-ring-2\"></i></span><span class=\"utility-pride-badge\"><span class=\"pride-dot\"></span>INDUSTRIAL SYSTEMS</span><strong>Vanguard Power Systems</strong><span class=\"utility-separator\">/</span><span>Sample Warehouse / IS / IEC / CPRI Standards</span></span><a class=\"utility-workspace-link\" href=\"/workspace/\">Warehouse demo <span aria-hidden=\"true\">↗</span></a></div></div><header class=\"site-header\"><div class=\"container header-inner\"><a class=\"wordmark\" href=\"/\" aria-label=\"Vanguard Power Systems home\"><span class=\"brand-symbol\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span><span>Vanguard Power Systems<span class=\"wordmark-dot\">.</span><small>POWER SYSTEMS</small></span></a><button class=\"menu-toggle\" type=\"button\" aria-label=\"Open navigation\" aria-expanded=\"false\" aria-controls=\"site-nav\"><span class=\"menu-bar\"></span><span class=\"menu-bar\"></span></button><nav class=\"site-nav\" id=\"site-nav\" aria-label=\"Main navigation\">" + links + "<a class=\"nav-cta\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Start a conversation <span aria-hidden=\"true\">↗</span></a></nav></div></header>";
}

function footer() {
  return "<footer class=\"site-footer\"><div class=\"container footer-main\"><div class=\"footer-brand\"><a class=\"wordmark wordmark-light\" href=\"/\" aria-label=\"Vanguard Power Systems home\"><span class=\"brand-symbol\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span><span>Vanguard Power Systems<span class=\"wordmark-dot\">.</span><small>POWER SYSTEMS</small></span></a><p>Engineering reliable power systems for industrial, solar, DISCOM, and infrastructure projects across industrial markets. Part of the Industrial Systems Division.</p><div class=\"footer-badges\" aria-hidden=\"true\"><span>ISO 9001:2015</span><span>IEC 61439 COMPLIANT</span><span>CPRI / ERDA TESTED</span><span>FORM 4B SEGREGATION</span><span>Sample Warehouse</span></div></div><div class=\"footer-links\"><strong>Explore</strong><a href=\"/products/\">Products</a><a href=\"/manufacturing-and-capabilities/\">Capabilities</a><a href=\"/about-vanguard-power-systems/\">About Vanguard Power Systems</a><a href=\"/electrical-panels-blog/\">Insights</a><a href=\"/faqs/\">FAQs</a><a href=\"/careers/\">Careers</a></div><div class=\"footer-contact\"><strong>Project Enquiries</strong><p>Direct contact details and street addresses are omitted from this redesign preview.</p><a class=\"footer-cta-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Project enquiry guidance <span aria-hidden=\"true\">↗</span></a></div></div><div class=\"container footer-bottom\"><span>&copy; Vanguard Power Systems / The Industrial Systems Division / Sample Warehouse</span><span>Public company information / <a href=\"/workspace/\">Demo workspace</a></span></div></footer></div>";
}

function cardLink(path, title, description, eyebrow, mark, specs = []) {
  const imageMap = {
    AMF: "AMF_PANEL.jpg",
    APFC: "APFC_PANEL.jpg",
    LV: "LOW VOLTAGE PANEL.webp",
    MCC: "MCC_PANEL.webp",
    PCC: "PCC_PANEL.jpg",
    VFD: "Variable-Frequency-Drive-Panel_VDF.jpg"
  };
  const imgSrc = imageMap[mark] ? "/" + imageMap[mark] : "";
  const tenderSpecs = (specs || []).slice(0, 4).map(([lbl, val]) => "<div class=\"tender-spec-item\"><span class=\"tender-spec-lbl\">" + escapeHtml(lbl) + "</span><span class=\"tender-spec-val\">" + escapeHtml(val) + "</span></div>").join("");
  return "<article class=\"catalog-card\">"
    + "<div class=\"catalog-card-top\"><span class=\"product-mark\" aria-hidden=\"true\">" + escapeHtml(mark || "TR") + "</span><span class=\"card-tender-badge\">CPRI TESTED</span><span class=\"card-arrow\" aria-hidden=\"true\">↗</span></div>"
    + (imgSrc ? "<div class=\"card-image\"><img src=\"" + imgSrc + "\" alt=\"" + escapeHtml(title) + "\" loading=\"lazy\" style=\"width:100%;height:auto;object-fit:cover;\"/></div>" : "")
    + "<div class=\"card-copy\"><span class=\"card-eyebrow\">" + escapeHtml(eyebrow || "Product") + "</span><h3><a href=\"" + path + "\">" + escapeHtml(title) + "</a></h3><p>" + escapeHtml(description) + "</p></div>"
    + (tenderSpecs ? "<div class=\"card-tender-matrix\" aria-label=\"Tender specifications\">" + tenderSpecs + "</div>" : "")
    + "<a class=\"card-link\" href=\"" + path + "\">Explore technical datasheet <span aria-hidden=\"true\">→</span></a></article>";
}

function articleCard(article) {
  return "<article class=\"article-card\"><div class=\"article-card-meta\"><span>" + escapeHtml(article.category) + "</span><span aria-hidden=\"true\">/</span><span>" + escapeHtml(article.read) + "</span></div><h2><a href=\"" + article.path + "\">" + escapeHtml(article.title) + "</a></h2><p>" + escapeHtml(article.excerpt) + "</p><a class=\"text-link\" href=\"" + article.path + "\">Read article <span aria-hidden=\"true\">→</span></a></article>";
}

function pageIntro(page, extraClass) {
  return "<section class=\"page-intro " + (extraClass || "") + "\"><div class=\"container intro-inner\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>" + escapeHtml(page.kicker || "Vanguard Power Systems") + "</p><h1>" + escapeHtml(page.title) + "</h1><p class=\"intro-summary\">" + escapeHtml(page.summary) + "</p></div><div class=\"intro-index\" aria-hidden=\"true\"><span>TRS</span><small>ENG-2026</small></div></div></section>";
}

function renderHome() {
  const featureProducts = [productData[10], productData[0], productData[5], productData[9], productData[6], productData[1]];
  return "<main id=\"main\"><section class=\"home-hero\"><div class=\"container hero-grid\"><div class=\"hero-copy\"><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>Engineered for Power Infrastructure // Sample Warehouse</p><h1>Low-voltage switchgear<br><em>and power control panels.</em></h1><p class=\"hero-lead\">CPRI-tested low-voltage switchgear, solar balance-of-plant distribution, and motor control centres engineered for EPC contractors, solar developers, and DISCOM consultants.</p><div class=\"hero-actions\"><a class=\"button button-accent\" href=\"/products/\">Explore solutions <span aria-hidden=\"true\">↗</span></a><a class=\"button button-outline\" href=\"/about-vanguard-power-systems/\">Meet Vanguard Power Systems</a></div><p class=\"hero-location\"><span class=\"location-line\"></span>Sample Warehouse / ISO 9001:2015</p></div><div class=\"hero-art\"><div class=\"sld-console\" role=\"region\" aria-label=\"Vanguard Power Systems 415V LT Switchgear SCADA Telemetry Console\"><div class=\"sld-header\"><div class=\"sld-header-brand\"><span class=\"sld-brand-tag\">Vanguard Power Systems</span><span class=\"sld-title\">415V LT SWITCHGEAR // SCADA</span></div><div class=\"sld-status-pill\"><span class=\"status-beacon\" aria-hidden=\"true\"><i class=\"beacon-core\"></i><i class=\"beacon-ring\"></i></span><span class=\"sld-status-text\">SYSTEM NORMAL / 50.0 Hz</span></div></div><div class=\"sld-kpi-row\"><div class=\"sld-kpi-item\"><span class=\"kpi-label\">LINE VOLTAGE</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-volts\">415.2</span><span class=\"kpi-unit\">VAC</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">GRID FREQ</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-freq\">50.00</span><span class=\"kpi-unit\">Hz</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">ACTIVE LOAD</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-load\">1,840</span><span class=\"kpi-unit\">kVA</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">POWER FACTOR</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-pf\">0.99</span><span class=\"kpi-unit\">LAG</span></div></div></div><div class=\"sld-schematic-wrap\"><svg class=\"sld-svg\" viewBox=\"0 0 440 160\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"rgba(0, 210, 190, 0.08)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"><line x1=\"10\" y1=\"42\" x2=\"430\" y2=\"42\" /><line x1=\"10\" y1=\"88\" x2=\"430\" y2=\"88\" /><line x1=\"10\" y1=\"134\" x2=\"430\" y2=\"134\" /><line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"150\" /><line x1=\"220\" y1=\"10\" x2=\"220\" y2=\"150\" /><line x1=\"330\" y1=\"10\" x2=\"330\" y2=\"150\" /></g><path d=\"M 55 12 L 55 48 L 105 48\" stroke=\"#00d2be\" stroke-width=\"2\" /><rect x=\"28\" y=\"16\" width=\"54\" height=\"26\" rx=\"3\" fill=\"#071518\" stroke=\"#00d2be\" stroke-width=\"1.5\" /><text x=\"55\" y=\"27\" fill=\"#8faea0\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\" text-anchor=\"middle\">INCOMER</text><text x=\"55\" y=\"37\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"8\" font-weight=\"bold\" text-anchor=\"middle\" id=\"svg-acb-text\">3200A ACB</text><line x1=\"105\" y1=\"44\" x2=\"425\" y2=\"44\" stroke=\"#ef4444\" stroke-width=\"2\" /><line x1=\"105\" y1=\"44\" x2=\"425\" y2=\"44\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-r\" /><line x1=\"105\" y1=\"50\" x2=\"425\" y2=\"50\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"105\" y1=\"50\" x2=\"425\" y2=\"50\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-y\" /><line x1=\"105\" y1=\"56\" x2=\"425\" y2=\"56\" stroke=\"#38bdf8\" stroke-width=\"2\" /><line x1=\"105\" y1=\"56\" x2=\"425\" y2=\"56\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-b\" /><text x=\"430\" y=\"47\" fill=\"#ef4444\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">R</text><text x=\"430\" y=\"53\" fill=\"#f59e0b\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">Y</text><text x=\"430\" y=\"59\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">B</text><path d=\"M 155 56 L 155 90\" stroke=\"#f59e0b\" stroke-width=\"1.6\" /><circle cx=\"155\" cy=\"56\" r=\"2.5\" fill=\"#f59e0b\" /><rect x=\"130\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#e07a1e\" stroke-width=\"1\" /><text x=\"155\" y=\"102\" fill=\"#f7a84e\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">SOLAR BoP</text><text x=\"155\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">800 kW</text><text x=\"155\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● SYNC ON</text><path d=\"M 235 56 L 235 90\" stroke=\"#00d2be\" stroke-width=\"1.6\" /><circle cx=\"235\" cy=\"56\" r=\"2.5\" fill=\"#00d2be\" /><rect x=\"210\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#00d2be\" stroke-width=\"1\" /><text x=\"235\" y=\"102\" fill=\"#64f4cf\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">MCC FEEDER</text><text x=\"235\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">630 kW</text><text x=\"235\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● 1280A LOAD</text><path d=\"M 315 56 L 315 90\" stroke=\"#b46a36\" stroke-width=\"1.6\" /><circle cx=\"315\" cy=\"56\" r=\"2.5\" fill=\"#b46a36\" /><rect x=\"290\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#b46a36\" stroke-width=\"1\" /><text x=\"315\" y=\"102\" fill=\"#f7a84e\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">APFC BANK</text><text x=\"315\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">400 kVAr</text><text x=\"315\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● PF 0.99</text><path d=\"M 390 56 L 390 90\" stroke=\"#38bdf8\" stroke-width=\"1.6\" /><circle cx=\"390\" cy=\"56\" r=\"2.5\" fill=\"#38bdf8\" /><rect x=\"365\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#38bdf8\" stroke-width=\"1\" /><text x=\"390\" y=\"102\" fill=\"#93c5fd\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">PCC FEEDER</text><text x=\"390\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">1600 A</text><text x=\"390\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● BALANCED</text></svg></div><div class=\"sld-telemetry-strip\"><div class=\"sld-scope-box\"><div class=\"sld-scope-head\"><span>50Hz 3-PHASE WAVEFORM</span><span class=\"sld-thd\">THD &lt; 1.8%</span></div><svg class=\"sld-waveform-svg\" viewBox=\"0 0 180 24\" preserveAspectRatio=\"none\"><path class=\"wave-r\" d=\"M0 12 Q22.5 1 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.5\" /><path class=\"wave-y\" d=\"M0 12 Q22.5 23 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.5\" /><path class=\"wave-b\" d=\"M0 12 Q22.5 7 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.5\" /></svg></div><div class=\"sld-phase-volts\"><div class=\"phase-pill phase-r\"><span>R-N</span><strong id=\"volts-r\">240.2 V</strong></div><div class=\"phase-pill phase-y\"><span>Y-N</span><strong id=\"volts-y\">239.8 V</strong></div><div class=\"phase-pill phase-b\"><span>B-N</span><strong id=\"volts-b\">240.5 V</strong></div></div></div><div class=\"sld-footer\"><div class=\"sld-cert-tags\"><span>CPRI TESTED / 50 kA / 1s</span><span>IEC 61439-1/2</span><span>FORM 4B</span></div><button class=\"sld-breaker-btn is-energized\" type=\"button\" aria-pressed=\"true\" aria-label=\"Toggle Main Incomer ACB Breaker\"><span class=\"breaker-dot\"></span><span class=\"breaker-label\">INCOMER ACB: CLOSED</span></button></div></div><div class=\"sld-facility-pill\" aria-hidden=\"true\"><span class=\"pill-dot\"></span><span class=\"pill-text\"><strong>Sample Warehouse</strong> / Sample Warehouse / CPRI / ERDA TESTED</span></div></div><div class=\"container hero-bottom\"><span>LOW VOLTAGE (LT)</span><span>SOLAR BALANCE-OF-PLANT</span><span>DISTRIBUTION AND PROTECTION</span><span>SPEC: IEC 61439</span><span class=\"hero-bottom-note\">Engineered at the Sample Warehouse / The Industrial Systems Division</span></div></section><section class=\"intro-band\"><div class=\"container intro-band-grid\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>What we do</p><div><h2>Custom switchgear built<br>to project single-line diagrams.</h2><p>Vanguard Power Systems designs and manufactures electrical power distribution systems and control panels for industrial, commercial, infrastructure, and renewable energy projects.</p><a class=\"text-link\" href=\"/about-vanguard-power-systems/\">More about Vanguard Power Systems <span aria-hidden=\"true\">→</span></a></div></div></section><section class=\"facts-band\"><div class=\"container facts-grid\"><div class=\"fact-card\"><span class=\"fact-corner top-left\"></span><span class=\"fact-corner bottom-right\"></span><strong>Integrated</strong><span>manufacturing facility<br>at the Sample Warehouse</span><small class=\"fact-tag\">FACILITY</small></div><div class=\"fact-card\"><span class=\"fact-corner top-left\"></span><span class=\"fact-corner bottom-right\"></span><strong>CPRI and ERDA</strong><span>type-tested<br>assemblies</span><small class=\"fact-tag\">TESTED</small></div><div class=\"fact-card\"><span class=\"fact-corner top-left\"></span><span class=\"fact-corner bottom-right\"></span><strong>Form 4B</strong><span>segregation<br>compliance</span><small class=\"fact-tag\">SAFETY</small></div><div class=\"fact-card\"><span class=\"fact-corner top-left\"></span><span class=\"fact-corner bottom-right\"></span><strong>In-house</strong><span>design, engineering<br>and busbar fabrication</span><small class=\"fact-tag\">ENGINEERING</small></div><div class=\"facts-summary\"><p>Published company facts<br><small>from Vanguard Power Systems public materials</small></p></div></div></section><section class=\"section-block product-section\"><div class=\"container\"><div class=\"section-heading\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Our range</p><h2>Low-voltage distribution<br>and motor control assemblies.</h2></div><a class=\"text-link\" href=\"/products/\">All product families <span aria-hidden=\"true\">→</span></a></div><div class=\"catalog-grid home-catalog\">" + featureProducts.map((product) => cardLink(product.path, product.shortTitle, product.summary, product.family, product.mark, product.specs)).join("") + "</div></div></section><section class=\"capability-band\"><div class=\"container capability-grid\"><div class=\"capability-visual\" aria-hidden=\"true\"><div class=\"capability-outline\"><span>TEST // 04</span><i></i><i></i><i></i><b>IEC<br>61439</b><small>CPRI / ERDA<br>VERIFIED</small></div><span class=\"capability-caption\">PROCESS // VERIFICATION // HANDOVER</span></div><div class=\"capability-copy\"><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>In-house manufacturing</p><h2>In-house fabrication,<br><em>busbar processing, and testing.</em></h2><p>Vanguard Power Systems's published capabilities span fabrication, electrolytic copper busbar processing, electrical testing, and application-specific design. Each project starts with its requirements and ends with a system ready for review.</p><a class=\"button button-accent\" href=\"/manufacturing-and-capabilities/\">Explore capabilities <span aria-hidden=\"true\">↗</span></a></div></div></section><section class=\"section-block insight-section\"><div class=\"container\"><div class=\"section-heading\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>From the journal</p><h2>Engineering guidance<br>for electrical installations.</h2></div><a class=\"text-link\" href=\"/electrical-panels-blog/\">All insights <span aria-hidden=\"true\">→</span></a></div><div class=\"article-grid\">" + articles.slice(0, 3).map(articleCard).join("") + "</div></div></section><section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>Have a project in mind?</p><h2>Review project requirements<br>with our engineering team.</h2></div><a class=\"button button-accent\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to Vanguard Power Systems <span aria-hidden=\"true\">↗</span></a></div></section></main>";
}

function renderProductsList(searchValue) {
  const query = String(searchValue || "").trim().toLocaleLowerCase("en-IN");
  const visible = productData.filter((product) => !query || [product.title, product.family, product.summary, product.mark].join(" ").toLocaleLowerCase("en-IN").includes(query));
  const cards = visible.map((product) => cardLink(product.path, product.shortTitle, product.summary, product.family, product.mark, product.specs)).join("");
  return "<main id=\"main\">" + pageIntro(staticPages["/products/"], "intro-sand") + "<section class=\"section-block\"><div class=\"container\"><div class=\"catalog-intro\"><p>Explore the product families in Vanguard Power Systems's public catalog. Final ratings and configurations depend on the application and approved project specification.</p><form class=\"catalog-search\" action=\"/products/\" method=\"get\" role=\"search\"><label for=\"product-search\">Find a product</label><div><input id=\"product-search\" name=\"q\" type=\"search\" value=\"" + escapeHtml(searchValue) + "\" placeholder=\"Search by product or family...\" autocomplete=\"off\"><button class=\"button button-dark\" type=\"submit\">Search <span aria-hidden=\"true\">↗</span></button></div></form></div><p class=\"result-count\" aria-live=\"polite\">" + visible.length + " of " + productData.length + " product families</p><div class=\"catalog-grid catalog-grid-full\">" + (cards || "<div class=\"public-empty\"><h2>No matching product</h2><p>Try a different product name or browse the full range.</p><a class=\"text-link\" href=\"/products/\">Clear search <span aria-hidden=\"true\">→</span></a></div>") + "</div><div class=\"catalog-note\"><span class=\"note-mark\">i</span><p>Specifications and options can change by project. Confirm the current technical schedule with Vanguard Power Systems before procurement.</p></div></div></section></main>";
}

function renderProduct(product) {
  const related = productData.filter((item) => item.path !== product.path && item.family === product.family).slice(0, 3);
  const specs = product.specs.map(([label, value]) => "<div class=\"spec-row\"><dt>" + escapeHtml(label) + "</dt><dd>" + escapeHtml(value) + "</dd></div>").join("");
  const features = product.features.map((item, index) => "<li><span class=\"feature-index\">0" + (index + 1) + "</span><span>" + escapeHtml(item) + "</span></li>").join("");
  const primaryRating = product.specs[0] ? product.specs[0][1] : "IEC 61439";
  return "<main id=\"main\"><section class=\"product-hero\"><div class=\"container product-hero-grid\"><div class=\"product-copy\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span><a href=\"/products/\">Products</a><span aria-hidden=\"true\">/</span>" + escapeHtml(product.family) + "</p><h1>" + escapeHtml(product.title) + "</h1><p class=\"product-lead\">" + escapeHtml(product.summary) + "</p><a class=\"button button-dark\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Discuss your application <span aria-hidden=\"true\">↗</span></a><p class=\"product-proof\">Project-specific configuration <span aria-hidden=\"true\">/</span> Sample Warehouse</p></div><div class=\"product-art\" aria-hidden=\"true\"><div class=\"product-art-mark\">" + escapeHtml(product.mark) + "</div><div class=\"product-art-hud\"><span class=\"hud-status-tag\">SPEC // " + escapeHtml(product.mark) + "</span><span class=\"hud-rating\">" + escapeHtml(primaryRating) + "</span></div><div class=\"product-art-line\"></div><div class=\"product-unit\"><div class=\"unit-top\"><span>Vanguard Power Systems // " + escapeHtml(product.mark) + "</span><i class=\"unit-status-dot\"></i></div><div class=\"unit-face\"><div class=\"unit-screen\"><span class=\"screen-bar\"></span><b>" + escapeHtml(product.mark) + "</b></div><div class=\"unit-switches\"><i></i><i></i><i></i></div><div class=\"unit-vents\"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=\"unit-circuit\"><span class=\"circuit-wire wire-main\"></span><span class=\"circuit-wire wire-branch\"></span><span class=\"circuit-node\"></span></div></div></div><span class=\"art-index\">ELECTRICAL ASSEMBLY // " + escapeHtml(product.mark) + "</span></div></div></section><div class=\"container breadcrumb-row\"><a href=\"/\">Home</a><span aria-hidden=\"true\">/</span><a href=\"/products/\">Products</a><span aria-hidden=\"true\">/</span><span aria-current=\"page\">" + escapeHtml(product.shortTitle) + "</span></div><section class=\"section-block product-detail\"><div class=\"container product-detail-grid\"><div class=\"product-overview\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Overview</p><h2>Designed around<br>the application.</h2><p>" + escapeHtml(product.overview) + "</p><p class=\"catalog-note-inline\">The details on this page reflect Vanguard Power Systems's captured public catalog. Confirm current specifications and available configurations with the engineering team.</p><div class=\"application-list\"><h3>Applications</h3><ul>" + product.applications.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ul></div></div><div class=\"product-spec-panel\"><div class=\"spec-panel-head\"><span>TECHNICAL DATA // 01</span><span>" + escapeHtml(product.mark) + "</span></div><h2>At a glance</h2><dl>" + specs + "</dl><p>Confirm all ratings against the approved project specification.</p></div><div class=\"feature-panel\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Product detail</p><h2>Key considerations</h2><ul class=\"feature-list\">" + features + "</ul></div></div></section>" + (related.length ? "<section class=\"related-section\"><div class=\"container\"><div class=\"section-heading\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Related solutions</p><h2>Explore this family.</h2></div><a class=\"text-link\" href=\"/products/\">View all products <span aria-hidden=\"true\">→</span></a></div><div class=\"catalog-grid related-grid\">" + related.map((item) => cardLink(item.path, item.shortTitle, item.summary, item.family, item.mark, item.specs)).join("") + "</div></div></section>" : "") + "</main>";
}

function renderArticlesList(category, title, description) {
  const normalizedCategory = String(category || "").toLocaleLowerCase("en-IN");
  const found = articles.filter((article) => !normalizedCategory
    || normalizedCategory === "electrical panels"
    || ((normalizedCategory === "manufacturer" || normalizedCategory === "tips") && article.category === "Manufacturer selection"));
  const intro = { kicker: category ? "Article collection" : "Insights", title: title || "Ideas for Better Electrical Systems", summary: description || "Practical notes for engineers, EPC teams, and specialists who specify electrical systems." };
  return "<main id=\"main\">" + pageIntro(intro, "intro-sand") + "<section class=\"section-block\"><div class=\"container\"><div class=\"article-grid article-grid-list\">" + found.map(articleCard).join("") + "</div></div></section></main>";
}

function renderArticle(article) {
  const body = article.sections.map(([heading, copy]) => "<section class=\"article-section\"><h2>" + escapeHtml(heading) + "</h2><p>" + escapeHtml(copy) + "</p></section>").join("");
  return "<main id=\"main\"><article class=\"article-page\"><div class=\"article-hero\"><div class=\"container article-hero-inner\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span><a href=\"/electrical-panels-blog/\">Insights</a><span aria-hidden=\"true\">/</span>" + escapeHtml(article.category) + "</p><h1>" + escapeHtml(article.title) + "</h1><p class=\"article-deck\">" + escapeHtml(article.excerpt) + "</p><div class=\"article-meta\"><span>Vanguard Power Systems Insights</span><span aria-hidden=\"true\">/</span><span>Engineering guide</span></div></div></div><div class=\"container article-layout\"><aside class=\"article-aside\"><span class=\"aside-index\">FIELD NOTES<br>Vanguard Power Systems / 2026</span><a href=\"/category/electrical-panel/\">Electrical panel guides</a><a href=\"/faqs/\">Common questions</a><a href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to the team</a></aside><div class=\"article-content\"><p class=\"article-intro\">" + escapeHtml(article.excerpt) + "</p>" + body + "<div class=\"article-source-note\"><strong>Project-specific review</strong><p>Electrical equipment should be selected against the approved drawings, applicable standards, operating conditions, and project requirements. Contact Vanguard Power Systems to discuss a specific application.</p><a class=\"text-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Discuss a project <span aria-hidden=\"true\">→</span></a></div><nav class=\"article-back\" aria-label=\"Article navigation\"><a href=\"/electrical-panels-blog/\">Back to insights</a><a href=\"/products/\">Explore products</a></nav></div></div></article></main>";
}

function renderAbout() {
  const page = staticPages["/about-vanguard-power-systems/"];
  return "<main id=\"main\">" + pageIntro(page, "intro-sand") + "<section class=\"section-block\"><div class=\"container story-grid\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>The Vanguard Power Systems story</p><div><h2>Dependable infrastructure<br>starts with better engineering.</h2><p>Vanguard Power Systems designs and manufactures electrical power distribution systems and control panels for industrial, commercial, infrastructure, and renewable energy projects. The company operates as an Industrial Systems Division with a Sample Warehouse.</p><p>Its public company material describes work that covers power distribution, motor control, solar electrical systems, and protection solutions. Project requirements shape each solution.</p><a class=\"text-link\" href=\"/manufacturing-and-capabilities/\">See manufacturing capabilities <span aria-hidden=\"true\">→</span></a></div></div></section><section class=\"facts-band facts-band-light\"><div class=\"container facts-grid\"><div><strong>Integrated</strong><span>manufacturing facility</span></div><div><strong>ISO 9001</strong><span>certified processes</span></div><div><strong>IEC 61439</strong><span>compliant products</span></div><div><strong>In-house</strong><span>design, engineering and testing</span></div></div></section><section class=\"section-block\"><div class=\"container about-end\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Sample Warehouse</p><h2>Manufacturing and engineering<br>at the Sample Warehouse.</h2></div><div><p>Vanguard Power Systems's public materials describe manufacturing and engineering capabilities in the Sample Warehouse. Operations cover fabrication, busbar processing, electrical testing, and application-specific engineering.</p><a class=\"button button-dark\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Contact Vanguard Power Systems <span aria-hidden=\"true\">↗</span></a></div></div></section></main>";
}

function renderManufacturing() {
  const page = staticPages["/manufacturing-and-capabilities/"];
  const capabilities = [["01", "Fabrication and manufacturing", "Shearing and bending, busbar processing, welding, and plasma cutting."], ["02", "Testing capabilities", "Temperature rise, high-voltage, insulation resistance, and mechanical strength testing."], ["03", "Design and engineering", "Single-line diagrams, layouts, busbar sizing, thermal analysis, protection coordination, and custom configuration."]];
  return "<main id=\"main\">" + pageIntro(page, "intro-ink") + "<section class=\"section-block\"><div class=\"container manufacturing-lead\"><div class=\"facility-stamp\"><span>FACILITY<br>HIGHLIGHTS</span><strong>Integrated</strong><small>Sample Warehouse</small><i></i><i></i><i></i></div><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Overview</p><h2>Control across design,<br>fabrication, and testing.</h2><p>Vanguard Power Systems's public material describes an integrated manufacturing facility and engineering services for the complete panel lifecycle. The engineering team establishes the scope and test plan for each approved project.</p><div class=\"standard-tags\"><span>ISO 9001 processes</span><span>IEC 61439 products</span><span>2000 A DC temperature rise testing</span></div></div></div><div class=\"container capability-cards\">" + capabilities.map((item) => "<article><span class=\"cap-index\">" + item[0] + "</span><h3>" + escapeHtml(item[1]) + "</h3><p>" + escapeHtml(item[2]) + "</p></article>").join("") + "</div></section><section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>Project requirements</p><h2>Discuss engineering scope<br>and testing requirements.</h2></div><a class=\"button button-accent\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Contact the team <span aria-hidden=\"true\">↗</span></a></div></section></main>";
}

function renderContact() {
  const page = staticPages["/contact-us-electrical-panel-manufacturer-in-india/"];
  return "<main id=\"main\">" + pageIntro(page, "intro-sand") + "<section class=\"section-block\"><div class=\"container contact-layout\"><div class=\"contact-copy\"><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Project enquiries</p><h2>Submit project drawings<br>and electrical schedules.</h2><p>For a thorough technical review and quotation, EPC contractors, solar project developers, and procurement teams are encouraged to assemble the project preparation checklist below.</p></div><div class=\"contact-cards\"><article class=\"tender-checklist-card\"><span class=\"card-eyebrow\">EPC and procurement checklist</span><h3>Project preparation requirements</h3><ul class=\"tender-checklist-list\"><li><strong>1. Single-line diagram and protection architecture.</strong><span>Provide system voltage levels, transformer capacity, busbar fault ratings (kA), incomer and coupler schemes, and breaker trip units.</span></li><li><strong>2. Site ambient and operating conditions.</strong><span>Specify indoor or outdoor installation, ambient temperatures up to 50 deg C, ingress protection ratings from IP42 to IP66, and cable entry direction.</span></li><li><strong>3. Connected load schedules and feeder lists.</strong><span>Document motor ratings in kW or HP, starter configurations (DOL, star-delta, or VFD), capacitor bank sizing for APFC, and RS485 Modbus telemetry.</span></li><li><strong>4. Tender compliance and technical standards.</strong><span>State compliance with IEC 61439-1/2, CPRI or ERDA type-testing certificates, Form 4B internal segregation, and DISCOM specifications.</span></li></ul></article><article class=\"privacy-boundary-card\"><span class=\"card-eyebrow\">Official communication channels</span><h3>Preview privacy boundary</h3><p>Official direct emails, physical street addresses, and telephone numbers are omitted from this design preview.</p><p>Check Vanguard Power Systems's verified official channels before transmitting proprietary single-line diagrams, tender submissions, or project specifications.</p></article></div></div></section></main>";
}

function renderCareers() {
  const page = staticPages["/careers/"];
  return "<main id=\"main\">" + pageIntro(page, "intro-ink") + "<section class=\"section-block\"><div class=\"container careers-grid\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Our purpose</p><h2>Help build systems<br>for a more sustainable future.</h2><p>Vanguard Power Systems's public careers page describes work across engineering and renewable energy solutions, guided by integrity, inclusivity, innovation, care, and trust.</p></div><div class=\"values-list\"><article><span>01</span><div><h3>Integrity</h3><p>Transparency, ethical conduct, and accountability.</p></div></article></div></div></section><section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>Careers at Vanguard Power Systems</p><h2>Opportunities and application details</h2><p class=\"careers-note\">This preview lists no live vacancies or direct application contact details. Check Vanguard Power Systems's current official channels for openings.</p></div></div></section></main>";
}

function renderFaqs() {
  const page = staticPages["/faqs/"];
  const items = [
    ["How do I choose an electrical panel manufacturer for project tenders?", "Review proven experience with your voltage level, CPRI/ERDA type-test certificates, and Form 4B compartmentalization capabilities. Verify fabrication infrastructure, short-circuit withstand (kA), and DISCOM compliance. Share the single-line diagram and load schedule early for engineering alignment."],
    ["What types of panels does Vanguard Power Systems manufacture?", "Low-voltage power products include power control centres up to 6300 A and motor control centres up to 3200 A. The range also includes AMF changeover, APFC capacitor, and VFD panels. Solar equipment includes combiner and monitoring boxes up to 1500 V DC, AC and DC distribution boards, and disconnect boxes."],
    ["Are panels compliant with IEC 61439 and applicable national standards (IS)?", "Yes, designs comply with IEC 61439-1/2 and applicable national standards (IS). Assemblies incorporate verified busbar clearances, dielectric withstand ratings, and CPRI and ERDA type-testing parameters."],
    ["Can panels be customized to project single line diagrams (SLD)?", "Every panel is tailored to the project single-line diagram. Design options include incomer ACB ratings, feeder counts, top or bottom cable entry, metering telemetry, and Form 3B or Form 4B internal segregation."],
    ["What is the significance of Form 4B segregation in LT panels?", "Form 4B provides complete physical separation between busbars, functional feeder units, and external cable terminations. This compartmentalization protects operating personnel and prevents short-circuit faults from propagating across adjacent sections."],
    ["What do solar ACDB and DCDB panels do?", "A DC Distribution Board (DCDB) collects string outputs from multiple SCBs with gPV fuse and surge protection up to 1500 V DC. An AC Distribution Board (ACDB) consolidates inverter feeds with MCCB/ACB protection and energy metering for transformer dispatch."],
    ["How does an APFC panel prevent DISCOM power factor penalties?", "An APFC panel measures instantaneous reactive current and automatically stages heavy-duty capacitor banks through detuned harmonic filtering reactors. This automatic compensation maintains a power factor between 0.98 and 0.99 and eliminates utility low power factor surcharges."],
    ["Where is Vanguard Power Systems's manufacturing and testing facility located?", "Vanguard Power Systems operates an integrated Sample Warehouse, equipped for fabrication, CNC copper busbar processing, powder coating, and routine/type testing."],
    ["How do I prepare a technical enquiry for quotation?", "Assemble the single-line diagram (SLD), connected load schedule, prospective fault level (kA), and ambient site conditions. Include preferred switchgear component brands and project delivery milestones before submitting your enquiry."]
  ];
  return "<main id=\"main\">" + pageIntro(page, "intro-sand") + "<section class=\"section-block\"><div class=\"container faq-layout\"><aside><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>Quick help</p><p>Have a project-specific question?</p><a class=\"text-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to Vanguard Power Systems <span aria-hidden=\"true\">→</span></a></aside><div class=\"faq-list\">" + items.map(([question, answer], index) => "<details" + (index === 0 ? " open" : "") + "><summary><span>" + escapeHtml(question) + "</span><span class=\"faq-plus\" aria-hidden=\"true\"></span></summary><div><p>" + escapeHtml(answer) + "</p></div></details>").join("") + "</div></div></section></main>";
}

function layout(page, pathname, bodyHtml) {
  const canonical = publicUrl(pathname);
  const ogType = articleByPath.has(pathname) ? "article" : "website";
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#0b1d22\"><meta name=\"robots\" content=\"index, follow, max-image-preview:large\"><meta name=\"description\" content=\"" + escapeHtml(page.description) + "\"><link rel=\"canonical\" href=\"" + escapeHtml(canonical) + "\"><meta property=\"og:type\" content=\"" + ogType + "\"><meta property=\"og:site_name\" content=\"Vanguard Power Systems\"><meta property=\"og:title\" content=\"" + escapeHtml(page.metaTitle || (page.title + " | Vanguard Power Systems")) + "\"><meta property=\"og:description\" content=\"" + escapeHtml(page.description) + "\"><meta property=\"og:url\" content=\"" + escapeHtml(canonical) + "\"><title>" + escapeHtml(page.metaTitle || (page.title + " | Vanguard Power Systems")) + "</title><link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.svg\"><link rel=\"stylesheet\" href=\"/public-site.css\"><script defer src=\"/site-interactions.js\"></script></head><body class=\"public-site\">" + bodyHtml + "</body></html>";
}

export function getPublicPage(pathname, searchParams = new URLSearchParams()) {
  const resolution = resolvePublicPath(pathname);
  if (resolution.type !== "page") return resolution;
  let body;
  let page;
  if (resolution.path === "/") { page = staticPages["/"]; body = renderHome(); }
  else if (resolution.path === "/products/") {
    page = staticPages["/products/"];
    const query = typeof searchParams?.get === "function" ? searchParams.get("q") : searchParams?.q;
    body = renderProductsList(Array.isArray(query) ? query[0] : query || "");
  }
  else if (productByPath.has(resolution.path)) { const product = productByPath.get(resolution.path); page = { title: product.title, metaTitle: product.title + " | Vanguard Power Systems", description: product.summary }; body = renderProduct(product); }
  else if (articleByPath.has(resolution.path)) { const article = articleByPath.get(resolution.path); page = { title: article.title, metaTitle: article.title + " | Vanguard Power Systems", description: article.description }; body = renderArticle(article); }
  else {
    page = staticPages[resolution.path];
    if (page.kind === "articles") body = renderArticlesList();
    else if (page.kind === "category") body = renderArticlesList(page.category, page.title, page.summary);
    else if (page.kind === "about") body = renderAbout();
    else if (page.kind === "manufacturing") body = renderManufacturing();
    else if (page.kind === "contact") body = renderContact();
    else if (page.kind === "careers") body = renderCareers();
    else if (page.kind === "faqs") body = renderFaqs();
  }
  return {
    type: "page",
    status: 200,
    path: resolution.path,
    title: page.metaTitle || (page.title + " | Vanguard Power Systems"),
    description: page.description,
    canonical: publicUrl(resolution.path),
    openGraphType: articleByPath.has(resolution.path) ? "article" : "website",
    bodyHtml: header(resolution.path) + body + footer()
  };
}

export function renderPublicRequest(pathname, searchParams = new URLSearchParams()) {
  const page = getPublicPage(pathname, searchParams);
  if (page.type !== "page") return page;
  return { type: "html", status: 200, body: layout({ title: page.title, description: page.description, metaTitle: page.title }, page.path, page.bodyHtml), contentType: "text/html; charset=utf-8" };
}

export function renderRetiredPage() {
  const page = { title: "This archive has been retired", metaTitle: "Page retired | Vanguard Power Systems", description: "This author archive is no longer available." };
  const body = "<main id=\"main\"><section class=\"page-intro intro-ink\"><div class=\"container intro-inner\"><div><p class=\"eyebrow eyebrow-light\"><span class=\"eyebrow-rule\"></span>Retired page</p><h1>This archive has been retired.</h1><p class=\"intro-summary\">The former WordPress author archive is no longer published. Browse Vanguard Power Systems's current insights or return to the home page.</p><a class=\"button button-accent\" href=\"/electrical-panels-blog/\">Browse insights <span aria-hidden=\"true\">↗</span></a></div></div></section></main>";
  return { type: "html", status: 410, contentType: "text/html; charset=utf-8", body: "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"description\" content=\"This author archive is no longer available.\"><title>" + escapeHtml(page.metaTitle) + "</title><link rel=\"stylesheet\" href=\"/public-site.css\"></head><body class=\"public-site\">" + header("") + body + footer() + "</body></html>" };
}

export function renderNotFoundPage() {
  const page = { title: "Page not found", description: "The page you requested could not be found." };
  const body = "<main id=\"main\"><section class=\"page-intro intro-sand\"><div class=\"container intro-inner\"><div><p class=\"eyebrow\"><span class=\"eyebrow-rule\"></span>404 / Not found</p><h1>We cannot find<br>that page.</h1><p class=\"intro-summary\">The address may have changed. Browse the product catalog or return to Vanguard Power Systems's home page.</p><a class=\"button button-dark\" href=\"/\">Back to home <span aria-hidden=\"true\">↗</span></a></div></div></section></main>";
  return { type: "html", status: 404, contentType: "text/html; charset=utf-8", body: "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"description\" content=\"" + page.description + "\"><title>" + page.title + " | Vanguard Power Systems</title><link rel=\"stylesheet\" href=\"/public-site.css\"></head><body class=\"public-site\">" + header("") + body + footer() + "</body></html>" };
}

export function renderSitemap() {
  const entries = allPublicPaths.map((path) => "<url><loc>" + escapeHtml(publicUrl(path)) + "</loc></url>").join("");
  return "<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">" + entries + "</urlset>";
}

export function renderRobots() {
  return "User-agent: *\nAllow: /\nDisallow: /workspace/\nSitemap: " + publicUrl("/sitemap.xml") + "\n";
}

export const publicRouteCount = allPublicPaths.length;
export const capturedRouteDisposition = {
  redesigned: allPublicPaths,
  redirects: Object.fromEntries(aliases),
  retired: ["/author/admin/"]
};
