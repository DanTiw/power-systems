export const company = {
  name: "Power Metal Works",
  description: "Power Metal Works designs and manufactures low-voltage switchgear, solar electrical panels, and distribution and protection systems for industrial, commercial, infrastructure and renewable energy projects.",
  email: "powermetalworks02@gmail.com",
  whatsapp: "919890015177",
  whatsappDisplay: "+91 98900 15177",
  whatsappUrl: "https://wa.me/919890015177"
};

export const contentUpdated = "2026-12-25";

const faq = (q, a) => ({ q, a });
const product = (title, metaDescription, answer, faqs) => ({ metaTitle: `${title} | Power Metal Works`, metaDescription, answer, faqs });

export const productContent = {
  "/products/solar-power-panel/": product(
    "Solar LT Power Panel Manufacturer",
    "800 V AC solar LT power panels with ERDA temperature-rise and short-circuit test reports at 3600 A, for collecting string inverter outputs.",
    "A solar power panel is a low-voltage AC switchboard that combines the outputs of multiple solar string inverters ahead of the step-up transformer. Power Metal Works builds it for utility-scale and commercial solar plants, with temperature-rise and short-circuit testing by ERDA at 3600 A and 800 V AC.",
    [
      faq("Which tests has the 3600 A solar power panel passed at ERDA?", "ERDA Vadodara reports cover temperature-rise (RP-2627-022777) and short-circuit withstand (RP-2627-024341) on an 800 V AC, 3600 A, 50 Hz solar panel under IEC 61439-1 and 2. These reports apply to the tested solar panel only, not to other products."),
      faq("What incomer and feeder ratings does the solar power panel use?", "The published layout uses a 3600 A or 4000 A incomer with multiple 250 A to 630 A MCCB inverter feeders. The product is listed for 1600 A to 4000 A, while the ERDA tests were carried out at 3600 A and 800 V AC."),
      faq("How is the solar power panel protected for outdoor installation?", "The outdoor execution uses a sloped rain canopy, double doors, IP54 or IP55 gasketing and filtered intake and exhaust louvers. The CRCA steel enclosure receives seven-tank pre-treatment and UV-resistant epoxy-polyester powder coating for exposed solar sites, including desert and coastal locations."),
      faq("Can inverter outputs connect to the solar power panel through bus duct?", "Yes. The segregated horizontal and vertical busbars accept conventional cable entry or external flange-coupled bus ducts. The arrangement can be configured for compact rear cable termination or for external side or top busbar trunking, according to the project layout.")
    ]
  ),
  "/products/automatic-mains-failure-panel/": product(
    "AMF Panel Manufacturer",
    "AMF panels from 63 A to 2000 A with mechanical and electrical interlocks for automatic changeover between mains supply and diesel generator.",
    "An automatic mains failure (AMF) panel monitors the utility supply, starts a standby diesel generator when the supply fails and transfers the load to it through interlocked switching. It returns the load to mains once the supply is stable. Typical users include hospitals, data centres, telecom sites and process plants.",
    [
      faq("What conditions make an AMF panel start the generator?", "The controller monitors all three mains phases and responds to undervoltage, overvoltage, phase loss or frequency drift outside its set limits. It then starts the diesel generator with up to three cranking attempts and transfers the load after the programmed changeover delay."),
      faq("How does the AMF panel stop mains and generator from being connected together?", "It uses two independent interlocks: a mechanical walking-beam or tie-rod interlock and an electrical interlock through the coil circuits. Together they prevent the mains and generator switching devices from closing at the same time, avoiding back-feed into the utility network."),
      faq("What current ratings are available for AMF panels?", "The published range is 63 A to 2000 A, built with contactor or motorised breaker arrangements. The standard rating is 415 V, three-phase, four-wire, 50 Hz, with 230 V single-phase configurations also available. Select the rating from the load connected to standby power."),
      faq("Does the AMF panel keep the generator starter battery charged?", "Yes. An integrated float and boost switch-mode charger for 12 V or 24 V DC battery banks keeps the generator starting battery ready. The controller also monitors battery voltage and running hours, and raises alarms for engine conditions such as low oil pressure or high coolant temperature.")
    ]
  ),
  "/products/power-control-centre/": product(
    "PCC Panel Manufacturer",
    "Power control centre (PCC) panels up to 6300 A with draw-out ACBs and 65 kA for 1 s withstand, for main LT distribution after the transformer.",
    "A power control centre (PCC) panel is the main low-voltage switchboard installed after a distribution transformer or generator. It receives bulk power, handles bus coupling and feeds downstream panels through air circuit breakers and MCCBs. Power Metal Works builds PCC panels up to 6300 A for industrial plants and substations.",
    [
      faq("What short-circuit rating do the PCC panels carry?", "The published short-circuit withstand is 65 kA rms for 1 second, with 143 kA peak. Busbars are electrolytic copper on SMC or DMC supports, sized for main ratings from 800 A to 6300 A. Confirm the prospective fault level at your installation before specifying."),
      faq("Which protection functions do the PCC incomer ACBs provide?", "Draw-out three-pole or four-pole air circuit breakers use electronic trip units with adjustable LSIG protection: long-time, short-time, instantaneous and earth fault. Zone selective interlocking between incomers and bus couplers helps clear a fault close to its location while keeping upstream coordination."),
      faq("Can a PCC panel manage two transformers or a transformer and generator?", "Yes. Motorised incomer and bus-tie arrangements with auto transfer schemes manage dual-transformer or grid-to-captive-generation supply, using electrical and mechanical interlocks. State the source arrangement and required changeover logic on the single-line diagram so the scheme is engineered correctly.")
    ]
  ),
  "/products/mcc-panels-manufacturer/": product(
    "MCC Panel Manufacturer",
    "Motor control centre (MCC) panels with DOL, star-delta, soft starter and VFD feeders in fixed or withdrawable Form 3b or 4b compartments.",
    "A motor control centre (MCC) panel groups the starting, control and protection equipment for many motors in one compartmentalised switchboard. Each feeder can be a DOL, star-delta, soft starter or VFD unit. Power Metal Works MCC panels serve process plants, pumping stations, material handling and HVAC plant rooms.",
    [
      faq("What is the difference between withdrawable and fixed MCC feeders?", "A withdrawable feeder is a drawer with connected, test and disconnected positions, so it can be removed or exchanged with less disturbance to the line-up. A fixed module is bolted in place. Choose according to how much interruption your process can accept during maintenance."),
      faq("What main busbar and feeder ratings are available for MCC panels?", "Main busbars are rated up to 3200 A and individual feeders up to 800 A, on a 415 V three-phase 50 Hz system. The published short-time withstand is 50 kA for 1 second with 105 kA peak."),
      faq("Can the MCC report motor data to a SCADA or DCS?", "Yes. Microprocessor motor protection relays can communicate over Modbus RTU, Profinet or EtherNet/IP, sending phase currents, running hours, thermal capacity and trip information to the plant control system. Specify the protocol and signal list at the enquiry stage."),
      faq("What motor faults does the MCC protection relay cover?", "The motor protection relays cover thermal overload, stall or locked rotor, phase loss and phase reversal, undercurrent and earth leakage. Short-circuit protection is selected with the starter, and the combination should be coordinated with the motor and the upstream network.")
    ]
  ),
  "/products/apfc-panel/": product(
    "APFC Panel Manufacturer",
    "Thyristor-switched APFC panels from 50 to 800 kVAr that correct power factor in under 20 ms for rapidly changing industrial loads.",
    "An APFC (automatic power factor correction) panel switches capacitor steps in and out as the reactive load changes, keeping power factor near the set value. This model uses thyristor switching modules that respond within 20 milliseconds, suiting welding lines, presses, cranes and other loads that change quickly.",
    [
      faq("Why use thyristor switching instead of contactors in an APFC panel?", "Thyristor modules switch each capacitor step at voltage zero-crossing without mechanical contacts, limiting inrush current and switching transients. They respond in under 20 milliseconds, so they follow fast load changes from welding, presses or cranes better than contactor-switched banks."),
      faq("What kVAr range can the APFC panel be built for?", "The published range is 50 kVAr to 800 kVAr in modular stages, with custom banks, for 415 V or 440 V three-phase 50 Hz systems. Size the bank from measured load and power factor data rather than transformer rating alone."),
      faq("How are the thyristor modules cooled and protected?", "Each module is mounted on an extruded aluminium heatsink, with cooling fans, a top louvered exhaust and thermal protection. Every thyristor step branch also has dedicated MCB isolation and coordinated protection, fed from vertical busbars behind a padlockable rotary incomer.")
    ]
  ),
  "/products/distribution-panel/": product(
    "Power Distribution Panel Manufacturer",
    "Power distribution panels from 250 A to 3200 A with ACB incomer, door-interlocked MCCB outgoing feeders and separate cable alleys.",
    "A distribution panel receives low-voltage power through a main incomer and divides it into protected outgoing circuits for machines, sub-mains and utilities. Power Metal Works builds multi-bay panels from 250 A to 3200 A with an air circuit breaker or high-rating incomer and rotary-handle MCCB feeders.",
    [
      faq("How do the rotary MCCB handles improve maintenance safety?", "The external rotary handle is interlocked with the compartment door, so the door cannot be opened while the feeder is energised. The handle also accepts a padlock in the off position, allowing maintenance staff to lock out a circuit before working on it."),
      faq("What outgoing feeder ratings does the distribution panel support?", "Outgoing feeders range from 16 A to 800 A, supplied from main busbars rated 250 A to 3200 A. The published short-circuit withstand is 35 kA to 50 kA for 1 second on a 415 V, three-phase, four-wire system."),
      faq("Can cables enter the distribution panel from the top or bottom?", "Yes. Removable undrilled 3 mm gland plates are provided for bottom or top cable entry, with partitioned cable alleys for multi-core termination. Confirm cable sizes, quantities and entry direction early so the alley width and gland plate layout suit the installation.")
    ]
  ),
  "/products/variable-frequency-drive-panels/": product(
    "VFD Panel Manufacturer",
    "VFD panels for 0.75 to 500 kW motors with line chokes, dV/dt filtering and DOL or star-delta bypass for pumps, fans and conveyors.",
    "A variable frequency drive (VFD) panel houses the drive, protection and control equipment that varies an AC motor's speed to match process demand. It provides controlled starting and can include a bypass starter. Common applications are pumps, HVAC fans, cooling towers, conveyors and mixers, from 0.75 kW to 500 kW.",
    [
      faq("When does a VFD panel need a dV/dt or sine-wave filter?", "Long motor cables can cause reflected voltage peaks that stress winding insulation. The published design uses a dV/dt or sine-wave output filter for feeder cables over about 50 metres. State the actual cable length and motor type when you request the panel."),
      faq("Can the motor run if the drive is out of service?", "Yes, where a bypass is specified. An interlocked direct-on-line or star-delta bypass runs the motor from the mains while the drive is being serviced. The motor then runs at fixed speed, so check that the process can accept full-speed operation."),
      faq("What overload capability do the VFD panels offer?", "The published ratings are 150 percent for 60 seconds for heavy-duty, constant-torque service and 110 percent for 60 seconds for normal-duty, variable-torque service. Choose the profile to match the load: conveyors and crushers differ considerably from centrifugal pumps and fans.")
    ]
  ),
  "/products/distribution-box/": product(
    "ACDB and DCDB Manufacturer",
    "AC and DC distribution boxes for solar plants: ACDB up to 800 V AC and 2500 A, DCDB up to 1500 V DC and 1600 A, with surge protection.",
    "An AC and DC distribution box collects and protects circuits on both sides of a solar inverter. The DCDB combines DC array feeds before the inverter, while the ACDB combines inverter outputs after it. Power Metal Works supplies them separately or integrated for solar plants and hybrid power systems.",
    [
      faq("What voltage and current ratings do the ACDB and DCDB cover?", "ACDB configurations cover 415 V, 690 V and 800 V AC from 100 A to 2500 A. DCDB configurations cover 1000 V and 1500 V DC from 100 A to 1600 A. Select each side from the inverter data and the project single-line diagram."),
      faq("Which surge protection devices are fitted in the distribution box?", "The AC side uses Type 2 surge protective devices to IEC 61643-11, and the DC side uses Type 1+2 devices to IEC 61643-31. Remote contacts signal device health or tripping, so a failed arrester can be identified by the plant monitoring system."),
      faq("What monitoring can be included in an AC and DC distribution box?", "Options include Class 0.2S or 0.5S AC energy metering and DC shunt-based current monitoring, communicating over isolated RS485 Modbus RTU. Define the required signals and register interface early so they match the plant SCADA or data logger.")
    ]
  ),
  "/products/low-voltage-panel/": product(
    "Custom LT Panel Manufacturer",
    "Custom low-voltage panels up to 6300 A combining PCC, MCC, APFC and AMF sections in one switchboard built to your single-line diagram.",
    "A low-voltage power panel is a custom switchboard that can combine PCC incomers, MCC motor feeders, APFC capacitor stages and AMF changeover in one line-up. Power Metal Works engineers it to the project single-line diagram, up to 6300 A, for industrial, infrastructure and commercial installations.",
    [
      faq("Can PCC, MCC and APFC sections share one low-voltage switchboard?", "Yes. The panel can integrate incoming protection, motor starters, capacitor stages and changeover in one multi-cubicle assembly built to a single single-line diagram. This reduces interconnections between separate boards, though space, heat and maintenance access should be reviewed for the combined layout."),
      faq("What should be sent with a custom LT panel enquiry?", "Send the single-line diagram, connected load schedule, prospective fault level, ambient and site conditions, cable entry direction, preferred switchgear brands and required internal separation form. These determine busbar rating, cubicle arrangement, enclosure protection and ventilation for the assembly."),
      faq("Which voltage and fault ratings apply to the low-voltage panels?", "The published ratings are 415 V or 690 V AC at 50 or 60 Hz, insulation voltage 1000 V, main busbars from 100 A to 6300 A and short-time withstand up to 65 kA for 1 second with 143 kA peak.")
    ]
  ),
  "/products/main-lt-panel/": product(
    "Main LT Panel Manufacturer",
    "Main LT panels from 800 A to 6300 A with draw-out ACBs and multi-run R/Y/B busbars for receiving power from the transformer secondary.",
    "A main LT panel is the first low-voltage switchboard after the transformer secondary. It receives incoming power, protects it with air circuit breakers and distributes it to downstream PCC, MCC and APFC panels. Power Metal Works builds it from 800 A to 6300 A for plants, substations and campuses.",
    [
      faq("Can the main LT panel use aluminium busbars instead of copper?", "Yes. The busbar configuration is multi-run electrolytic copper or E91E aluminium, colour-coded R, Y and B. Aluminium needs a larger cross-section than copper for the same current, so the choice affects panel size and joint design."),
      faq("How is a main LT panel arranged for inspection and maintenance?", "Removable bolted covers and louvered plates give front access for thermal imaging and joint torque checks. Form 4b metallic dividers separate the incomer breakers, main busbar trunk and rear cable chambers, with Form 3b available where the project single-line diagram calls for it."),
      faq("What is the short-circuit rating of the main LT panel?", "The published short-time withstand is 50 kA to 65 kA rms for 1 second, with insulating busbar supports bracing against the mechanical forces of a fault. Choose the rating from the transformer size, impedance and number of transformers that can run in parallel.")
    ]
  ),
  "/products/bus-duct/": product(
    "LT Bus Duct Manufacturer",
    "Metal-enclosed LT bus ducts from 800 A to 6300 A in copper or aluminium, linking transformers and DG sets to main switchboards.",
    "A bus duct is a metal-enclosed busbar system that carries high current between a transformer or DG set and an LT switchboard, replacing multiple parallel cable runs. Power Metal Works supplies straight lengths, bends and flexible terminal links from 800 A to 6300 A for indoor and outdoor routes.",
    [
      faq("When should a bus duct be used instead of cables?", "A bus duct suits high-current links where many parallel cables would crowd trenches or complicate termination, such as transformer or DG set connections to a main panel. Compare route length, bends, space and installation time, then size either option for current, voltage drop and fault level."),
      faq("How does the bus duct handle transformer vibration and expansion?", "Laminated or braided flexible copper links connect the rigid trunking to transformer bushings and breaker terminals. They absorb thermal expansion and vibration that would otherwise stress the joints. Terminal drawings for the transformer and panel are needed to set the link positions."),
      faq("What site information is needed to design a bus duct run?", "Provide the current rating, fault level, conductor preference, neutral size, indoor or outdoor exposure, and dimensioned drawings showing both terminations, bends, level changes and wall openings. Sections are factory fabricated, so accurate site measurements avoid rework during erection.")
    ]
  ),
  "/products/lt-distribution-box/": product(
    "LT Distribution Box Manufacturer",
    "Wall-mounted LT distribution boxes with rotary isolator, R/Y/B busbars and 100 A HRC fuse ways, rated 100 A, 160 A or 250 A.",
    "An LT distribution box is a compact wall-mounted enclosure that isolates a three-phase incoming supply and splits it into fuse-protected outgoing circuits. Power Metal Works fits a rotary isolator, colour-coded busbars and HRC fuse carriers for workshops, pump houses, commercial service shafts and temporary site power.",
    [
      faq("How many outgoing ways does the LT distribution box have?", "The standard arrangement is six ways with 100 A HRC fuse carriers, and custom layouts from four to twelve ways are available. Incoming and busbar ratings are 100 A, 160 A or 250 A, so check the total connected demand before choosing."),
      faq("Why does the LT distribution box use HRC fuses?", "HRC cartridge fuses interrupt high fault currents quickly in a small space and limit the energy passed downstream. The published breaking capacity is up to 50 kA or 80 kA depending on the fuse selected. Replace a blown fuse with the same type and rating."),
      faq("Where are cables terminated in the LT distribution box?", "Cables enter through rectangular gland cutouts with covers at the bottom. Phase connections are made at the isolator and fuse carriers, and a separate insulated neutral link bar and earthing studs support three-phase, four-wire termination inside the wall-mounted steel cabinet.")
    ]
  ),
  "/products/mini-pillar/": product(
    "Mini Pillar Manufacturer",
    "Outdoor LT mini pillars rated 250 A, 400 A or 630 A with R/Y/B and neutral busbars, rain canopy and raised cable plinth.",
    "A mini pillar is an outdoor low-voltage cabinet that receives an underground feeder and distributes it to several outgoing cables through busbars and fuses. Power Metal Works builds weatherproof pillars with a sloped canopy and raised plinth for utility networks, townships, industrial estates and streetlighting.",
    [
      faq("What current ratings are offered for mini pillars?", "Published busbar ratings are 250 A, 400 A and 630 A, on a 415 V or 440 V three-phase four-wire system, with 25 kA or 35 kA short-time withstand for 1 second. Choose by feeder demand and the fault level at the installation point."),
      faq("How is a mini pillar protected from rain and ground moisture?", "A sloped overhanging roof and gasketed double doors give IP54 or IP55 outdoor protection. The louvered steel plinth raises live parts above ground moisture, and removable gland plates separate the underground cable entry from the busbar compartment above."),
      faq("How are cables connected inside a mini pillar?", "Armoured underground cables come up through the plinth and pass through perforated, pre-punched steel gland plates. They terminate on fuse carriers and drilled busbar positions for incoming and outgoing circuits, with padlockable front doors giving access for lugging and fuse replacement.")
    ]
  ),
  "/products/pdb-panel/": product(
    "PDB Panel Manufacturer",
    "Floor-standing PDB panels from 400 A to 3200 A with rotary MCCB feeders, individual bay meters and bottom busbar chamber.",
    "A PDB (power distribution board) panel is a floor-standing multi-compartment board that distributes low-voltage power to separate metered feeders. Each outgoing bay has a door-interlocked rotary MCCB and its own digital meter. It is used in production halls, commercial towers, textile and food plants, and warehouses.",
    [
      faq("Does each PDB outgoing feeder have its own meter?", "Yes. Each outgoing compartment door carries a compact digital panel meter alongside the rotary MCCB handle, so current, voltage and feeder status can be read bay by bay. This helps maintenance teams locate overloaded or idle circuits without opening the compartment."),
      faq("How can a PDB panel be mounted over a cable trench?", "It is offered on a welded sheet-metal plinth or on an elevated ISMC steel channel frame matched to the trench height. The bottom busbar chamber and removable covers give access for glanding, and cable entry can be from the bottom or top."),
      faq("Which feeder sizes fit a PDB panel?", "Outgoing feeders range from 32 A to 630 A, supplied from main busbars rated 400 A to 3200 A. Internal separation is available as Form 3b, 4a or 4b, so state the required form with the feeder schedule.")
    ]
  ),
  "/products/plc-panel/": product(
    "PLC Control Panel Manufacturer",
    "PLC control panels with CPU and I/O racks, 24 V DC supply, interface relays and ferruled terminals for industrial automation.",
    "A PLC panel is a control cabinet housing a programmable logic controller, its input and output modules, 24 V DC power supply, relays and field terminals. It automates machine and process sequences in applications such as assembly lines, water treatment, batching, conveyors and HVAC plant control.",
    [
      faq("Which PLC brands can be built into the control panel?", "Panels are engineered around the specified platform, including Mitsubishi MELSEC, Siemens S7, Schneider Modicon, Allen-Bradley or Delta. Name the preferred brand, I/O count and spare capacity in the enquiry so the rack, power supply and terminals are sized correctly."),
      faq("Why does a PLC panel use interface relays?", "Plug-in interface relays and contactors sit between PLC outputs and field devices. They let low-power outputs switch actuators and coils without carrying the load current, provide isolation from field wiring and allow a failed relay to be replaced without changing a PLC module."),
      faq("How is wiring identified inside the PLC panel?", "Conductors run in slotted PVC ducts and end at colour-coded DIN-rail terminals with printed ferrules. Power, digital, analogue and RS485 communication cores are separated into identified terminal rows, which shortens fault tracing during commissioning and later maintenance.")
    ]
  )
};

const article = (title, metaDescription, answer, takeaways, relatedProducts, extraSections = []) =>
  ({ metaTitle: `${title} | Power Metal Works`, metaDescription, answer, takeaways, extraSections, relatedProducts });

const MCC = "/products/mcc-panels-manufacturer/";
const PCC = "/products/power-control-centre/";
const APFC = "/products/apfc-panel/";
const AMF = "/products/automatic-mains-failure-panel/";
const VFD = "/products/variable-frequency-drive-panels/";
const SOLAR = "/products/solar-power-panel/";
const DBOX = "/products/distribution-box/";
const LV = "/products/low-voltage-panel/";
const MAINLT = "/products/main-lt-panel/";

export const articleContent = {
  "/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/": article(
    "MCC Panel Types, Functions and Uses",
    "What a motor control centre does, how fixed and withdrawable feeders differ, which starter types to use and where MCC panels are applied.",
    "An MCC panel is an assembly that groups motor feeders, each with switching, control and protection matched to its motor. Feeders may be fixed or withdrawable and use DOL, star-delta, soft starter or drive control. MCCs are used wherever many motors run, including process plants and utilities.",
    ["An MCC centralises motor switching, control and protection.", "Fixed or withdrawable feeders are chosen by maintenance and continuity needs.", "Starter type depends on starting current limits and whether speed control is needed.", "Protection must be coordinated with the motor and upstream network."],
    [MCC, VFD, PCC],
    [
      ["Which starter type suits each motor?", "Direct-on-line starting is simple and economical where the supply and driven equipment can tolerate the starting current and torque. Star-delta reduces both, but suits only motors wound for it and loads that can start lightly. A soft starter ramps voltage for gentler acceleration and stopping. A variable frequency drive is appropriate when the process needs adjustable speed, not merely a softer start. Review motor data, load torque, starts per hour and permitted voltage dip before assigning a starter to each feeder."],
      ["What information is needed to specify an MCC?", "Prepare a motor list showing rating, voltage, full-load current, duty, starter type and whether each motor is working or standby. Add the prospective fault level at the incomer, control supply voltage, interlocks, signals to the control system and required form of internal separation. Site temperature, dust, moisture, cable entry and room dimensions affect the enclosure and layout. State how much spare capacity and how many spare compartments are wanted, so that later additions do not require major modification."]
    ]
  ),
  "/electrical-panel/how-to-choose-the-right-lt-panels-for-your-industrial-facility/": article(
    "How to Choose LT Panels",
    "Select industrial LT panels by load, fault level, site conditions, internal separation, service access and testing documents.",
    "Choose an LT panel from the electrical data first: connected load and demand, source arrangement, prospective fault level and expected growth. Then match enclosure protection, cable entry and internal separation to the site and maintenance practice. Confirm the applicable standards, test evidence and documentation before placing the order.",
    ["Fix load, source arrangement and fault level before comparing panels.", "Match the enclosure to temperature, dust, moisture and available space.", "Specify separation, isolation and access around how the plant is maintained.", "Ask for test evidence that applies to the offered assembly."],
    [MAINLT, LV, PCC],
    [
      ["How is the busbar and incomer rating decided?", "Start from the maximum demand rather than the sum of all nameplate ratings, applying diversity that reflects how the plant actually operates. Include expected expansion and consider ambient temperature and enclosure ventilation, since both influence the current an assembly can carry continuously. The short-circuit rating must be at least equal to the prospective fault current at the point of installation, which depends on transformer rating, impedance, cable length and any sources that can operate in parallel."],
      ["Which form of internal separation do you need?", "Internal separation in IEC 61439-2 describes how busbars, functional units and terminals for external conductors are divided by barriers or partitions. Higher forms can reduce exposure to adjacent live parts and help confine disturbances, but they need more space, material and attention to ventilation. Decide from who will work on the board, whether neighbouring circuits stay energised during work and how critical continuity is. Write the required form into the specification instead of assuming a default."],
      ["What should you check before ordering?", "Request general arrangement and single-line drawings for approval, a bill of material with device ratings, and a statement of how design verification is covered. Agree which routine tests will be performed, whether you will witness them and which reports, manuals and wiring diagrams will be handed over. Check that any type test or verification report refers to a construction and rating relevant to your panel. Also agree delivery milestones and who is responsible for transport, installation and commissioning."]
    ]
  ),
  "/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/": article(
    "Choosing Electrical Panels for Solar",
    "How EPCs and developers can specify solar electrical panels: DC and AC protection, fault levels, site exposure, monitoring and handover.",
    "Choose electrical panels for a solar project from its single-line diagram, inverter data, string plan and cable schedule. Check DC and AC ratings, fault levels, protection coordination and surge protection separately. Then match enclosures to site exposure, and define monitoring signals, labelling, test documents and commissioning responsibilities before procurement.",
    ["Engineer from the single-line diagram, inverter data and string plan.", "Treat DC and AC protection as separate design checks.", "Specify enclosure protection for actual sunlight, heat, dust and water exposure.", "Define monitoring interfaces and handover documents early."],
    [SOLAR, DBOX, LV],
    [
      ["What is the difference between the DC and AC side?", "The DC side runs from the modules to the inverter input. It carries current whenever modules are illuminated, and a DC arc has no natural current zero, so devices must be rated for DC at the maximum system voltage and correct polarity arrangement. The AC side runs from the inverter output to the transformer or grid connection, where the transformer and grid usually set the fault level. Never assume an AC device rating applies to DC service."],
      ["Which documents should an EPC ask the panel supplier for?", "Ask for the single-line diagram, general arrangement and wiring drawings, terminal schedule, device data sheets and a list of signals with communication details. Request routine test records and, where design verification or type testing is claimed, the report identifying the tested rating and construction. Agree drawing approval dates and inspection points in the purchase order, because late changes to cable entry or device selection commonly affect delivery. Name one contact on each side for technical queries and revisions."]
    ]
  ),
  "/electrical-panel/7-common-mistakes-epcs-make-while-specifying-electrical-panels-for-solar-projects/": article(
    "7 Solar Panel Specification Mistakes",
    "Seven gaps EPCs should close when specifying solar electrical panels, from fault levels and site conditions to monitoring and timing.",
    "The seven common mistakes are treating panels as commodities, comparing only purchase price, underestimating fault levels, ignoring site conditions, overlooking maintenance access, leaving monitoring interfaces unclear and coordinating too late. Each can be addressed by sharing complete project data with the panel engineering team before procurement begins.",
    ["Specify the panel as part of the electrical system, not a commodity.", "Compare lifecycle requirements, not only purchase price.", "Verify fault level, site conditions and maintenance access.", "Settle monitoring interfaces and drawings before procurement deadlines."],
    [SOLAR, DBOX],
    [
      ["How can an EPC check a specification before release?", "Review it against the current single-line diagram, inverter data sheet and cable schedule. Confirm that every device has a stated voltage, current, breaking capacity and pole arrangement, and that enclosure protection, material, mounting and cable entry are defined. Check that the signal list matches the monitoring system and that test, documentation and spare requirements are written down. A short joint review with the panel supplier usually exposes assumptions that neither side had stated."],
      ["What should be done when project inputs change late?", "Treat a change of inverter, string arrangement, transformer or cable size as a change to the panel design. Recheck current ratings, fault level, protection settings, terminal capacity, gland plate layout and thermal loading. Issue revised drawings with a clear revision number and obtain approval before manufacturing continues. Recording who approved each change protects both schedule and accountability, and avoids discovering a mismatch during installation or commissioning at site. Keep the as-built drawings updated for the operations team."]
    ]
  ),
  "/electrical-panel/electrical-panel-manufacturer-in-india/": article(
    "How to Choose a Panel Manufacturer",
    "Compare electrical panel manufacturers on relevant experience, engineering range, quality process, testing evidence and project support.",
    "Select a panel manufacturer by checking experience with your voltage level and environment, engineering capability for your panel types, a documented quality process, test evidence that matches the offered ratings and clear delivery support. Ask each bidder for the same information so that offers can be compared fairly.",
    ["Look for experience relevant to your voltage, loads and environment.", "Check that test reports match the rating and construction offered.", "Compare quality records and inspection points, not only price.", "Agree approvals, milestones and after-sales responsibilities in writing."],
    [LV, PCC, MCC],
    [
      ["How do you verify a manufacturer's test claims?", "Ask for the report itself, not a summary or logo. Check the laboratory, report number, standard and clauses, date, rated voltage and current, short-circuit value and a description of the tested assembly. A report for one construction or rating does not automatically cover a different panel. For certifications such as ISO 9001, confirm the certificate number, scope, issuing body and validity dates, and note that a management system certificate is not a product test."],
      ["What should a factory visit cover?", "Follow the path of an order: drawing approval, sheet-metal work, surface treatment, busbar processing, assembly, wiring and routine testing. Look at how joints are torqued and marked, how components are checked on receipt and how nonconformities are recorded. Ask to see test equipment calibration records and a sample handover file, including drawings, routine test results and operating instructions. Speaking with the engineers who will handle your project often reveals more than a presentation does."],
      ["Which commercial points should be fixed before ordering?", "Define the scope of supply, component makes, drawing approval period, inspection and testing stages, packing, transport, erection support, commissioning assistance, warranty terms and spare parts. Make clear how design changes are priced and how they affect delivery. Identify who obtains client or consultant approvals and how long each review is expected to take. A clear written scope reduces disputes and helps the manufacturer plan material procurement for the components with the longest lead times."]
    ]
  ),
  "/electrical-panel/how-apfc-panels-eliminate-power-factor-penalties/": article(
    "APFC Panels and Power Factor Penalty",
    "How APFC panels switch capacitor stages to raise power factor, why detuned reactors matter and what to specify when ordering one.",
    "APFC panels avoid low power factor penalties by connecting capacitors that supply reactive current close to inductive loads. A controller switches stages as demand changes, holding power factor near its target so less reactive power is drawn from the utility. Actual savings depend on the tariff and load profile.",
    ["Inductive loads draw reactive current that lowers power factor.", "A controller switches capacitor stages to follow the load.", "Detuned reactors help where harmonics are present.", "Size the panel from measured data and the utility tariff."],
    [APFC, PCC, VFD]
  ),
  "/electrical-panel/amf-panels-automatic-mains-failure-backup-power-explained/": article(
    "How AMF Panels Work",
    "How an AMF panel detects mains failure, starts the diesel generator, transfers load safely and returns to mains with a cool-down run.",
    "An AMF panel monitors the mains supply and, when it falls outside set limits, starts the standby generator. Once the generator reaches rated voltage and frequency, the panel disconnects mains and connects the generator through interlocked devices. When mains returns and stays stable, it transfers back and cools the engine.",
    ["The controller monitors voltage, phase condition and frequency.", "Load transfers only after the generator output is healthy.", "Interlocks prevent mains and generator being connected together.", "Return to mains is delayed until supply is stable."],
    [AMF, MAINLT]
  ),
  "/electrical-panel/vfd-panels-hvac-pumping-systems-energy-savings/": article(
    "VFD Panels for HVAC and Pump Savings",
    "How VFD panels cut pump and fan energy use, limit starting current, manage harmonics and keep critical loads running through bypass.",
    "VFD panels save energy on centrifugal pumps and fans by reducing motor speed when full flow is not needed. Because shaft power varies roughly with the cube of speed, modest speed reductions can lower consumption considerably. Actual savings depend on the system curve, static head and operating hours.",
    ["Centrifugal loads offer the largest speed-control savings.", "Static head reduces the savings predicted by the affinity laws.", "Controlled ramping limits starting current and mechanical stress.", "Specify cable length, bypass, filtering and communication requirements."],
    [VFD, MCC]
  ),
  "/electrical-panel/solar-dc-string-combiner-box-dcdb-solar-bop-protection/": article(
    "Solar String Combiner Box and DCDB",
    "How string combiner boxes and DC distribution boards protect solar arrays with string fuses, surge arresters and DC isolation.",
    "String combiner boxes and DCDBs protect a solar array in stages. The combiner box fuses individual strings, adds surge protection and provides DC isolation before joining them into one feed. The DCDB then consolidates several feeds, protects them with DC-rated breakers and provides a final isolation point before the inverter.",
    ["Combiner boxes provide string-level fusing and isolation.", "DC surge protective devices divert transient overvoltages to earth.", "DCDB breakers and isolators must be rated for DC service.", "Enclosures must suit long-term outdoor exposure and condensation."],
    [DBOX, SOLAR]
  ),
  "/electrical-panel/pcc-lv-panels-industrial-power-distribution-backbone/": article(
    "PCC and LV Panels Explained",
    "PCC and LV panel basics: ACB incomers, busbar short-circuit withstand, Form 3b versus Form 4b and zone selective interlocking.",
    "A PCC panel is the main low-voltage switchboard that receives transformer or generator power and protects the outgoing feeders. An LV panel is the broader custom assembly, which can combine PCC, motor control, capacitor and changeover sections. Together they form the main distribution backbone of an industrial plant.",
    ["PCC incomers usually use draw-out air circuit breakers.", "Busbars need both thermal rating and short-circuit strength.", "Form 4b separates terminals more completely than Form 3b.", "Zone selective interlocking shortens fault clearance while retaining selectivity."],
    [PCC, LV, MCC]
  ),
  "/electrical-panel/solar-string-monitoring-smb-real-time-telemetry-performance-ratio/": article(
    "Solar String Monitoring and PR",
    "How string monitoring boxes use Hall-effect sensors and RS485 Modbus to find weak strings, blown fuses, shading and soiling.",
    "Real-time telemetry raises performance ratio indirectly, by showing which strings are underperforming so crews can fix faults sooner. String current data can reveal blown fuses, open circuits, shading or soiling that inverter totals may hide. The gain depends on how quickly the operations team acts on alarms.",
    ["Monitoring locates underperforming strings that inverter totals can hide.", "Hall-effect sensors measure current without a series resistance.", "RS485 Modbus data feeds the plant SCADA system.", "Energy is recovered only when alarms lead to field action."],
    [DBOX, SOLAR]
  )
};

const page = (metaTitle, metaDescription) => ({ metaTitle, metaDescription });

export const staticContent = {
  "/": page("LT Panel Manufacturer | Power Metal Works", "Low-voltage switchgear, PCC, MCC and APFC panels, solar electrical panels and distribution boards built to project single-line diagrams."),
  "/products/": page("Electrical Panel Range | Power Metal Works", "Browse PCC, MCC, APFC, AMF, VFD and PLC panels, bus ducts, solar panels and distribution boxes with ratings and applications."),
  "/about-vanguard-power-systems/": page("About Us | Power Metal Works", "Who Power Metal Works is: design and manufacture of power distribution and control panels, with in-house fabrication and testing."),
  "/electrical-panels-blog/": page("Electrical Panel Blog | Power Metal Works", "Engineering articles on MCC, PCC, APFC, AMF and VFD panels, solar balance of plant and panel selection for EPC and engineering teams."),
  "/contact-us-electrical-panel-manufacturer-in-india/": page("Request a Panel Quote | Power Metal Works", "Send your single-line diagram, load schedule or BOQ to the Power Metal Works sales team for a panel enquiry and technical review."),
  "/manufacturing-and-capabilities/": page("Manufacturing and Testing | Power Metal Works", "In-house CNC punching, bending, copper busbar processing, powder coating and electrical testing for switchgear panel assemblies."),
  "/careers/": page("Careers | Power Metal Works", "Read about the values and the electrical engineering, manufacturing and renewable energy work described by Power Metal Works."),
  "/faqs/": page("Electrical Panel FAQs | Power Metal Works", "Answers on choosing a panel maker, IEC 61439, Form 4b, ACDB and DCDB, APFC panels and preparing a technical quotation enquiry."),
  "/category/electrical-panel/": page("Electrical Panel Guides | Power Metal Works", "Guides to MCC, PCC, LT, APFC, AMF and VFD panels covering functions, ratings, protection and selection for industrial sites."),
  "/category/manufacturer/": page("Manufacturer Selection | Power Metal Works", "What to ask an electrical panel manufacturer about experience, engineering, quality checks, testing evidence and project support."),
  "/category/tips/": page("Panel Selection Tips | Power Metal Works", "Practical tips for specifying industrial and solar electrical panels, covering project data, site conditions and serviceability.")
};

const form3b4b = {
  caption: "Form 3b compared with Form 4b (IEC 61439-2)",
  columns: ["Feature", "Form 3b", "Form 4b"],
  rows: [
    ["Busbars separated from functional units", "Yes", "Yes"],
    ["Functional units separated from one another", "Yes", "Yes"],
    ["Terminals for external conductors separated from busbars", "Yes", "Yes"],
    ["Location of terminals relative to their functional unit", "Not in the same compartment as the busbars", "In individual, separate, enclosed spaces or compartments, not in the same compartment as the associated unit"],
    ["Terminals of different units separated from one another", "Not required", "Yes"],
    ["Typical space requirement", "Lower", "Higher"]
  ]
};

const pccMcc = {
  caption: "PCC panel compared with MCC panel",
  columns: ["Aspect", "PCC panel", "MCC panel"],
  rows: [
    ["Primary role", "Receives and distributes bulk low-voltage power", "Controls and protects motor feeders"],
    ["Position in the system", "After the transformer or generator", "Downstream, usually fed from a PCC"],
    ["Typical devices", "Air circuit breakers and large MCCBs", "Motor starters, soft starters, drives, MCCBs and motor relays"],
    ["Published main busbar rating", "800 A to 6300 A", "Up to 3200 A"],
    ["Published short-time withstand", "65 kA for 1 s", "50 kA for 1 s"]
  ]
};

const acdbDcdb = {
  caption: "ACDB compared with DCDB in a solar plant",
  columns: ["Aspect", "ACDB", "DCDB"],
  rows: [
    ["Position", "After the inverter output", "Before the inverter input"],
    ["Function", "Combines inverter AC outputs", "Combines DC array or combiner box feeds"],
    ["Published voltage rating", "415 V, 690 V or 800 V AC", "1000 V or 1500 V DC"],
    ["Published current rating", "100 A to 2500 A", "100 A to 1600 A"],
    ["Switching and protection", "AC-rated ACBs or MCCBs", "DC-rated MCCBs or isolators"],
    ["Surge protection", "Type 2 AC SPD", "Type 1+2 DC SPD"]
  ]
};

export const comparisonTables = {
  [PCC]: [pccMcc],
  [MCC]: [pccMcc],
  "/electrical-panel/pcc-lv-panels-industrial-power-distribution-backbone/": [form3b4b],
  [DBOX]: [acdbDcdb],
  "/electrical-panel/choosing-the-right-electrical-panels-for-solar-projects-what-every-epc-and-developer-should-know/": [acdbDcdb]
};
