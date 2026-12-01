const PUBLIC_ORIGIN = (process.env.PUBLIC_ORIGIN || "").replace(/\/$/, "");

const productData = [
  {
    path: "/products/mcc-panels-manufacturer/", title: "Motor control centre panels", shortTitle: "MCC panels", family: "Low-voltage power", mark: "MCC",
    images: ["/IMG/MCC-Panel.png"],
    summary: "Centralized motor control switchboards with Form 4B compartmentalization, Type 2 starter coordination per IEC 60947-4-1, and intelligent iMCC telemetry.",
    overview: [
      "Power Metal Works motor control centre (MCC) panels provide centralized, compartmentalized motor management, operational control, and electrical protection across heavy industrial continuous-process facilities. Fully engineered and design-verified in compliance with IEC 61439-1 & 2 standards and IS/IEC 60947-4-1, each assembly houses dedicated functional starter feeders—including Direct-On-Line (DOL), Star-Delta, Soft Starter, and Variable Frequency Drive (VFD) modules—arranged in withdrawable or fixed chassis within Form 3b or Form 4b enclosures.",
      "Engineered with 99.9% IACS high-conductivity electrolytic copper busbars braced for short-circuit ratings up to 50 kA / 1s (50 kA rms for 1 second), our MCC panels eliminate cascading fault propagation and ensure maximum personnel safety per IEC TR 61641 internal arc guidelines. Intelligent MCC (iMCC) architecture incorporates microprocessor-based motor protection relays (MPRs) and native industrial fieldbuses (Modbus RTU, Profinet, EtherNet/IP) for real-time thermal capacity tracking, predictive diagnostic alarms, and seamless DCS integration."
    ],
    features: [
      "Form 4B compartmental segregation: Continuous grounded metallic barriers segregate busbars, individual functional starter units, and cable termination spaces per IEC 61439-2, isolating potential internal arc faults.",
      "Type 2 starter coordination: Tested per IEC 60947-4-1 to guarantee that contactors and overload relays withstand prospective short circuits without contact welding or dielectric degradation.",
      "3-position withdrawable draw-out chassis: Modular starter drawers feature positive mechanical latching for Connected, Test, and Disconnected positions with auto-closing safety shutters over busbar stabs.",
      "Comprehensive numerical motor protection: Integrates microprocessor motor protection relays (MPRs) providing thermal overload, stall/locked rotor, phase loss/reversal, undercurrent, and earth leakage protection.",
      "Intelligent iMCC communication: RS485 Modbus RTU, Profinet, and EtherNet/IP connectivity streams phase currents, running hours, thermal capacity, and trip forensics directly to plant SCADA/DCS.",
      "Thermostatically controlled ventilation: Aerodynamically engineered louvers with washable IP54 dust filters and forced-air exhaust blowers ensure internal drawer temperatures remain within IEC rise limits."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IEC 60947-4-1, IEC TR 61641, IS 8623, CPRI Tested"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 50 Hz (Insulation rated up to 690 V AC)"],
      ["Rated Insulation Voltage (Ui)", "1000 V AC / 8 kV Impulse Withstand (Uimp)"],
      ["Rated Current Capacity (In)", "Up to 3200 A (Main Busbars) / Feeders up to 800 A"],
      ["Short-Circuit Withstand (Icw)", "50 kA / 1s (50 kA rms for 1 second) / 105 kA Peak"],
      ["Form of Internal Separation", "Form 4b (Form 3b optional per IEC 61439-2 Clause 8.10)"],
      ["Degree of Ingress Protection", "IP42 / IP54 (Indoor Industrial / Dust-Protected)"],
      ["Starter Execution Topologies", "Direct-On-Line (DOL), Star-Delta, Soft Starter, Variable Frequency Drive (VFD)"],
      ["Busbar System", "99.9% IACS Electrolytic Copper (E91E), Heat-Shrink Sleeved, Tin/Silver Plated"],
      ["Enclosure Framework", "2.0 mm Modular CRCA Steel Framework / 1.6 mm Doors, Powder Coated (RAL 7035)"]
    ],
    applications: [
      "Continuous process plants (chemicals, petrochemicals, pharmaceuticals, food & beverage)",
      "Water treatment & wastewater pumping stations (centrifugal pumps, blowers, mechanical agitators)",
      "Heavy industrial materials handling (conveyors, bucket elevators, automated sorting lines)",
      "Cement, metallurgy, and mining operations (crushers, ball mills, rotary kilns, slurry pumps)",
      "Commercial and industrial centralized HVAC plant rooms (centrifugal chillers, cooling towers)"
    ]
  },
  {
    path: "/products/power-control-centre/", title: "Power control centre panels", shortTitle: "PCC panels", family: "Low-voltage power", mark: "PCC",
    images: ["/IMG/PCC_PANEL.jpeg"],
    summary: "Heavy-duty main low-tension switchboards with draw-out Air Circuit Breakers up to 6300 A and 65 kA fault withstand for primary substation power distribution.",
    overview: [
      "Power Metal Works power control centre (PCC) panels serve as the primary low-tension (LT) switchgear backbone in industrial production complexes, utility substations, and critical infrastructure facilities. Positioned directly on the low-voltage secondary side of distribution transformers or high-capacity captive generator sets, our PCC switchboards manage bulk power intake, bus-coupling, and downstream feeder distribution up to 6300 A.",
      "Engineered in accordance with IEC 61439-1 & 2, IS 8623-1, and IEC 60947-2 standards, each PCC incorporates draw-out 3-pole or 4-pole Air Circuit Breakers (ACBs) with microprocessor-based Electronic Trip Units (ETUs) capable of withstanding short-circuit fault levels up to 65 kA for 1 second (143 kA peak). Featuring 99.9% IACS electrolytic copper busbars braced against dynamic magnetic forces and Form 4B internal compartmental segregation, our PCC switchboards ensure continuous operational uptime, selective fault isolation, and uncompromising operator safety."
    ],
    features: [
      "Draw-out Air Circuit Breaker integration: Houses high-breaking-capacity 3-pole and 4-pole ACBs featuring microprocessor Electronic Trip Units (ETUs) with adjustable LSIG protection curves.",
      "Zone Selective Interlocking (ZSI): Built-in ZSI logic between main incomers and bus couplers ensures instantaneous localized fault tripping without sacrificing upstream coordination delays.",
      "Form 4B compartmental isolation: Continuous grounded steel barriers isolate busbar chambers, breaker compartments, and outgoing cable alleys, preventing internal arc migration.",
      "Electrolytic copper busbar system: Continuous current carrying up to 6300 A with electro-tinned contact joints and SMC/DMC busbar supports braced for 143 kA peak dynamic forces.",
      "Class 0.2S / 0.5S digital metering & telemetry: True-RMS multi-function meters record energy consumption, individual harmonics (up to 31st order), and stream Modbus/Ethernet SCADA telemetry.",
      "Motorized transfer & bus-tie automation: Auto Transfer Schemes (ATS) with electrical and mechanical interlocks manage dual-transformer or grid-to-captive generation synchronization."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IS 8623-1, IEC 60947-2, CPRI / ERDA Tested"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 4-Wire · 50 Hz (Insulation rated up to 690 V AC)"],
      ["Rated Insulation Voltage (Ui)", "1000 V AC / 8 kV Impulse Withstand (Uimp)"],
      ["Rated Current Rating (In)", "800 A to 6300 A (Main Horizontal & Vertical Busbars)"],
      ["Short-Circuit Withstand (Icw)", "65 kA rms for 1 second / 143 kA Peak"],
      ["Form of Internal Separation", "Form 4b (Form 3b optional per IEC 61439-2 Clause 8.10)"],
      ["Degree of Ingress Protection", "IP54 / IP55 (Indoor Enclosed Industrial Gasketed Construction)"],
      ["Main Switching Devices", "Draw-out 3P/4P Air Circuit Breakers (ACB) & High-Capacity Motorized MCCBs"],
      ["Busbar System", "Tin/Silver-Plated Electrolytic Copper (E91E / 99.9% IACS), Heat-Shrink Sleeved"],
      ["Enclosure Construction", "2.0 mm CRCA Doors & Covers / 2.5 mm Load-Bearing Structure, Powder Coated (RAL 7032/7035)"]
    ],
    applications: [
      "Heavy industrial plants (steel fabrication, automotive assembly, chemical processing, refineries)",
      "Utility distribution substation main low-tension (LT) switchboard galleries",
      "Mission-critical infrastructure (hospitals, airport terminals, metro rail stations, sea ports)",
      "High-density IT data centres and hyperscale computing electrical substations",
      "Utility-scale solar photovoltaic central inverter transformer substation yards"
    ]
  },
  {
    path: "/products/automatic-mains-failure-panel/", title: "Automatic mains failure panel", shortTitle: "AMF panel", family: "Low-voltage power", mark: "AMF",
    images: ["/IMG/AMF_PANEL.jpg", "/IMG/PRODUCT_AMF_ATS_PANEL.jpg"],
    summary: "Intelligent auto-changeover switchboards with Class PC/CB transfer switching and dual interlocks for fail-safe grid-to-generator backup power transfer.",
    overview: [
      "Power Metal Works automatic mains failure (AMF) panels provide automated, uninterrupted backup power management by continuously monitoring utility grid voltage, frequency, and phase sequence, immediately transferring critical facility loads to standby diesel generator (DG) sets during grid failure. Engineered to IEC 61439-1 & 2 and IEC 60947-6-1 (Transfer Switching Equipment) standards, our panels initiate automated multi-attempt engine cranking upon detecting undervoltage, overvoltage, phase loss, or brownout conditions.",
      "Equipped with Class PC or Class CB transfer switches and dual-layer electrical and mechanical walking-beam interlocks between contactors or motorized circuit breakers, the system strictly prevents unsynchronized parallel connection or accidental back-feeding into the utility grid. Upon grid restoration and stabilization, the panel executes an automated re-transfer to mains power and runs the generator through a timed, unloaded cool-down cycle, preserving equipment life and ensuring continuous facility uptime."
    ],
    features: [
      "Class PC / Class CB transfer switching: Built per IEC 60947-6-1 utilizing high-speed motorized changeover switches, motorized MCCBs, or draw-out ACBs with arc-extinguishing chutes.",
      "Dual mechanical and electrical interlocking: Physical walking-beam or tie-rod interlocks coupled with auxiliary contactor coil electrical interlocks prevent simultaneous closure under any fault condition.",
      "Microprocessor-based AMF controller: Continuously samples true-RMS 3-phase grid parameters, DG voltage/frequency, battery voltage, and running hours with customizable changeover timing delays.",
      "Automated engine crank management: 3-attempt crank cycling with sensor feedback for lube oil pressure, high coolant temperature, overspeed, and low fuel level trip alarms.",
      "Automatic float/boost SMPS battery charger: Integrated multi-stage switch-mode battery charger (12 V / 24 V DC) maintains engine starter battery banks in fully conditioned readiness.",
      "SCADA & Building Management (BMS) integration: Isolated RS485 Modbus RTU / Ethernet interfaces stream mains availability, DG electrical telemetry, and event trip logs to facility control systems."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IEC 60947-6-1 (Transfer Switching Equipment), IS/IEC 60947-2"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 4-Wire · 50 Hz (230 V Single-Phase Configurations Available)"],
      ["Rated Current Capacity", "63 A to 2000 A (Dual Contactor / Motorized Breaker Topologies)"],
      ["Short-Circuit Breaking Capacity", "35 kA to 50 kA rms for 1 second"],
      ["Transfer Time / Changeover Delay", "Programmable 3 to 15 Seconds Post-Stabilization (Load Interruption < 100 ms for PC Class)"],
      ["Interlocking Architecture", "Simultaneous Physical Mechanical Walking-Beam Interlock & Electrical Coil Interlock"],
      ["Degree of Ingress Protection", "IP54 (Indoor Floor-Standing) / IP65 (Outdoor Canopy Enclosure)"],
      ["Auxiliary DC Power Circuit", "12 V / 24 V DC with Automatic Float/Boost SMPS Battery Charger"],
      ["Instrumentation & Display", "True-RMS Voltage, Current, Frequency, Run-Hour, PF, and 250-Event Log Memory"],
      ["Enclosure Construction", "1.6 mm / 2.0 mm CRCA Steel with Polyurethane Continuous Gasket Seal (RAL 7035)"]
    ],
    applications: [
      "Hospitals, trauma surgical centres, and life-support emergency power circuits",
      "Telecommunication data switching centres, cellular hubs, and enterprise server rooms",
      "Continuous chemical processing plants, cleanrooms, and automated batching operations",
      "High-rise commercial towers, shopping malls, and institutional campuses",
      "Decentralized solar-diesel hybrid microgrids and captive power infrastructure"
    ]
  },
  {
    path: "/products/automatic-power-factor-correction/", title: "Automatic power factor correction panels", shortTitle: "APFC panels", family: "Low-voltage power", mark: "APFC",
    images: ["/IMG/APFC_PANEL.png"],
    summary: "Microprocessor-staged capacitor banks with 7% or 14% detuned harmonic filtering reactors that maintain power factor near unity without harmonic resonance.",
    overview: [
      "Power Metal Works automatic power factor correction (APFC) panels provide automated, dynamic reactive power compensation to maintain electrical system power factor consistently between 0.98 and 0.99 lag. In industrial installations where inductive electrical machinery—such as induction motors, transformers, and arc welding equipment—causes lagging reactive power (kVAR), our APFC panels eliminate low power factor utility billing surcharges, minimize apparent power (kVA) demand charges, and reduce line I²R distribution losses.",
      "Engineered in compliance with IEC 61439-1 & 2, IEC 61921 (Power Capacitors), and IEC 60831-1 & 2, our panels incorporate copper-wound series detuned reactors (7% or 14%) paired with heavy-duty self-healing capacitors rated for 440 V to 525 V to withstand reactor voltage boost ($V_c = U_e / [1 - p]$). This detuned architecture shifts the resonant frequency below the 5th harmonic (189 Hz), preventing destructive harmonic resonance, capacitor overheating, and premature component degradation."
    ],
    features: [
      "7% (189 Hz) & 14% (134 Hz) copper detuned reactors: Low-loss series reactors suppress harmonic amplification and prevent resonance between capacitors and supply transformers.",
      "Higher voltage-rated capacitors (440 V to 525 V): Heavy-duty capacitors withstand the operational voltage rise generated by the series reactor on standard 415 V supply networks.",
      "Microprocessor APFC controller: Real-time digital sensing of reactive current deficiency engages circular or intelligent step staging, equalizing operating hours across capacitor banks.",
      "Capacitor-duty switching with inrush damping: Contactors equipped with early-make auxiliary contacts and damping resistors or zero-cross thyristor modules (RTPFC) eliminate switching surges.",
      "Self-healing dry metallized polypropylene (MKP) capacitors: Non-toxic dry-resin or nitrogen gas-filled capacitors feature internal overpressure tear-off disconnectors for burst protection.",
      "Thermal reactor probe protection: Series reactors feature embedded thermal trip probes (120°C / 130°C NC contacts) wired into the step control circuit to prevent thermal runaway."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IEC 61921 (Power Capacitor Banks), IEC 60831-1/2, IEC 60076-6 (Reactors)"],
      ["Rated System Voltage & Frequency", "415 V AC · 3-Phase · 50 Hz (Capacitors Rated 440 V / 480 V / 525 V AC)"],
      ["Reactive Power Capacity", "50 kVAr to 1000 kVAr (Standard Modular Staged Cubicles)"],
      ["Detuning Factors Available", "7% (Tuning Frequency 189 Hz, p=0.07) or 14% (Tuning Frequency 134 Hz, p=0.14)"],
      ["Controller Architecture", "Microprocessor 8, 12, or 16-Stage APFC Controller with THD-V and THD-I Sensing"],
      ["Switching Technology", "Capacitor-Duty Contactors with Inrush Resistors or Solid-State Thyristor Modules (RTPFC)"],
      ["Target Power Factor Range", "0.98 Lagging to Unity (1.00) Programmable"],
      ["Ingress Protection (IP Rating)", "IP42 / IP54 with Thermostatically Controlled Forced-Air Exhaust Cooling"],
      ["Discharge Resistor Safety", "Integrated Resistors Discharging Terminal Voltage to < 50 V within 60 Seconds (IEC 60831-1)"],
      ["Short-Circuit Withstand", "35 kA to 50 kA rms Coordinated with Incomer MCCB & HRC Step Back-up Fuses"]
    ],
    applications: [
      "Automotive, textile, and discrete manufacturing plants with cyclic motor loading",
      "Plastic injection molding, stamping presses, and metal extrusion industrial facilities",
      "Commercial office complexes, IT tech parks, and hospitals targeting maximum demand reduction",
      "Steel rolling mills, foundries, and arc welding operations requiring rapid thyristor (RTPFC) compensation",
      "Bulk industrial HT/LT consumers subject to strict DISCOM power factor billing tariffs"
    ]
  },
  {
    path: "/products/variable-frequency-drive-panels/", title: "Variable frequency drive panels", shortTitle: "VFD panels", family: "Low-voltage power", mark: "VFD",
    images: ["/IMG/PRODUCT_VFD_OUTER.jpg", "/IMG/PRODUCT_VFD_DISPLAY_WINDOW.jpg", "/IMG/PRODUCT_VFD_INNER_DRIVES.jpg", "/IMG/VFD_panel.jpg"],
    summary: "Precision motor speed control enclosures with integrated AC line chokes, motor-side dV/dt filters, and bypass circuitry for dynamic industrial process loads.",
    overview: [
      "Power Metal Works variable frequency drive (VFD) panels deliver high-precision AC induction motor speed control, soft ramp-up acceleration, and substantial energy savings across demanding process industries, centrifugal pumps, and mechanical blowers. By modulating motor operating frequency and voltage directly to real-time process demand, our VFD panels reduce mechanical fatigue on drive couplings and gearboxes while reducing electrical starting peak currents by up to 80%.",
      "Engineered in compliance with IEC 61439-1 & 2, IEC 61800-2, IEC 61800-3 (EMC), and IEC 61800-5-1 standards, our panels incorporate 3% to 5% AC input line chokes and RFI filters to mitigate harmonic distortion, as well as motor-side dV/dt filters to protect motor winding insulation on extended cable runs. For continuous-process applications, panels feature mechanically and electrically interlocked bypass contactors (DOL or Star-Delta) to ensure uninterrupted plant operation during drive servicing."
    ],
    features: [
      "Integrated AC input line chokes (reactors): 3% or 5% impedance line reactors mitigate 5th and 7th harmonics, suppress supply line transients, and protect drive input rectifiers.",
      "Motor-side dV/dt output filtering: Protects motor winding insulation and bearings against high-frequency voltage reflection spikes on motor feeder cable runs exceeding 50 to 100 meters.",
      "Dual-mode bypass contactor scheme: Mechanically and electrically interlocked bypass starters (DOL or Star-Delta) allow direct-on-line operation during drive inspection or maintenance.",
      "Active thermal airflow ducting: Segregated drive heatsink cooling channels, washable IP54 intake air filters, and thermostatically controlled exhaust fans prevent semiconductor thermal tripping.",
      "Comprehensive motor & drive protection: Protects against thermal motor overload, output short-circuits, earth faults, phase asymmetry, DC bus overvoltage, and drive overtemperature.",
      "Door-mounted graphic HMI & fieldbus connectivity: IP65 operator keypad display with native RS485 Modbus RTU, Profinet, Profibus DP, or EtherNet/IP for DCS/SCADA automation."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IEC 61800-2 (Ratings), IEC 61800-3 (EMC C2/C3), IEC 61800-5-1"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 50/60 Hz (Systems available up to 690 V AC)"],
      ["Motor Power Range", "0.75 kW to 500 kW (Standard Variable Torque & Heavy-Duty Constant Torque Profiles)"],
      ["Harmonic Mitigation", "3% / 5% AC Line Choke, DC Link Reactor, Optional Passive Harmonic Filter"],
      ["Motor Output Protection", "Built-in dV/dt Filter or Sine-Wave Filter for Long Motor Feeder Cables (> 50 m)"],
      ["Bypass Architecture", "Interlocked Direct-On-Line (DOL) or Star-Delta Bypass Contactor Scheme"],
      ["Degree of Ingress Protection", "IP42 / IP54 / IP55 (Indoor Substation / Dusty / Industrial Environments)"],
      ["Control & Communications", "Door Keypad/HMI, 4-20mA / 0-10V Analog I/O, Modbus RTU, Profinet, EtherNet/IP"],
      ["Overload Capability", "Heavy Duty: 150% for 60 Seconds / Normal Duty: 110% for 60 Seconds"],
      ["Short-Circuit Coordination", "Up to 50 kA Coordinated with Fast-Acting Semiconductor Fuses / Incomer MCCB"]
    ],
    applications: [
      "Industrial water supply pumps, high-pressure booster systems, and wastewater aeration blowers",
      "HVAC air handling units (AHUs), centrifugal chillers, and induced-draft cooling towers",
      "Heavy material handling systems (bulk conveyors, bucket elevators, overhead cranes)",
      "Chemical and pharmaceutical process machinery (mixers, agitators, extruders, centrifuges)",
      "Cement, metallurgy, and mining process equipment (crushers, slurry pumps, ID/FD furnace fans)"
    ]
  },
  {
    path: "/products/string-combiner-box/", title: "String combiner box", shortTitle: "String combiner box", family: "Solar electrical", mark: "SCB",
    images: ["/IMG/SCB_PANEL.jpg"],
    summary: "Weatherproof 1500 V DC photovoltaic combiner enclosures bundling solar array strings with Class gPV fuse protection, Type 1+2 surge suppression, and Class II insulation.",
    overview: [
      "Power Metal Works string combiner boxes (SCB) consolidate multiple high-voltage direct-current (DC) photovoltaic (PV) module strings into centralized, protected DC output feeds routed to utility solar central inverters. Engineered to withstand aggressive outdoor environmental conditions at operating voltages up to 1500 V DC, our SCB assemblies provide vital string-level overcurrent protection, transient surge suppression, and localized maintenance disconnection.",
      "Built in compliance with IEC 61439-2 (Annex DD/EE for PV Assemblies), IEC 62109-1, and IEC 60269-6, each string input is protected on both positive and negative poles by finger-safe touch-proof fuse holders and 1500 V DC gPV cartridge fuses. Heavy-duty Type 1+2 DC surge protection devices (SPDs) protect internal electronics against direct and indirect lightning surges, while UV-resistant IP65/IP66 glass-reinforced polyester (FRP) enclosures with hydrophobic pressure equalization valves eliminate condensation during diurnal temperature cycling."
    ],
    features: [
      "1500 V DC utility-grade architecture: Engineered specifically for high-voltage utility solar farms, minimizing balance-of-plant cabling costs and transmission line losses.",
      "Dual-pole Class gPV fuse protection: Touch-safe fuse holders with 15 A to 32 A 1500 V DC gPV cartridge fuses on both positive and negative poles per IEC 60269-6.",
      "High-capacity DC load-break disconnect switch: Heavy-duty rotary switch disconnector rated up to 500 A at 1500 V DC under DC-PV2 utilization category with padlockable handle.",
      "Type 1+2 DC surge protection: Certified to IEC 61643-31 with high-energy MOV technology, thermal disconnection flags, and remote alarm signaling contacts.",
      "Class II double-insulated weatherproof enclosure: IP65 / IP66 and IK09 impact-resistant UV-stabilized polycarbonate or glass-reinforced polyester (FRP).",
      "Hydrophobic pressure equalization breather valve: Integrated membrane vent equalizes internal pressure and prevents condensation buildup under extreme thermal cycling."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-2 (Annex DD/EE), IEC 62109-1, IEC 60269-6 (gPV), IEC 61643-31 (SPDs), IEC 60947-3"],
      ["Maximum System Voltage (Voc)", "Up to 1500 V DC (1000 V DC configurations available)"],
      ["Number of String Inputs", "8, 12, 16, 24, or 32 String Inputs (Configurable)"],
      ["String Fuse Rating", "15 A to 32 A · 1500 V DC · 10x85 mm or 14x85 mm Class gPV Fuses"],
      ["Main DC Disconnector Switch", "Rotary Load-Break Switch 250 A to 630 A · 1500 V DC (Category DC-PV2)"],
      ["Surge Protective Device (SPD)", "Type 1+2 or Type 2 DC SPD · Up to 1500 V DC · Imax 40 kA (IEC 61643-31)"],
      ["Protection Class & Ingress", "Protection Class II (Double Insulated) · IP65 / IP66 Weatherproof · IK09 / IK10"],
      ["Enclosure Material Options", "UV-Resistant Glass-Reinforced Polyester (FRP), Polycarbonate, or Powder-Coated SS304"],
      ["Terminations", "Tool-Free Sunclix / MC4 Connectors or Cable Glands (Input) / High-Current Lugs (Output)"],
      ["Operating Ambient Temperature", "-25 °C to +60 °C with Hydrophobic Pressure Equalization Breather Valve"]
    ],
    applications: [
      "Utility-scale ground-mounted solar photovoltaic power generation plants",
      "Commercial and industrial (C&I) multi-megawatt rooftop solar arrays",
      "Single-axis and dual-axis solar tracking decentralized array architectures",
      "Floating solar photovoltaic (FPV) projects requiring sealed IP66 corrosion protection",
      "High-power bifacial solar module installations handling elevated string currents"
    ]
  },
  {
    path: "/products/string-monitoring-box-manufacturer-in-india/", title: "String monitoring box", shortTitle: "String monitoring box", family: "Solar electrical", mark: "SMB",
    images: ["/IMG/SMB_PANEL.jpg"],
    summary: "Smart 1500 V DC solar combiner enclosures with non-intrusive Hall-effect current sensors and isolated RS485 Modbus telemetry for string-level SCADA diagnostics.",
    overview: [
      "Power Metal Works string monitoring boxes (SMB) integrate complete 1500 V DC photovoltaic string protection with high-precision, real-time string electrical telemetry. Equipped with non-intrusive Hall-effect current transducers on every individual PV string channel, our SMBs measure string currents, DC busbar voltage, enclosure internal temperature, SPD health status, and DC disconnector position with Class 0.5% measurement accuracy.",
      "This granular telemetry is transmitted via a 2.5 kV galvanically isolated RS485 Modbus RTU interface directly to plant SCADA systems and solar dataloggers, enabling operations and maintenance (O&M) teams to immediately identify underperforming strings, module microcracks, array shading, soiling, and blown fuses. Powered by an integrated wide-input DC/DC converter operating directly from the PV array (300 V to 1500 V DC), our SMBs optimize plant Performance Ratio (PR) and maximize asset yield."
    ],
    features: [
      "Non-intrusive Hall-effect current sensing: High-accuracy (Class 0.5%) Hall transducers provide galvanic isolation and generate zero thermal power dissipation inside the combiner box.",
      "Comprehensive telemetry acquisition: Continuously measures string currents (I1 to In), array bus voltage, internal enclosure temperature, and SPD health contact state.",
      "Optically isolated RS485 Modbus RTU: 2.5 kV galvanically isolated RS485 port eliminates ground-loop interference across long field communication distances to SCADA dataloggers.",
      "Automated string fault diagnostics: Immediately flags underperforming strings, module mismatch, diode failure, soiling, shading, and blown fuses to plant control rooms.",
      "Autonomous internal power supply: Operates directly from the 300 V to 1500 V DC PV string busbar via an integrated wide-input DC/DC power supply module.",
      "Complete 1500 V DC protection suite: Integrates finger-safe gPV fuses on positive and negative poles, 1500 V DC load-break switch, and Type 1+2 DC SPDs in an IP65/IP66 enclosure."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-2, IEC 62109-1, IEC 61010-1 (Measurement Safety), IEC 61326-1 (EMC)"],
      ["Maximum System Voltage (Voc)", "Up to 1500 V DC (1000 V DC configurations available)"],
      ["Monitoring Channels", "8, 12, 16, 24, or 32 String Current Channels + Bus Voltage + Temperature"],
      ["Measurement Accuracy", "Class 0.5% (Current Transducers) / Class 0.5% (Bus Voltage)"],
      ["Communication Protocol", "RS485 Modbus RTU (Half-Duplex, 2.5 kV Galvanic Isolation, 9600 to 115200 bps)"],
      ["Internal Auxiliary Power", "Wide-Range Self-Powered DC/DC Converter (300 V to 1500 V DC)"],
      ["Overcurrent Protection", "15 A to 32 A 1500 V DC Class gPV Fuses on Positive & Negative Poles"],
      ["Enclosure Ingress & Impact", "IP65 / IP66 Outdoor Weatherproof · IK08 / IK10 Impact Resistant · UV-Stabilized FRP"],
      ["Surge Protection (SPD)", "Type 1+2 or Type 2 DC SPD · 1500 V DC with Digital Auxiliary Health Contact"],
      ["Operating Ambient Temperature", "-25 °C to +65 °C with Pressure Equalizing Breather Valve"]
    ],
    applications: [
      "Utility-scale IPP solar projects with centralized SCADA monitoring & yield analytics",
      "Performance-monitored commercial and industrial (C&I) rooftop solar plants",
      "High-efficiency bifacial and TOPCon solar module installations with tracking systems",
      "Solar power plants requiring automated O&M predictive fault diagnostics",
      "Large-scale solar assets operating under strict availability and performance ratio guarantees"
    ]
  },
  {
    path: "/products/disconnect-box/", title: "Disconnect box", shortTitle: "Disconnect box", family: "Distribution and protection", mark: "ISO",
    images: ["/IMG/DISCONNECT_BOX.jpg"],
    summary: "Padlockable heavy-duty rotary isolation switchgear providing safe, visible circuit disconnection with AC-23A and DC-PV2 ratings for maintenance lockout.",
    overview: [
      "Power Metal Works disconnect boxes (safety isolator switches) deliver dependable, visible physical circuit isolation for industrial machinery, solar photovoltaic arrays, and critical electrical distribution systems. Engineered in accordance with IEC 60947-1 & 3 and IS/IEC 60947-3 standards, these enclosures feature high-endurance rotary switch mechanisms rated for AC-23A (heavy inductive motor load switching) and DC-21B / DC-PV2 (photovoltaic DC load breaking) up to 1500 V DC and 1000 V AC.",
      "Featuring door-interlocked padlockable handles in the OFF position, our disconnect boxes guarantee that maintenance crews can safely lock out equipment in strict compliance with OSHA 1910.147 Lockout/Tagout (LOTO) protocols to prevent accidental re-energization during servicing. Built in compact powder-coated CRCA, UV-stabilized polycarbonate, or stainless steel enclosures rated up to IP65/IP66, Power Metal Works disconnect switches provide fail-safe isolation in demanding environments."
    ],
    features: [
      "Triple-padlock LOTO compliance: Ergonomic rotary handle allows up to 3 padlocks in the OFF position, strictly preventing unauthorized or accidental power restoration per OSHA 1910.147.",
      "Positive break contact indication: Direct mechanical coupling ensures the external handle position unequivocally reflects the actual open state of internal contacts per IEC 60947-3.",
      "Door mechanical safety interlock: Enclosure door cannot be opened while switch is ON, and switch cannot be turned ON with door open; includes defeater screw for authorized inspection.",
      "Severe-duty utilization categories: Certified for AC-23A (frequent motor load breaking) and DC-PV2 (frequent high-voltage DC solar string isolation under load).",
      "High short-circuit withstand: Rated short-time withstand current (Icw) up to 25 kA / 1s with conditional short-circuit breaking capacity up to 50 kA with upstream fuse coordination.",
      "Integrated early-break auxiliary contacts: Built-in 1NO+1NC auxiliary contacts signal remote control systems or trip upstream breakers prior to main power pole separation."
    ],
    specs: [
      ["Standard Compliance", "IEC 60947-1, IEC 60947-3, IS/IEC 60947-3, CE / RoHS Certified"],
      ["Rated Operational Voltage (Ue)", "Up to 1000 V AC (50/60 Hz) / Up to 1500 V DC"],
      ["Rated Operational Current (Ie)", "32 A to 800 A (Standard Frame Sizes: 32A, 63A, 100A, 160A, 250A, 400A, 630A, 800A)"],
      ["Utilization Categories", "AC-23A (Frequent Motor Load Switching) / DC-PV2 / DC-21B (Photovoltaic)"],
      ["Short-Circuit Withstand (Icw)", "Up to 25 kA rms for 1 second / Conditional Peak up to 50 kA"],
      ["Pole Configurations", "3-Pole, 4-Pole (AC) / 2-Pole, 4-Pole (DC Bi-directional)"],
      ["Lockout / Tagout (LOTO)", "Padlockable Handle in OFF Position (Accommodates 3 Padlocks with 6-8mm Shanks)"],
      ["Degree of Ingress Protection", "IP65 / IP66 (Waterproof & Dust-Tight Gasketed Seal)"],
      ["Enclosure Material Options", "UV-Resistant Polycarbonate, 1.6 mm Powder-Coated CRCA Steel, or SS316 Stainless Steel"],
      ["Mechanical Interlock Features", "Internal Door Defeater with Forced Disconnection Safety Mechanism"]
    ],
    applications: [
      "Solar PV central and string inverter DC & AC isolation points",
      "Industrial machinery and production conveyor localized safety lockout points",
      "HVAC chillers, cooling towers, and rooftop fan motor disconnects",
      "Hazardous industrial maintenance zones requiring strict OSHA LOTO compliance",
      "Battery energy storage system (BESS) DC feeder isolation"
    ]
  },
  {
    path: "/products/dc-distribution-board/", title: "DC distribution board", shortTitle: "DC distribution board", family: "Distribution and protection", mark: "DC",
    images: ["/IMG/DCDB_PANEL.jpg"],
    summary: "High-capacity DC power collection switchboards with 1500 V DC MCCB protection, Type 1+2 surge suppression, and positive/negative polarity segregation for solar farms.",
    overview: [
      "Power Metal Works DC distribution boards (DCDB) provide centralized DC power consolidation, string isolation, and heavy-duty overcurrent protection between multiple string combiner boxes and central solar inverters or battery energy storage systems (BESS). Operating at voltages up to 1500 V DC with current capacities up to 1600 A, our DCDB assemblies house high-breaking-capacity DC Molded Case Circuit Breakers (MCCBs) or load-break switch disconnectors capable of extinguishing high-energy DC arcs.",
      "Built in strict accordance with IEC 61439-1 & 2, IEC 60947-2 (Annex P for DC circuit breakers), IEC 61643-31, and MNRE technical guidelines, our DCDBs feature complete physical segregation between positive and negative poles to prevent phase-to-phase DC flashovers. Equipped with Type 1+2 DC surge protection devices (SPDs), tin-plated electrolytic copper busbars, and robust outdoor weatherproof canopy enclosures, Power Metal Works DCDB panels ensure maximum power collection efficiency, personnel safety, and long-term asset protection for large-scale renewable projects."
    ],
    features: [
      "High-breaking-capacity 1500 V DC MCCBs: Equipped with certified DC circuit breakers featuring magnetic blowout coils and arc chutes to interrupt prospective DC short-circuits safely.",
      "Polarity segregation & flashover prevention: Positive and negative busbars and terminations are segregated by continuous insulating barriers to prevent phase-to-phase DC flashovers.",
      "Type 1+2 high-energy DC surge protection: Certified to IEC 61643-31, diverting lightning transients and high-voltage grid reflections away from sensitive inverter inputs.",
      "Tin-plated electrolytic copper busbars: High-conductivity copper busbars with heat-shrinkable insulation sleeves engineered for low thermal rise and minimal electrical resistance.",
      "Outdoor canopy weatherproof enclosure: Fabricated from 2.0 mm CRCA or stainless steel with sloped protective canopy, continuous polyurethane gaskets, and IP65 protection.",
      "Telemetry and monitoring readiness: Provision for shunt current measurement and potential-free contacts for remote breaker trip status and SPD health alerting."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1 & 2, IEC 60947-2 (Annex P for DC Breakers), IEC 61643-31 (DC SPDs), MNRE Guidelines"],
      ["Rated Operational Voltage (Ue)", "Up to 1500 V DC (1000 V DC configurations available)"],
      ["Rated Current Capacity (In)", "100 A to 1600 A DC (Main Busbars)"],
      ["Short-Circuit Breaking Capacity (Icu)", "25 kA to 50 kA DC at 1500 V DC"],
      ["Incomer / Feeder Switchgear", "1500 V DC MCCBs / High-Capacity Switch Disconnectors with Arc Blowout Chutes"],
      ["Surge Protective Device (SPD)", "Type 1+2 DC Surge Arrester (Imax 50 kA / Up < 4.5 kV, IEC 61643-31)"],
      ["Busbar System", "Tin-Plated Electrolytic Grade Copper (E91E / 99.9% IACS), Heat-Shrink Insulated"],
      ["Degree of Ingress Protection", "IP54 (Indoor Substation) / IP65 (Outdoor Canopy Enclosure)"],
      ["Enclosure Material & Coating", "2.0 mm CRCA Sheet Steel, 7-Tank Pre-Treatment, UV-Resistant Powder Coating (RAL 7035)"],
      ["Grounding Architecture", "Dual Earth Studs with Internal Copper Grounding Bus Linked to Plant Grid"]
    ],
    applications: [
      "Utility-scale ground-mounted solar PV central inverter stations",
      "Battery Energy Storage Systems (BESS) DC power collection and dispatch",
      "Industrial DC microgrids and captive DC distribution networks",
      "Electric vehicle (EV) megawatt charging substation DC busboards",
      "Telecom central power plants and DC traction substation distribution"
    ]
  },
  {
    path: "/products/ac-distribution-board/", title: "AC distribution board", shortTitle: "AC distribution board", family: "Distribution and protection", mark: "AC",
    images: ["/IMG/ACC_PANEL.png"],
    summary: "Multi-inverter AC power collection switchboards with MCCB/ACB protection, Class 0.2S revenue metering, and surge suppression for 415 V, 690 V, and 800 V solar substations.",
    overview: [
      "Power Metal Works AC distribution boards (ACDB) consolidate three-phase low-voltage alternating current output feeds from multiple string solar inverters or decentralized generation units, routing bulk power safely to step-up transformer yards or internal load centres. Engineered in accordance with IEC 61439-1 & 2 standards for voltages up to 1000 V AC and currents up to 2500 A, our ACDB panels incorporate high-breaking-capacity MCCBs or ACBs with microprocessor trip units for overcurrent, short-circuit, and anti-islanding protection.",
      "Designed to support modern high-efficiency 800 V AC utility string inverter architectures as well as standard 415 V and 690 V commercial installations, each panel features Class 0.2S / 0.5S digital energy metering for DISCOM audit compliance, Type 2 surge protective devices, and insulated electrolytic copper busbars. Power Metal Works ACDB panels guarantee optimal power dispatch, low transmission losses, and robust operational reliability in outdoor and substation environments."
    ],
    features: [
      "Multi-inverter input consolidation: Groups decentralized string inverter AC outputs (415V, 690V, or 800V AC) into a coordinated transformer evacuation feed.",
      "800 V AC rated switchgear capability: Engineered for modern utility string inverters operating at 800 V AC, reducing cable sizes and transmission losses.",
      "Class 0.2S / 0.5S digital energy metering: Multi-function energy meters monitor kWh yield, active/reactive power, harmonics (THD), and provide RS485 Modbus telemetry for utility audits.",
      "Anti-islanding trip coordination: Incomer and feeder breakers equipped with shunt trips and under-voltage releases interfacing with grid protection relays.",
      "Type 2 AC surge protection: Certified to IEC 61643-11 with high-discharge MOVs, thermal disconnectors, and remote health signaling.",
      "Weatherproof outdoor canopy construction: Built with 2.0 mm CRCA steel, sun canopy, lift-off hinges, and IP65 polyurethane continuous foam gaskets for outdoor yard mounting."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IS/IEC 60947-2, IEC 61643-11 (AC SPDs), IS 8623"],
      ["Rated Operational Voltage (Ue)", "415 V / 690 V / 800 V AC · 3-Phase · 50/60 Hz (Rated Insulation Ui 1000 V AC)"],
      ["Rated Current Capacity (In)", "100 A to 2500 A (Main Horizontal Busbars)"],
      ["Short-Circuit Withstand (Icw)", "Up to 50 kA rms for 1 second / 105 kA Peak"],
      ["Incomer & Outgoing Switchgear", "Microprocessor MCCBs or Air Circuit Breakers (ACB) with Shunt Trip & Auxiliary Contacts"],
      ["Surge Protection (SPD)", "Type 2 AC Surge Protective Device · In 20 kA / Imax 40 kA per Phase (IEC 61643-11)"],
      ["Energy & Power Quality Metering", "Class 0.2S / Class 0.5S Multifunction Meter with RS485 Modbus RTU"],
      ["Degree of Ingress Protection", "IP54 (Indoor Inverter Room) / IP65 Weatherproof (Outdoor Transformer Yard)"],
      ["Busbar System", "Electrolytic Grade Copper (99.9% IACS), Color-Coded Heat-Shrink Sleeved, Phase Isolated"],
      ["Enclosure Construction", "2.0 mm CRCA Steel with 7-Tank Pre-Treatment & Powder Coating (RAL 7035 / RAL 7032)"]
    ],
    applications: [
      "Commercial and industrial (C&I) rooftop solar multi-inverter installations",
      "Utility-scale solar farms utilizing decentralized 800V AC string inverters",
      "Solar power evacuation balance-of-plant (BOP) transformer yards",
      "Captive cogeneration and diesel-solar hybrid distribution switchboards",
      "Institutional and infrastructure low-voltage AC collection grids"
    ]
  },
  {
    path: "/products/low-voltage-panel/", title: "Low-voltage power panels", shortTitle: "Low voltage panels", family: "Low-voltage power", mark: "LV",
    images: ["/IMG/LV_PANEL.png"],
    summary: "Custom-engineered switchgear assemblies unifying PCC, MCC, and APFC sections up to 6300 A with full IEC 61439 design verification per project single-line diagrams.",
    overview: [
      "Power Metal Works low-voltage (LV) power panels and switchgear assemblies represent fully custom-engineered power distribution solutions built to project-specific single-line diagrams (SLD). Unifying main power control (PCC), motor management (MCC), reactive power correction (APFC), and automated backup changeover (AMF) into integrated multi-cubicle switchboards, our LV panels serve as the primary electrical nerve centre for heavy industrial plants, utility substations, and infrastructure projects.",
      "Manufactured and design-verified in strict compliance with IEC 61439-1 & 2 and IS 8623 standards, each assembly undergoes extensive routine and type verification tests—including temperature rise limits (Clause 10.10), dielectric withstand (Clause 10.9), and short-circuit withstand (Clause 10.11) up to 65 kA / 1s. Featuring Form 3b and Form 4b internal compartmental separation and premium copper busbars, Power Metal Works LV panels deliver optimal efficiency, operational safety, and long-term serviceability."
    ],
    features: [
      "Integrated multi-cubicle switchgear architecture: Combines PCC incomers, MCC motor feeders, APFC capacitor stages, and distribution circuits into a unified switchboard suite.",
      "13 IEC 61439 design verifications: Fully documented verification covering temperature rise limits (Clause 10.10), short-circuit withstand (Clause 10.11), and dielectric properties.",
      "Form 3b / Form 4b internal compartmentalization: Rigid metallic or insulating partitions segregate busbars, functional starter modules, and cable terminations for maximum operator safety.",
      "Type-tested short-circuit withstand: Fully verified design handles prospective short-circuit fault levels up to 65 kA for 1 second (143 kA peak) without structural or electrical deformation.",
      "Electrolytic grade 99.9% IACS copper busbars: Silver/tin-plated contact joints and heat-shrink insulation sleeves engineered to minimize resistance and maintain low operating temperatures.",
      "Smart electrical telemetry & SCADA readiness: Integrated multi-function meters, energy loggers, and smart protection relays transmit complete power telemetry via Modbus/Ethernet."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2 (Design-Verified Assemblies), IS 8623-1, IEC TR 61641, CPRI / ERDA Tested"],
      ["Rated Operational Voltage (Ue)", "415 V / 690 V AC · 3-Phase · 4-Wire · 50/60 Hz"],
      ["Rated Insulation Voltage (Ui)", "1000 V AC / 8 kV Impulse Withstand (Uimp)"],
      ["Rated Current Capacity (In)", "100 A to 6300 A (Main Horizontal & Vertical Busbars)"],
      ["Short-Circuit Withstand (Icw)", "Up to 65 kA rms for 1 second / 143 kA Peak"],
      ["Form of Internal Separation", "Form 3b / Form 4b (IEC 61439-2 Clause 8.10)"],
      ["Degree of Ingress Protection", "IP42 / IP54 / IP55 (Indoor Substation / Heavy Industrial Plant)"],
      ["Main Switchgear Devices", "Air Circuit Breakers (ACB), Molded Case Circuit Breakers (MCCB), Contactors"],
      ["Busbar System", "Electrolytic Copper (99.9% IACS), Flame-Retardant Heat-Shrink Sleeved with SMC/DMC Supports"],
      ["Enclosure Framework", "2.0 mm / 2.5 mm Modular CRCA Steel Framework with Compartmentalized Cable Alleys"]
    ],
    applications: [
      "Heavy industrial process plants (chemicals, pharmaceuticals, fertilizers, steel mills)",
      "Infrastructure developments (airports, railway metro networks, shipping ports, tunnels)",
      "Renewable energy solar and wind substation power evacuation systems",
      "Commercial business districts, corporate IT campuses, and critical data centres",
      "Water supply, sewage pumping stations, and municipal treatment facilities"
    ]
  },
  {
    path: "/products/distribution-panel/", title: "Distribution panel", shortTitle: "Distribution panel", family: "Distribution and protection", mark: "PDB",
    images: ["/IMG/PRODUCT_DISTRIBUTION_PANEL.jpg"],
    summary: "Multi-bay power distribution switchboards with a main Air Circuit Breaker incomer, partitioned cable alleys, and rotary-interlocked MCCB outgoing feeders.",
    overview: [
      "Power Metal Works power distribution panels (PDB) distribute bulk low-voltage AC power from main switchrooms to process floor feeders, sub-distribution boards, and utility load zones across industrial facilities. Each multi-cubicle lineup integrates a heavy-duty Air Circuit Breaker or high-capacity incomer section feeding organized columns of Molded Case Circuit Breaker (MCCB) outgoings.",
      "Engineered to IEC 61439-1 & 2 and IS 8623 standards, assemblies feature rotary padlockable operating handles, continuous grounded partitions separating vertical busbar risers and cable alleys, laminated phase identification labels, and front-accessible louver-ventilated wiring compartments."
    ],
    features: [
      "Multi-bay modular feeder architecture: Combines main incoming ACB bay with high-density vertical columns of fixed and rotary-handle MCCB outgoing feeders.",
      "Door-interlocked rotary operating handles: External rotary handles prevent opening energized feeder compartments while allowing padlock lockout during maintenance.",
      "Segregated busbar and cable alleys: Dedicated vertical cable zones with bolted top gland plates and slotted busbar supports simplify multi-core termination.",
      "Clear circuit identification & hazard marking: Standardized phase coding, engraved feeder legends, and high-visibility electrical hazard decals per plant audit norms.",
      "Electrolytic copper / aluminum busbars: Sized to limit continuous temperature rise within IEC 61439 Cl. 10.10 limits with sleeved phase insulation.",
      "Expandable industrial steel enclosure: Modular CRCA 7-tank treated powder-coated cubicles (RAL 7035) fabricated on CNC turret punch and precision press brakes."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IS 8623-1, IS/IEC 60947-2"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 4-Wire · 50 Hz (Insulation Ui 1000 V AC)"],
      ["Rated Current Capacity (In)", "250 A to 3200 A Main Busbars / 16 A to 800 A Feeders"],
      ["Short-Circuit Withstand (Icw)", "35 kA to 50 kA rms for 1 second"],
      ["Form of Internal Separation", "Form 3b / Form 4b Compartmentalized Feeder Bays"],
      ["Degree of Ingress Protection", "IP42 / IP54 Indoor Industrial Enclosure"],
      ["Incomer & Outgoing Switchgear", "Draw-out / Fixed ACB Incomer with Rotary-Handle MCCB Outgoings"],
      ["Busbar System", "Electrolytic Grade Copper or E91E Aluminum, Heat-Shrink Sleeved"],
      ["Cable Entry Architecture", "Bottom or Top Undrilled Removable 3 mm Gland Plates"],
      ["Surface Finish", "7-Tank Pre-Treated CRCA Steel, Epoxy-Polyester Powder Coated (RAL 7035)"]
    ],
    applications: [
      "Discrete manufacturing shops, CNC machining bays, and automotive assembly floors",
      "Process sub-distribution zones inside chemical, textile, and packaging plants",
      "Warehouse complexes, cold-storage hubs, and logistics distribution facilities",
      "Multi-floor commercial, educational, and institutional utility risers",
      "Auxiliary plant utility feeders for HVAC, compressed air, and lighting sub-mains"
    ]
  },
  {
    path: "/products/main-lt-panel/", title: "Main LT panel", shortTitle: "Main LT panel", family: "Low-voltage power", mark: "MLT",
    images: ["/IMG/PRODUCT_MAIN_LT_OUTER.jpg", "/IMG/PRODUCT_MAIN_LT_INNER.jpg"],
    summary: "High-capacity Main Low-Tension (LT) Air Circuit Breaker switchboard lineups with multi-run R/Y/B busbar risers for transformer secondary distribution.",
    overview: [
      "Power Metal Works Main LT panels are engineered as the primary transformer secondary receiving and bulk bus-distribution switchboards for manufacturing works, solar pooling substations, and commercial complexes. Housing front-accessible draw-out Air Circuit Breakers (ACBs) across dual-tier or multi-cubicle suites, our Main LT lineups manage incoming power, bus-section coupling, and high-current outgoing mains.",
      "Inside every cubicle, multi-parallel electrolytic copper or aluminum R/Y/B busbar stacks rest on high-strength insulating cleats braced against dynamic fault forces. Continuous inter-cubicle busbar alleys, door-mounted microprocessor metering, and Form 4b internal segregation deliver dependable power continuity and safe isolated maintenance."
    ],
    features: [
      "Dual-tier draw-out ACB switchboard bays: Integrates high-breaking-capacity 3P/4P ACBs with digital ammeters, indicator lamps, and door-mounted trip telemetry.",
      "Multi-parallel high-current busbar stacks: Four-bar-per-phase R/Y/B vertical and horizontal busbar risers with uniform spacing for superior skin-effect cooling.",
      "Form 4b internal compartmentalization: Segregated metallic dividers isolate incomer breakers, main horizontal busbar trunks, and rear cable chambers.",
      "Engineered dynamic fault bracing: FRP/SMC insulating supports lock busbars rigidly against short-circuit mechanical stresses up to 65 kA / 1s.",
      "Comprehensive front-access maintenance: Removable bolted mid-covers and ventilated louver plates allow thermal camera inspection and joint torque checks.",
      "Factory-inspected busbar joints: Precision hydraulic punching and calibrated fastener torqueing with witness inspection tags on every chassis."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IS 8623-1, IS/IEC 60947-2"],
      ["Rated Operational Voltage (Ue)", "415 V AC · 3-Phase · 4-Wire · 50 Hz (Insulation Ui 1000 V AC)"],
      ["Rated Current Capacity (In)", "800 A to 6300 A (Multi-Parallel Horizontal & Vertical Busbars)"],
      ["Short-Circuit Withstand (Icw)", "50 kA to 65 kA rms for 1 second"],
      ["Form of Internal Separation", "Form 4b (Form 3b Optional per Project SLD)"],
      ["Degree of Ingress Protection", "IP42 / IP54 Enclosed Louvered Construction"],
      ["Primary Switching Devices", "Draw-Out 3P/4P Microprocessor Air Circuit Breakers (ACB)"],
      ["Busbar Configuration", "Multi-Run Electrolytic Copper or E91E Aluminum, Color-Coded R/Y/B"],
      ["Metering & Indication", "Flush Digital Meters with LED Phase & Breaker Status Lamps"],
      ["Enclosure Construction", "2.0 mm / 2.5 mm CRCA Structural Framework, Powder Coated (RAL 7035)"]
    ],
    applications: [
      "Transformer secondary main LT switchrooms in industrial manufacturing complexes",
      "Multi-transformer dual-incomer and bus-coupler plant power houses",
      "Heavy engineering plants, foundries, and continuous process utilities",
      "Commercial campuses, hospital infrastructure, and captive DG power blocks",
      "Bulk industrial utility feeders feeding downstream PCC, MCC, and APFC bays"
    ]
  },
  {
    path: "/products/solar-power-panel/", title: "Solar power panel", shortTitle: "Solar power panel", family: "Solar electrical", mark: "SPP",
    images: ["/IMG/PRODUCT_SOLAR_POWER_PANEL.jpg"],
    summary: "Heavy-duty 800 V AC / 3600 A to 4000 A Solar LT Power Panels with louvered canopy enclosures and segregated multi-bar risers for utility solar evacuation.",
    overview: [
      "Power Metal Works Solar Power Panels are high-current AC pooling and evacuation switchboards engineered specifically for multi-megawatt 800 V AC and 415 V AC solar PV power plants. Designed to consolidate string inverter outputs cleanly before step-up inverter duty transformers, the multi-cubicle design handles up to 3600 A–4000 A continuous current with generous internal clearances and thermal management.",
      "Validated against IEC 61439-1 & 2 temperature-rise and short-circuit withstand procedures at ERDA Vadodara up to 3600 A / 800 V AC, the enclosure combines weatherproof rain canopies, filtered intake/exhaust louvers, compartmentalized MCCB/ACB feeders, and rigid vertical multi-bar risers engineered for demanding outdoor substation duty."
    ],
    features: [
      "ERDA-verified 800 V AC high-current architecture: Built around IEC 61439-1/2 temperature-rise (Cl. 10.10) and short-circuit (Cl. 10.11) test designs up to 3600 A–4000 A.",
      "Weatherproof canopy & filtered louvers: Double-door construction with sloped overhanging rain canopy, polyurethane gasketing, and baffled ventilation hoods.",
      "Segregated multi-bar busbar chambers: R/Y/B phase busbars mounted on reinforced phenolic/DMC supports with clean feeder tap-off clearances.",
      "Modular outgoing feeder tiers: Houses dedicated 250 A to 630 A rotary MCCB compartments alongside high-current ACB main incomers.",
      "External flanged busduct / cable coupling: Configured for compact rear cable termination or external side/top sandwiched busbar trunking.",
      "Corrosion-protected outdoor coating: 7-tank phosphating pre-treatment and UV-resistant epoxy-polyester powder coating for desert and coastal solar sites."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1 & 2: 2020, ERDA Type-Tested Design (3600 A / 800 V AC Base)"],
      ["Rated Operational Voltage (Ue)", "415 V / 690 V / 800 V AC · 3-Phase · 50 Hz (Ui 1000 V AC)"],
      ["Rated Current Capacity (In)", "1600 A to 4000 A (3600 A ERDA Type-Tested Rating)"],
      ["Incomer / Feeder Layout", "3600 A / 4000 A Incomer with Multiple 250 A – 630 A MCCB Feeders"],
      ["Ventilation & Cooling", "Filtered Enclosure Louvers with Internal Cooling Circulation"],
      ["Degree of Ingress Protection", "IP54 / IP55 Outdoor Substation Canopy Execution"],
      ["Form of Internal Separation", "Compartmentalized Feeder & Busbar Chambers (Form 3b / Form 4b)"],
      ["Busbar System", "Heavy-Duty Horizontal & Vertical Electrolytic Copper / Aluminum Risers"],
      ["Enclosure Construction", "2.0 mm / 2.5 mm CRCA Steel with Welded Rain Hoods & Door Latch Locks"],
      ["Project Traceability", "Factory Serial Plate, Approved SLD Match, and Routine Test Record"]
    ],
    applications: [
      "Utility-scale 800 V AC string-inverter solar PV central pooling blocks",
      "Commercial and industrial megawatt solar generation evacuation switchyards",
      "Solar park transformer LV incomer coupling and AC protection cabins",
      "Hybrid renewable-grid synchronization and solar balance-of-plant substations",
      "High-ambient-temperature open-field photovoltaic installations"
    ]
  },
  {
    path: "/products/thyristor-based-apfc-panel/", title: "Thyristor-based APFC panel", shortTitle: "Thyristor APFC panel", family: "Low-voltage power", mark: "RTPFC",
    images: ["/IMG/PRODUCT_APFC_THYRISTOR_OUTER.jpg", "/IMG/PRODUCT_APFC_THYRISTOR_INNER.jpg"],
    summary: "Real-Time Power Factor Correction (RTPFC) switchboards using solid-state zero-cross Thyristor Switching Modules (TSM) for transient-free dynamic reactive compensation.",
    overview: [
      "Power Metal Works Thyristor-Based APFC Panels (Real-Time Power Factor Correction / RTPFC) replace mechanical electromechanical contactors with solid-state Thyristor Switching Modules (TSM) to switch capacitor banks dynamically within 20 milliseconds at voltage zero-crossing. This eliminates switching inrush currents, prevents contact arcing, and keeps power factor tightly regulated near unity even on rapidly cycling industrial machinery.",
      "Inside the twin-door steel enclosure, a vertical color-coded R/Y/B busbar chamber powered through a padlockable rotary incomer feeds individual MCF-protected TSM thyristor heatsink racks cleanly arranged beside top exhaust cooling, front true-RMS metering, a microprocessor APFC controller, and per-step status indication."
    ],
    features: [
      "Sub-cycle zero-cross thyristor switching: Solid-state TSM modules switch capacitor steps in < 20 ms at zero voltage difference, eliminating switching transients and inrush spikes.",
      "Zero mechanical contactor wear: Maintenance-free semiconductor switching achieves virtually unlimited switching operations across fluctuating weld and press cycles.",
      "Dedicated vertical busbar riser bay: Isolated R/Y/B heat-shrink sleeved vertical busbars feed directly from the rotary main isolator into individual MCB step banks.",
      "Modular TSM heatsink modules: Finned aluminum heatsinks paired with built-in forced cooling fans and thermal protection ensure continuous full-kVAR duty.",
      "Front true-RMS metering & APFC controller: Door-mounted digital voltmeter/power-quality display, R/Y/B lamps, APFC relay, and green step-status buttons.",
      "Individual MCB & semiconductor fuse protection: Every thyristor step branch includes dedicated MCB isolation and coordinated protection."
    ],
    specs: [
      ["Standard Compliance", "IEC 61439-1/2, IEC 61921 (Capacitor Banks), IEC 60831-1/2"],
      ["Rated System Voltage (Ue)", "415 V / 440 V AC · 3-Phase · 50 Hz"],
      ["Switching Architecture", "Solid-State Zero-Cross Thyristor Switching Modules (TSM / RTPFC)"],
      ["Dynamic Response Time", "< 20 ms (1 Cycle) Transient-Free Switching"],
      ["Step Control & Metering", "Microprocessor APFC Controller, True-RMS Digital Meter & Step Lamps"],
      ["Reactive Compensation Range", "50 kVAr to 800 kVAr Modular Staged Switchboards (Custom Banks)"],
      ["Main Isolation & Feeders", "Padlockable Rotary MCCB Incomer + Per-Step MCB Branch Protection"],
      ["Thermal Management", "Extruded Aluminum TSM Heatsinks + Top Louvered Exhaust Hood"],
      ["Degree of Ingress Protection", "IP42 / IP54 Twin-Door CRCA Steel Enclosure"],
      ["Busbar System", "Vertical Electrolytic Copper R/Y/B Insulated Risers with Tap-Off Clamps"]
    ],
    applications: [
      "Spot welding, seam welding, and robotic body-shop automotive assembly lines",
      "Heavy stamping presses, plastic injection molding, and cranes with rapid load steps",
      "Wind/solar hybrid microgrids and facilities sensitive to voltage flicker",
      "Data centres, medical imaging suites, and CNC shops needing transient-free PF correction",
      "High-duty-cycle steel rolling mills, elevators, and batch compressor plants"
    ]
  }
];

const articles = [
  {
    path: "/electrical-panel/understanding-mcc-panels-types-functions-applications-benefits/",
    title: "Understanding MCC panels, types, functions, applications, and benefits",
    description: "A practical introduction to motor control centre panels, their functions, feeder arrangements, protection, and industrial applications.",
    category: "Electrical panels", read: "MCC panels",
    image: "/IMG/MCC-Panel.png",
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
    image: "/IMG/LV_PANEL.png",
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
    image: "/IMG/SCB_PANEL.jpg",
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
    image: "/IMG/DCDB_PANEL.jpg",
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
    image: "/IMG/PCC_PANEL.jpeg",
    excerpt: "Choosing a panel manufacturer affects engineering, safety, delivery coordination, and support. Compare the supplier's capabilities with the needs of your project.",
    sections: [
      ["Review relevant experience", "Look for experience with the voltage levels, loads, operating environment, and industries relevant to the project. Ask how the engineering team handles project-specific requirements."],
      ["Compare product and engineering range", "A suitable manufacturer should be able to discuss the required panel types, drawings, protection approach, and interfaces with the wider electrical system."],
      ["Check quality and testing", "Ask about quality processes, inspection points, routine tests, documentation, and how compliance is demonstrated for the project."],
      ["Discuss delivery and support", "Confirm responsibilities for approvals, manufacturing milestones, installation coordination, handover documents, and after-sales support before placing an order."]
    ]
  },
  {
    path: "/electrical-panel/how-apfc-panels-eliminate-power-factor-penalties/",
    title: "How APFC panels eliminate power factor penalties and reduce electricity bills",
    description: "A technical guide to how automatic power factor correction panels work, how detuned capacitor banks compensate reactive power, and how they reduce DISCOM billing surcharges.",
    category: "Electrical panels", read: "APFC panels",
    image: "/IMG/ARTICLE_APFC.jpg",
    excerpt: "Industrial facilities running induction motors, transformers, and arc welding equipment accumulate lagging reactive power that pushes the power factor well below unity. APFC panels correct this automatically, stage by stage, protecting against utility billing surcharges.",
    sections: [
      ["What causes a low power factor in industrial plants", "Inductive loads — motors, transformers, ballasts, and welding equipment — draw reactive current from the supply network that does no useful work but occupies cable and switchgear capacity. The ratio of real working power (kW) to total apparent power (kVA) is the power factor. When this drops below 0.9, most Indian DISCOMs impose a progressive surcharge on the monthly electricity bill."],
      ["How an APFC panel compensates reactive power", "An APFC panel connects capacitor banks in parallel with the inductive load. Capacitors supply reactive current locally, so it no longer needs to travel from the transformer. A microprocessor APFC controller samples the supply's reactive current demand every few milliseconds and switches capacitor stages in or out to bring the power factor continuously to the set point — typically 0.98 to 0.99 lagging."],
      ["Why detuned reactors are essential", "Plain capacitor banks can amplify existing supply-side harmonics to destructive levels. Power Metal Works APFC panels use 7% (189 Hz) or 14% (134 Hz) copper-wound series detuning reactors. These shift the panel's resonant frequency below the dominant 5th harmonic, preventing amplification and protecting both the capacitors and connected equipment from harmonic overheating."],
      ["Measurable financial and technical benefits", "A well-sized APFC installation eliminates DISCOM low power factor surcharges, reduces apparent power (kVA) demand charges, lowers distribution line losses (I²R), reduces transformer loading and heat, and frees up cable and switchgear capacity. Payback periods at most industrial sites are typically under two years."],
      ["What to specify when ordering an APFC panel", "Define the reactive power compensation required (kVAr), the supply voltage (415 V or 690 V), the maximum harmonic distortion at the point of connection, the required detuning factor, the number of stages, and whether thyristor (RTPFC) switching is needed for rapidly fluctuating loads such as arc furnaces or welding lines."]
    ]
  },
  {
    path: "/electrical-panel/amf-panels-automatic-mains-failure-backup-power-explained/",
    title: "AMF panels explained: how automatic mains failure works in backup power systems",
    description: "A detailed explanation of how automatic mains failure panels detect grid failure, manage diesel generator starting, and transfer loads safely between mains and standby power.",
    category: "Electrical panels", read: "AMF panels",
    image: "/IMG/ARTICLE_AMF.jpg",
    excerpt: "When utility power fails, critical facilities cannot wait for manual intervention. AMF panels monitor grid voltage and frequency continuously and transfer loads to a standby generator within seconds — automatically, safely, and without operator involvement.",
    sections: [
      ["The problem AMF panels solve", "Hospitals, data centres, telecom infrastructure, water treatment plants, and process facilities cannot tolerate extended supply interruptions. When the utility grid fails — due to a fault, overload, or scheduled outage — an AMF panel detects the anomaly within milliseconds and initiates an automatic recovery sequence without requiring a person to be present at the switchboard."],
      ["How the detection and changeover sequence works", "The AMF controller continuously monitors all three phases of the incoming mains supply for undervoltage, overvoltage, phase loss, phase reversal, and frequency deviation. On detecting a condition outside the programmed thresholds, it signals the generator set to start. After the generator reaches rated voltage and frequency, the AMF panel opens the mains contactor or breaker and closes the generator breaker — transferring the load in a controlled sequence with interlocks preventing any simultaneous connection."],
      ["Transfer switch types and interlock systems", "Power Metal Works AMF panels use Class PC (changeover switches that interrupt and reconnect under load) or Class CB (circuit breakers with auxiliary contacts and motorized drives). Dual interlock systems — a physical walking-beam mechanical interlock and an electrical coil interlock — prevent simultaneous closure of both incomers under any fault condition, even if a control circuit component fails."],
      ["Generator engine management and battery charging", "The AMF controller manages 3-attempt crank cycling with configurable dwell periods. It monitors engine health signals — oil pressure, coolant temperature, fuel level, and overspeed — and raises alarms or trips the sequence on any fault. An integrated SMPS battery charger (12 V or 24 V DC) keeps the start battery in float-charged condition so the generator starts reliably when needed."],
      ["Automatic return to mains and cool-down", "When utility supply is restored and stable, the AMF controller waits for a configurable confirmation delay before re-transferring the load back to mains. After the transfer, it runs the generator on no-load for a timed cool-down cycle, protecting the engine from thermal shock before shutdown."]
    ]
  },
  {
    path: "/electrical-panel/vfd-panels-hvac-pumping-systems-energy-savings/",
    title: "VFD panels in industrial HVAC and pumping systems: energy savings and motor protection",
    description: "How variable frequency drive panels reduce energy consumption in centrifugal pump and HVAC fan applications, and what features to specify for industrial reliability.",
    category: "Electrical panels", read: "VFD panels",
    image: "/IMG/ARTICLE_VFD.jpg",
    excerpt: "Centrifugal pumps and fans operating at partial load waste enormous amounts of energy when run at fixed speed. VFD panels modulate motor speed precisely to the process demand, cutting energy consumption by 30–50% in many applications while eliminating mechanical starting stress.",
    sections: [
      ["The energy case for variable speed control", "Centrifugal pumps and fans follow the affinity laws: flow is proportional to speed, pressure is proportional to speed squared, and power is proportional to speed cubed. Reducing a pump's speed from 100% to 80% reduces its power consumption to just 51% of rated. In a facility running large centrifugal chillers, cooling towers, or booster pumps for extended hours, this translates to substantial electricity cost savings that typically recover the VFD investment within two to three years."],
      ["Soft start and reduced mechanical stress", "A direct-on-line motor start draws 6–8 times rated current for several seconds, creating thermal stress in the windings and a mechanical torque spike in the coupling and gearbox. A VFD accelerates the motor along a controlled ramp, limiting starting current to 100–150% of rated. This eliminates belt and coupling fatigue, reduces gearbox wear, and prevents the voltage dip that affects other equipment connected to the same busbar."],
      ["Harmonic mitigation and EMC filtering", "VFD drives generate voltage and current harmonics on the supply network. Power Metal Works VFD panels incorporate 3% or 5% AC input line chokes and RFI filters to reduce harmonic injection to acceptable levels per IEC 61000-3-12. Motor-side dV/dt output filters protect motor winding insulation against voltage reflection spikes on cable runs exceeding 50 metres, which is a common failure mode in large plant rooms."],
      ["Bypass and process continuity", "Critical process loads cannot be stopped for drive servicing. Power Metal Works VFD panels include mechanically and electrically interlocked bypass contactors that allow the motor to run direct-on-line (DOL) while the drive is removed for maintenance. A change-over scheme can be manual or automatic-on-fault, depending on the process criticality."],
      ["What to specify for a VFD panel", "Define the motor rating (kW), supply voltage, load type (variable or constant torque), cable run length to the motor, required bypass arrangement, IP rating of the enclosure, communication protocol (Modbus, Profinet, EtherNet/IP), and whether a door-mounted HMI or remote keypad is needed. For multi-motor VFD panels, define the sequencing logic and any motor selection switching requirements."]
    ]
  },
  {
    path: "/electrical-panel/solar-dc-string-combiner-box-dcdb-solar-bop-protection/",
    title: "DC string combiner boxes and DCDB: how solar BoP electrical systems protect your array",
    description: "A technical overview of string combiner boxes (SCB) and DC distribution boards (DCDB) in utility-scale solar plants, covering protection coordination, surge suppression, and polarity segregation.",
    category: "Solar projects", read: "Solar BoP",
    image: "/IMG/ARTICLE_SOLAR_BOP.jpg",
    excerpt: "Every string of solar modules feeds into a combiner box before reaching the inverter. The quality of protection at this point — fuses, surge arresters, disconnectors — determines whether the array survives a lightning event, a cable fault, or a reverse current condition. Understanding the protection chain is fundamental to specifying reliable solar BoP equipment.",
    sections: [
      ["The role of string combiner boxes in a solar BoP system", "A utility-scale solar plant groups many PV module strings — each typically producing 8–15 A at up to 1500 V DC — and combines them into higher-current feeds for central or string inverters. String combiner boxes (SCBs) perform this aggregation while providing individual string overcurrent protection, transient surge protection, a main DC disconnector, and an enclosure that withstands the outdoor environment for 25 or more years."],
      ["String-level fuse protection and reverse current", "Each string input in a Power Metal Works SCB is protected by a dual-pole 1500 V DC Class gPV fuse (15 A to 32 A, per IEC 60269-6) on both positive and negative poles. These fuses protect against cable insulation faults and reverse current from parallel strings. Touch-safe fuse holders allow safe fuse inspection and replacement without isolating the entire combiner box."],
      ["Type 1+2 DC surge protection — why it matters", "Lightning and switching transients can inject hundreds of kilovolts into exposed DC cabling at solar farms. Type 1+2 DC surge protection devices (SPDs), certified to IEC 61643-31, divert these surges to earth before they reach the inverter's sensitive semiconductor circuits. Power Metal Works SCBs use high-energy MOV-based SPDs with thermal disconnection flags and remote alarm contacts, so a triggered SPD is immediately flagged to the plant SCADA system."],
      ["DC distribution boards — the next stage", "Between multiple SCBs and the central inverter sits the DCDB. Its role is to consolidate higher-current feeds, provide main DC circuit breaker (MCCB) protection with arc-blowout capability, and provide a final isolation point before the inverter. Power Metal Works DCDBs feature complete polarity segregation — separate red (+) and black (−) busbars with insulating barriers — to prevent phase-to-phase DC flashovers, which can sustain self-feeding DC arcs that are significantly harder to extinguish than AC arcs."],
      ["Enclosure and environmental specification", "Solar BoP equipment is permanently installed outdoors in fields, deserts, and coastal environments. Power Metal Works SCBs use IP65/IP66-rated UV-stabilized FRP or polycarbonate enclosures with hydrophobic pressure equalization breather valves. These prevent condensation from diurnal temperature cycling, which is one of the most common root causes of insulation degradation and ground faults in solar BoP electrical equipment."]
    ]
  },
  {
    path: "/electrical-panel/pcc-lv-panels-industrial-power-distribution-backbone/",
    title: "Understanding PCC and LV panels: the backbone of industrial power distribution",
    description: "A practical guide to power control centre and low-voltage panel architecture, busbar sizing, ACB selection, and form of segregation for industrial substation applications.",
    category: "Electrical panels", read: "PCC & LV panels",
    image: "/IMG/ARTICLE_PCC_LV.jpg",
    excerpt: "At the heart of every industrial plant's power system sits the main LT switchboard — the point where transformer or generator output is received, distributed to feeders, and protected against faults. Understanding how PCC and LV panels are engineered helps specifiers and EPC teams define the right configuration for their fault level, load, and operational requirements.",
    sections: [
      ["What a PCC panel does in an industrial electrical system", "A power control centre (PCC) panel receives bulk low-voltage power directly from the secondary side of a distribution transformer or a captive generator set. It houses the main incoming Air Circuit Breakers (ACBs) — typically draw-out type — with microprocessor Electronic Trip Units (ETUs) providing adjustable LSIG (long-time, short-time, instantaneous, and earth fault) protection. From the PCC, feeders distribute power to motor control centres, sub-distribution boards, and other downstream panels."],
      ["Busbar sizing and short-circuit withstand", "The copper busbar system in a PCC is the most critical thermal and mechanical element. Busbars must carry the full rated current continuously without exceeding the IEC 61439-2 temperature rise limits, and must withstand the electromagnetic forces generated by short-circuit fault currents — which can reach 65 kA rms for 1 second (143 kA peak) in industrial substations. Power Metal Works PCC panels use 99.9% IACS electrolytic copper busbars with silver/tin-plated joints, supported on SMC/DMC insulators braced for these dynamic forces."],
      ["Form of internal segregation — Form 3b versus Form 4b", "IEC 61439-2 defines forms of internal separation that control whether a fault in one part of the assembly can propagate to another. Form 3b segregates busbars and individual functional units from each other, but terminals for external conductors are in the same compartment as the unit. Form 4b adds a further barrier, placing cable termination compartments fully separated from busbars and functional units. Form 4b is the preferred specification for large industrial PCCs and MCCs where personnel regularly work on live adjacent sections."],
      ["Zone selective interlocking for fast fault clearance", "In a PCC with multiple ACBs — main incomer, bus coupler, and outgoing feeders — a downstream fault should ideally be cleared by only the immediately upstream breaker, leaving the rest of the system undisturbed. Zone Selective Interlocking (ZSI) connects the ETUs so that a fault detected at a feeder level allows the feeder breaker to trip instantaneously, while the incomer and bus coupler hold back their tripping by a short coordination delay. Without ZSI, a fault at any point would cause the entire incomer to trip at its standard time-current setting."],
      ["When to choose a custom LV panel over standard PCC or MCC", "Large industrial projects often require a single integrated switchboard combining a PCC incomer section, MCC feeder sections, APFC capacitor stages, and an AMF changeover section — all in one multi-cubicle assembly engineered to one single-line diagram. Power Metal Works low-voltage panels provide this fully custom integration, with 13 IEC 61439 design verifications covering temperature rise, short-circuit withstand, and dielectric properties for the complete assembly."]
    ]
  },
  {
    path: "/electrical-panel/solar-string-monitoring-smb-real-time-telemetry-performance-ratio/",
    title: "Solar string monitoring: why real-time telemetry increases plant performance ratio",
    description: "How string monitoring boxes (SMB) use Hall-effect current sensing and RS485 Modbus telemetry to identify underperforming strings, blown fuses, shading, and soiling in utility solar plants.",
    category: "Solar projects", read: "String monitoring",
    image: "/IMG/ARTICLE_SMB_MONITORING.jpg",
    excerpt: "A 10 MW solar plant with even 5% of its strings underperforming due to soiling, shading, or blown fuses can lose hundreds of megawatt-hours of generation annually. String monitoring boxes provide the current-level visibility that turns a maintenance team from reactive to predictive — recovering that lost energy and protecting the asset.",
    sections: [
      ["The performance gap that string monitoring closes", "Central inverters report total DC input power, but they cannot identify which individual strings are underperforming. A soiled module, a partially shaded row, a blown string fuse, or a microcracks in a module all reduce the current from that string — but the loss is invisible at inverter level. String monitoring boxes measure current from every individual string continuously, giving operations teams the specific location and severity of each anomaly."],
      ["How Hall-effect current sensing works", "Power Metal Works SMBs use non-intrusive Hall-effect current transducers clamped around each string conductor inside the combiner enclosure. Hall sensors generate a voltage proportional to the magnetic field from the string current without breaking into the DC circuit, providing Class 0.5% measurement accuracy with complete galvanic isolation from the 1500 V DC string voltage. Because there is no series resistance in the current measurement path, the sensors generate no additional power loss or heat inside the enclosure."],
      ["RS485 Modbus telemetry and SCADA integration", "The SMB's intelligent monitoring module aggregates string currents (I1 to In), DC bus voltage, internal enclosure temperature, and SPD health contact states, then transmits this data via an optically isolated RS485 Modbus RTU interface to the plant SCADA datalogger. Galvanic isolation to 2.5 kV eliminates ground-loop interference across the long field distances common in utility solar plants. Most solar SCADA platforms accept standard Modbus registers, so integration requires only a register map rather than a custom driver."],
      ["Fault patterns that string monitoring detects", "Real-time string current data reveals distinct fault signatures: a string current reading zero indicates a blown fuse or open-circuit fault; a string current consistently 10–20% below its neighbours during full irradiance indicates soiling, shading, or a degraded bypass diode; a string current showing unusual variation during stable irradiance may indicate a failing module connection or early-stage micro-crack propagation. These patterns allow maintenance teams to dispatch field crews to specific string locations rather than conducting general array inspections."],
      ["Calculating the return on investment for string monitoring", "The financial case for SMBs starts with the performance ratio — the ratio of actual plant yield to the theoretical yield under the installed irradiance. A 10 MW plant operating at 82% PR instead of 87% PR loses approximately 500 MWh per year. At ₹4.50/kWh average tariff, that is ₹22.5 lakh per year in lost generation. String monitoring investment typically recovers within the first year of operation at plants above 1 MWp through faster fault identification, reduced maintenance manhours, and optimized O&M dispatch."]
    ]
  }
];

const staticPages = {
  "/": { kind: "home", title: "Industrial Electrical Panel Manufacturer", metaTitle: "Industrial Electrical Panel Manufacturer | Power Metal Works", description: "Power Metal Works designs and manufactures low-voltage panels, solar electrical panels, and distribution and protection systems at its integrated manufacturing works.", kicker: "Switchgear Manufacturing", summary: "Electrical systems designed around the work they need to do.", source: "Captured public company material" },
  "/products/": { kind: "products", title: "Electrical Panels and Power Distribution Solutions", metaTitle: "Electrical Panels and Power Distribution Solutions | Power Metal Works", description: "Explore Power Metal Works' low-voltage power, solar electrical, and distribution and protection panels.", kicker: "Product Portfolio", summary: "Panel families for industrial, infrastructure, commercial, and renewable energy applications.", source: "Captured public product catalog" },
  "/about-vanguard-power-systems/": { kind: "about", title: "Engineering Reliable Power Solutions", metaTitle: "About Power Metal Works | Industrial Electrical Panel Manufacturer", description: "Learn about Power Metal Works, its electrical panel engineering and manufacturing work, and its integrated switchgear facility.", kicker: "About Power Metal Works", summary: "An engineering and manufacturing company focused on power distribution and control panels.", source: "Captured public company material" },
  "/electrical-panels-blog/": { kind: "articles", title: "Ideas for Better Electrical Systems", metaTitle: "Electrical Panels and Industrial Automation Insights | Power Metal Works", description: "Read Power Metal Works articles on electrical panels, industrial power systems, solar projects, and product selection.", kicker: "Insights", summary: "Practical notes for engineers, EPC teams, and specialists who specify electrical systems.", source: "Captured public article archive" },
  "/contact-us-electrical-panel-manufacturer-in-india/": { kind: "contact", title: "Let's Discuss Your Electrical Requirements", metaTitle: "Contact Our Sales Team | Power Metal Works", description: "Looking for reliable electrical panels and power distribution solutions? Share your project requirements with us. Our sales team will get in touch to understand your needs and assist you with the right solution.", kicker: "Contact Our Sales Team", summary: "Looking for reliable electrical panels and power distribution solutions? Share your project requirements with us. Our sales team will get in touch to understand your needs and assist you with the right solution.", source: "Captured public contact page" },
  "/manufacturing-and-capabilities/": { kind: "manufacturing", title: "Manufacturing, Testing, and Engineering", metaTitle: "Manufacturing and Capabilities | Power Metal Works", description: "Explore Power Metal Works' published fabrication, manufacturing, electrical testing, and design capabilities across its integrated works.", kicker: "Capabilities", summary: "Engineering, fabrication, and testing connected across the panel lifecycle.", source: "Captured public manufacturing page" },
  "/careers/": { kind: "careers", title: "Careers in Electrical Panel Manufacturing", metaTitle: "Careers at Power Metal Works", description: "Explore the values and work described on Power Metal Works' public careers page.", kicker: "Careers", summary: "Learn about work across electrical engineering, manufacturing, and renewable energy systems.", source: "Captured public careers page; direct contact details omitted from this redesign" },
  "/faqs/": { kind: "faqs", title: "Frequently Asked Questions", metaTitle: "Electrical Panel FAQs | Power Metal Works", description: "Answers to common questions about low-voltage panels, MCC and PCC panels, solar panels, APFC panels, and project enquiries.", kicker: "Help Centre", summary: "Start with common panel and project questions, then contact the team with your application details.", source: "Captured public FAQ page" },
  "/category/electrical-panel/": { kind: "category", title: "Electrical Panel Guides", metaTitle: "Electrical Panel Guides | Power Metal Works", description: "Guides to MCC panels, low-tension panels, solar project specifications, and electrical panel selection.", kicker: "Article Collection", summary: "Electrical panel articles from the Power Metal Works insights archive.", category: "Electrical panels", source: "Captured WordPress category archive" },
  "/category/manufacturer/": { kind: "category", title: "Choosing a Panel Manufacturer", metaTitle: "Manufacturer Selection Articles | Power Metal Works", description: "Guidance on reviewing electrical panel manufacturers, engineering, quality, testing, and support.", kicker: "Article Collection", summary: "Questions to ask when comparing an electrical panel manufacturer.", category: "Manufacturer", source: "Captured WordPress category archive" },
  "/category/tips/": { kind: "category", title: "Electrical Panel Selection Tips", metaTitle: "Electrical Panel Tips | Power Metal Works", description: "Practical tips for selecting electrical panels and planning industrial and solar electrical systems.", kicker: "Article Collection", summary: "A focused collection of electrical panel selection guidance.", category: "Tips", source: "Captured WordPress category archive" }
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
  if (typeof pathname !== "string") return { type: "not-found" };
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
  return "<a class=\"skip-link\" href=\"#main\">Skip to main content</a><div class=\"site-shell\"><div class=\"utility-bar\"><div class=\"container utility-inner\"><span class=\"utility-branding\"><span class=\"status-beacon\" aria-hidden=\"true\"><i class=\"beacon-core\"></i></span><span class=\"utility-pride-badge\">INDUSTRIAL SYSTEMS</span><strong>Power Metal Works</strong><span class=\"utility-separator\">/</span><span>IS / IEC 61439 · CPRI &amp; ERDA Tested</span></span><a class=\"utility-workspace-link\" href=\"/workspace/\">Warehouse demo</a></div></div><header class=\"site-header\"><div class=\"container header-inner\"><a class=\"wordmark\" href=\"/\" aria-label=\"Power Metal Works home\"><img class=\"brand-logo\" src=\"/IMG/LOGO.png\" alt=\"Power Metal Works Logo\" width=\"38\" height=\"38\" /><span class=\"brand-name\">Power Metal Works<span class=\"wordmark-dot\">.</span></span></a><button class=\"menu-toggle\" type=\"button\" aria-label=\"Open navigation\" aria-expanded=\"false\" aria-controls=\"site-nav\"><span class=\"menu-bar\"></span><span class=\"menu-bar\"></span></button><nav class=\"site-nav\" id=\"site-nav\" aria-label=\"Main navigation\">" + links + "</nav></div></header>";
}

function footer() {
  return "<footer class=\"site-footer\"><div class=\"container footer-main\"><div class=\"footer-brand\"><a class=\"wordmark wordmark-light\" href=\"/\" aria-label=\"Power Metal Works home\"><img class=\"brand-logo\" src=\"/IMG/LOGO.png\" alt=\"Power Metal Works Logo\" width=\"38\" height=\"38\" /><span class=\"brand-name\">Power Metal Works<span class=\"wordmark-dot\">.</span></span></a><p>Engineering reliable power systems for industrial, solar, DISCOM, and infrastructure projects across industrial markets. Part of the Industrial Systems Division.</p><div class=\"footer-badges\" aria-hidden=\"true\"><span>ISO 9001:2015 (Cert 26MEQY80)</span><span>IEC 61439 COMPLIANT</span><span>ERDA TESTED (3600A / 800V)</span><span>FORM 4B SEGREGATION</span></div></div><div class=\"footer-links\"><strong>Explore</strong><a href=\"/products/\">Products</a><a href=\"/manufacturing-and-capabilities/\">Capabilities</a><a href=\"/about-vanguard-power-systems/\">About Power Metal Works</a><a href=\"/electrical-panels-blog/\">Insights</a><a href=\"/faqs/\">FAQs</a><a href=\"/careers/\">Careers</a></div><div class=\"footer-contact\"><strong>Project Enquiries</strong><p>Direct contact details and street addresses are omitted from this redesign preview.</p><a class=\"footer-cta-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Project enquiry guidance</a></div></div><div class=\"container footer-bottom\"><span>&copy; Power Metal Works · Industrial Systems Division · Switchgear Engineering</span><span>Public company information · <a href=\"/workspace/\">Demo workspace</a></span></div></footer></div>";
}

const productImageMap = {
  AMF: ["/IMG/AMF_PANEL.jpg", "/IMG/PRODUCT_AMF_ATS_PANEL.jpg"],
  APFC: ["/IMG/APFC_PANEL.png"],
  LV: ["/IMG/LV_PANEL.png"],
  MCC: ["/IMG/MCC-Panel.png"],
  PCC: ["/IMG/PCC_PANEL.jpeg"],
  VFD: ["/IMG/PRODUCT_VFD_OUTER.jpg", "/IMG/PRODUCT_VFD_DISPLAY_WINDOW.jpg", "/IMG/PRODUCT_VFD_INNER_DRIVES.jpg", "/IMG/VFD_panel.jpg"],
  AC: ["/IMG/ACC_PANEL.png"],
  SCB: ["/IMG/SCB_PANEL.jpg"],
  SMB: ["/IMG/SMB_PANEL.jpg"],
  ISO: ["/IMG/DISCONNECT_BOX.jpg"],
  DC: ["/IMG/DCDB_PANEL.jpg"],
  PDB: ["/IMG/PRODUCT_DISTRIBUTION_PANEL.jpg"],
  MLT: ["/IMG/PRODUCT_MAIN_LT_OUTER.jpg", "/IMG/PRODUCT_MAIN_LT_INNER.jpg"],
  SPP: ["/IMG/PRODUCT_SOLAR_POWER_PANEL.jpg"],
  RTPFC: ["/IMG/PRODUCT_APFC_THYRISTOR_OUTER.jpg", "/IMG/PRODUCT_APFC_THYRISTOR_INNER.jpg"]
};

function cardLink(path, title, description, eyebrow, mark, specs = [], images = []) {
  const resolvedImages = (images && images.length) ? images : (productImageMap[mark] || []);
  const imgSrc = resolvedImages[0] || "";
  const multi = resolvedImages.length > 1;
  const dotsHtml = multi
    ? "<div class=\"card-slider-dots\" aria-hidden=\"true\">" + resolvedImages.map((_, i) => "<button type=\"button\" class=\"card-slider-dot" + (i === 0 ? " is-active" : "") + "\" data-slide-index=\"" + i + "\" tabindex=\"-1\"></button>").join("") + "</div>"
    : "";
  const sliderHtml = multi
    ? "<span class=\"card-slider-counter\" aria-live=\"polite\">1 / " + resolvedImages.length + "</span>"
      + "<button type=\"button\" class=\"card-slider-btn card-slider-prev\" aria-label=\"Previous photo of " + escapeHtml(title) + "\">&#8249;</button>"
      + "<button type=\"button\" class=\"card-slider-btn card-slider-next\" aria-label=\"Next photo of " + escapeHtml(title) + "\">&#8250;</button>"
      + dotsHtml
    : "";
  const mediaAttr = multi ? " data-slides=\"" + escapeHtml(JSON.stringify(resolvedImages)) + "\" data-slide-index=\"0\" tabindex=\"0\" role=\"region\" aria-label=\"" + escapeHtml(title) + " photos\"" : "";
  const tenderSpecs = (specs || []).slice(0, 4).map(([lbl, val]) => "<div class=\"tender-spec-item\"><span class=\"tender-spec-lbl\">" + escapeHtml(lbl) + "</span><span class=\"tender-spec-val\">" + escapeHtml(val) + "</span></div>").join("");
  return "<article class=\"catalog-card\">"
    + "<div class=\"catalog-card-top\"><span class=\"product-mark\" aria-hidden=\"true\">" + escapeHtml(mark || "TR") + "</span><span class=\"card-family-tag\">" + escapeHtml(eyebrow || "Product") + "</span></div>"
    + (imgSrc
        ? "<div class=\"card-image" + (multi ? " card-has-slider" : "") + "\"" + mediaAttr + "><img class=\"card-slide-img\" src=\"" + imgSrc + "\" alt=\"" + escapeHtml(title) + "\" loading=\"lazy\" />" + sliderHtml + "</div>"
        : "<div class=\"card-image card-image-placeholder\" aria-hidden=\"true\"><span class=\"placeholder-mark\">" + escapeHtml(mark || "TR") + "</span><span class=\"placeholder-tag\">ENGINEERING SPECIFICATION</span></div>")
    + "<div class=\"card-copy\"><h3><a href=\"" + path + "\">" + escapeHtml(title) + "</a></h3><p>" + escapeHtml(description) + "</p></div>"
    + (tenderSpecs ? "<div class=\"card-tender-matrix\" aria-label=\"Tender specifications\">" + tenderSpecs + "</div>" : "")
    + "<a class=\"card-link\" href=\"" + path + "\">View specifications</a></article>";
}

function articleCard(article) {
  const imgHtml = article.image
    ? "<div class=\"article-card-image\"><img src=\"" + article.image + "\" alt=\"" + escapeHtml(article.title) + "\" loading=\"lazy\" /></div>"
    : "";
  return "<article class=\"article-card\">" + imgHtml + "<div class=\"article-card-meta\"><span>" + escapeHtml(article.category) + "</span><span aria-hidden=\"true\">·</span><span>" + escapeHtml(article.read) + "</span></div><h2><a href=\"" + article.path + "\">" + escapeHtml(article.title) + "</a></h2><p>" + escapeHtml(article.excerpt) + "</p><a class=\"text-link\" href=\"" + article.path + "\">Read article</a></article>";
}

function pageIntro(page, extraClass) {
  const title = page.title;
  return "<section class=\"page-intro " + (extraClass || "") + "\"><div class=\"container intro-inner\"><div><h1>" + escapeHtml(title) + "</h1><p class=\"intro-summary\">" + escapeHtml(page.summary) + "</p></div></div></section>";
}

export const certificateData = [
  {
    id: "iso-9001-2015",
    badge: "ISO 9001:2015 Certified",
    badgeType: "iso",
    title: "ISO 9001:2015 Quality Management System Certificate",
    standard: "ISO 9001:2015",
    certNumber: "26MEQY80",
    ulrNumber: "",
    authority: "Magnitude Management Services Pvt. Ltd. (MMS)",
    accreditation: "EGAC Accredited (CAB #011805) · Member of IAF MLA",
    scope: "Design, Manufacturing, Assembly, Testing, Supply, and Installation of L.T. Panels (PCC, MCC, PDB, APFC, Busduct, Feeder Pillar, SPM) & Cable Trays",
    issueDate: "17-04-2026",
    expiryDate: "16-04-2029",
    image: "/IMG/CERT_ISO_9001_2015.png",
    alt: "Power Metal Works ISO 9001:2015 Certificate of Registration 26MEQY80 for LT Panels, PCC, MCC, APFC and Busduct manufacturing"
  },
  {
    id: "erda-temp-rise-3600a",
    badge: "ERDA / NABL Type-Tested",
    badgeType: "erda",
    title: "ERDA Temperature-Rise Test Report — 3600A Solar Panel",
    standard: "IEC 61439-1: 2020 & IEC 61439-2: 2020",
    certNumber: "RP-2627-022777",
    ulrNumber: "ULR-NABLT0726GJ188032600000652",
    authority: "Electrical Research and Development Association (ERDA), Vadodara",
    accreditation: "NABL Accredited Testing Laboratory (TC 4062096) · ilac-MRA",
    scope: "Temperature-Rise Limits (Cl. 10.10) & Complete Assembly Verification (Cl. 10.10.2.3.5) on 800 V, 3600 A, 50 Hz 3-Phase Solar Panel with 400 A & 250 A MCCB Feeders, Horizontal & Vertical Busbars",
    issueDate: "24-09-2026",
    expiryDate: "",
    image: "/IMG/CERT_ERDA_TEMP_RISE_3600A.png",
    alt: "ERDA Electrical Test Report RP-2627-022777 Temperature-Rise Verification for 800 V 3600 A Solar Panel per IEC 61439-1 and 2"
  },
  {
    id: "erda-short-circuit-3600a",
    badge: "ERDA / NABL Type-Tested",
    badgeType: "erda",
    title: "ERDA Short-Circuit Withstand Test Report — 3600A Solar Panel",
    standard: "IEC 61439-1: 2020 & IEC 61439-2: 2020",
    certNumber: "RP-2627-024341",
    ulrNumber: "ULR-NABLT0726GJ188032600001269",
    authority: "Electrical Research and Development Association (ERDA), Vadodara",
    accreditation: "NABL Accredited Testing Laboratory (TC 4062178) · ilac-MRA",
    scope: "Short-Circuit Withstand Strength Test on Main & Vertical Busbars (Cl. 10.11.5.3.3) and Protective Circuit (Cl. 10.5.3.5 & 10.11.5.6) on 800 V AC (Ui 1000 V), 3600 A, 50 Hz 3-Phase Solar LT Panel",
    issueDate: "05-10-2026",
    expiryDate: "",
    image: "/IMG/CERT_ERDA_SHORT_CIRCUIT_3600A.png",
    alt: "ERDA Electrical Test Report RP-2627-024341 Short-Circuit Withstand Strength Verification for 800 V AC 3600 A Solar LT Panel per IEC 61439-1 and 2"
  }
];

function certCard(cert) {
  const badgeClass = cert.badgeType === "iso" ? "cert-badge cert-badge-iso" : "cert-badge cert-badge-erda";
  return "<article class=\"cert-card\" data-credential-type=\"Permit\" data-standard=\"" + escapeHtml(cert.standard) + "\">"
    + "<div class=\"cert-card-header\">"
    + "<span class=\"" + badgeClass + "\">" + escapeHtml(cert.badge) + "</span>"
    + "<span class=\"cert-std-pill\">" + escapeHtml(cert.standard) + "</span>"
    + "</div>"
    + "<div class=\"cert-thumb-wrap\">"
    + "<button type=\"button\" class=\"cert-thumb-btn\" data-cert-open=\"" + escapeHtml(cert.id) + "\" aria-label=\"View official " + escapeHtml(cert.title) + " (view-only)\">"
    + "<div class=\"cert-shield\" aria-hidden=\"true\"></div>"
    + "<img src=\"" + cert.image + "\" alt=\"" + escapeHtml(cert.alt) + "\" class=\"cert-img\" width=\"480\" height=\"640\" loading=\"lazy\" draggable=\"false\" oncontextmenu=\"return false;\" ondragstart=\"return false;\" />"
    + "<span class=\"cert-zoom-overlay\" aria-hidden=\"true\">"
    + "<svg class=\"cert-zoom-icon\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"M21 21l-4.35-4.35M11 8v6M8 11h6\"/></svg>"
    + "<span>View Certificate (Protected)</span>"
    + "</span>"
    + "</button>"
    + "</div>"
    + "<div class=\"cert-body\">"
    + "<h3 class=\"cert-title\">" + escapeHtml(cert.title) + "</h3>"
    + "<dl class=\"cert-meta-list\">"
    + "<div class=\"cert-meta-item\"><dt>Certificate / Report No:</dt><dd><strong>" + escapeHtml(cert.certNumber) + "</strong></dd></div>"
    + (cert.ulrNumber ? "<div class=\"cert-meta-item\"><dt>ULR Number:</dt><dd><code>" + escapeHtml(cert.ulrNumber) + "</code></dd></div>" : "")
    + "<div class=\"cert-meta-item\"><dt>Issuing Authority:</dt><dd><span>" + escapeHtml(cert.authority) + "</span></dd></div>"
    + "<div class=\"cert-meta-item\"><dt>Accreditation:</dt><dd>" + escapeHtml(cert.accreditation) + "</dd></div>"
    + "<div class=\"cert-meta-item cert-meta-scope\"><dt>Verified Scope / Rating:</dt><dd>" + escapeHtml(cert.scope) + "</dd></div>"
    + "</dl>"
    + "<div class=\"cert-actions\">"
    + "<button type=\"button\" class=\"button button-outline cert-btn-view\" data-cert-open=\"" + escapeHtml(cert.id) + "\">"
    + "<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/></svg>"
    + "<span>View Certificate</span>"
    + "</button>"
    + "</div>"
    + "</div>"
    + "</article>";
}

function renderCertificatesSection(options = {}) {
  const isInner = Boolean(options.isInnerPage);
  const sectionId = "certifications-quality";
  const headingText = "Certifications & Quality Assurance";
  const leadText = isInner
    ? "Power Metal Works operations conform to ISO 9001:2015 quality standards and IEC 61439-1 & 2 type-test requirements. Our accredited ISO certificate and independent ERDA temperature-rise and short-circuit test reports are published below for technical evaluation and project tender compliance."
    : "Independent, NABL-accredited laboratory test reports and ISO 9001:2015 quality management certifications validating our electrical assemblies for temperature-rise limits, short-circuit withstand strength, and manufacturing compliance.";

  const modalHtml = "<div class=\"cert-modal\" id=\"cert-viewer-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cert-modal-title\" hidden>"
    + "<div class=\"cert-modal-backdrop\" data-cert-close></div>"
    + "<div class=\"cert-modal-dialog\">"
    + "<div class=\"cert-modal-header\">"
    + "<div class=\"cert-modal-title-group\">"
    + "<span class=\"cert-modal-badge\" id=\"cert-modal-badge\">ISO 9001:2015</span>"
    + "<h3 id=\"cert-modal-title\" class=\"cert-modal-title\">Certificate Document</h3>"
    + "<span class=\"cert-modal-security-pill\">"
    + "<svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg>"
    + "CONFIDENTIAL · SECURE VIEW-ONLY ACCESS (DOWNLOAD &amp; PRINT DISABLED)"
    + "</span>"
    + "</div>"
    + "<button type=\"button\" class=\"cert-modal-close-btn\" data-cert-close aria-label=\"Close Certificate Viewer\">"
    + "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M18 6L6 18M6 6l12 12\"/></svg>"
    + "</button>"
    + "</div>"
    + "<div class=\"cert-modal-viewport\" oncontextmenu=\"return false;\" ondragstart=\"return false;\">"
    + "<div class=\"cert-modal-watermark\" aria-hidden=\"true\">"
    + "<span>POWER METAL WORKS · VERIFIED AUDIT COPY · DO NOT REPRODUCE OR PRINT</span>"
    + "</div>"
    + "<div class=\"cert-modal-shield\" aria-hidden=\"true\"></div>"
    + "<img src=\"\" alt=\"\" id=\"cert-modal-img\" class=\"cert-modal-img\" draggable=\"false\" oncontextmenu=\"return false;\" ondragstart=\"return false;\" />"
    + "</div>"
    + "<div class=\"cert-modal-footer\">"
    + "<div class=\"cert-modal-meta\">"
    + "<span id=\"cert-modal-number\"></span>"
    + "<span id=\"cert-modal-authority\"></span>"
    + "<span id=\"cert-modal-scope\"></span>"
    + "</div>"
    + "<div class=\"cert-modal-footer-actions\">"
    + "<span class=\"cert-modal-footer-note\">Official credential preview. Direct saving, printing, and reproduction are disabled.</span>"
    + "<button type=\"button\" class=\"button button-dark cert-modal-btn-close\" data-cert-close>"
    + "<span>Close Viewer</span>"
    + "</button>"
    + "</div>"
    + "</div>"
    + "</div>"
    + "</div>";

  return "<section class=\"section-block cert-section\" id=\"" + sectionId + "\" aria-labelledby=\"cert-heading-" + (isInner ? "inner" : "home") + "\">"
    + "<div class=\"container\">"
    + "<div class=\"cert-section-header\">"
    + "<div class=\"cert-heading-copy\">"
    + "<h2 id=\"cert-heading-" + (isInner ? "inner" : "home") + "\">" + escapeHtml(headingText) + "</h2>"
    + "<p class=\"cert-lead\">" + escapeHtml(leadText) + "</p>"
    + "</div>"
    + "<div class=\"cert-trust-badges\" aria-label=\"Key certification credentials\">"
    + "<div class=\"cert-trust-badge\"><span class=\"cert-trust-num\">ISO 9001:2015</span><span class=\"cert-trust-lbl\">Cert No. 26MEQY80</span></div>"
    + "<div class=\"cert-trust-badge\"><span class=\"cert-trust-num\">3600 A / 800 V</span><span class=\"cert-trust-lbl\">ERDA Type-Tested</span></div>"
    + "<div class=\"cert-trust-badge\"><span class=\"cert-trust-num\">IEC 61439-1 &amp; 2</span><span class=\"cert-trust-lbl\">Temp-Rise &amp; Short-Circuit</span></div>"
    + "<div class=\"cert-trust-badge\"><span class=\"cert-trust-num\">NABL / IAF / EGAC</span><span class=\"cert-trust-lbl\">Accredited Testing &amp; QMS</span></div>"
    + "</div>"
    + "</div>"
    + "<div class=\"cert-grid\">"
    + certificateData.map(certCard).join("")
    + "</div>"
    + "<div class=\"cert-footer-note\">"
    + "<span class=\"note-mark\">i</span>"
    + "<p>All certificates reflect official testing performed at NABL-accredited test facilities (ERDA Vadodara) and EGAC-accredited ISO management systems (MMS). Official document numbers can be verified directly with the issuing authorities for tender submissions. Digital downloading, printing, and extraction are disabled.</p>"
    + "</div>"
    + "</div>"
    + modalHtml
    + "</section>";
}

function renderHome() {
  const featureProducts = [productData[10], productData[0], productData[1], productData[2], productData[3], productData[4]];
  return "<main id=\"main\"><section class=\"home-hero\"><div class=\"container hero-grid\"><div class=\"hero-copy\"><h1>Low-voltage switchgear and power control panels.</h1><p class=\"hero-lead\">Type-tested low-voltage switchgear, solar balance-of-plant distribution, and motor control centres engineered for EPC contractors, solar developers, and industrial utilities.</p><div class=\"hero-actions\"><a class=\"button button-accent\" href=\"/products/\">Explore solutions</a><a class=\"button button-outline\" href=\"/about-vanguard-power-systems/\">About Power Metal Works</a></div><p class=\"hero-location\"><span class=\"location-line\"></span>ISO 9001:2015 (Cert No. 26MEQY80) · IEC 61439-1 &amp; 2</p></div><div class=\"hero-art\"><figure class=\"hero-hardware-frame\"><div class=\"hero-hardware-media\"><img src=\"/IMG/PCC_PANEL.jpeg\" alt=\"Power Control Centre multi-compartment low-voltage switchgear assembly\" width=\"640\" height=\"440\" /></div><figcaption class=\"hero-hardware-caption\"><div><strong>6300 A Power Control Centre &amp; LT Switchgear</strong><span>ERDA 3600 A / 800 V Temperature-Rise Verified · Form 4B</span></div><a href=\"/products/power-control-centre/\">Specifications</a></figcaption></figure></div></div><div class=\"container hero-bottom\"><span>LOW VOLTAGE (LT)</span><span>SOLAR BALANCE-OF-PLANT</span><span>DISTRIBUTION AND PROTECTION</span><span>SPEC: IEC 61439</span><span class=\"hero-bottom-note\">Industrial Systems Division · Switchgear Engineering &amp; Works</span></div></section><section class=\"intro-band\"><div class=\"container intro-band-grid intro-with-sld\"><div class=\"intro-copy-col\"><h2>Custom switchgear built to project single-line diagrams.</h2><p>Power Metal Works designs and manufactures electrical power distribution systems and control panels for industrial, commercial, infrastructure, and renewable energy projects.</p><p class=\"intro-secondary\">Every assembly is engineered around approved load schedules, prospective fault levels (up to 65 kA), and compartmentalized Form 3B or Form 4B maintenance clearance.</p><a class=\"text-link\" href=\"/about-vanguard-power-systems/\">About Power Metal Works</a></div><div class=\"intro-sld-col\"><div class=\"sld-console\" role=\"region\" aria-label=\"Power Metal Works 415V LT Switchgear Single-Line Diagram Simulator\"><div class=\"sld-header\"><div class=\"sld-header-brand\"><span class=\"sld-brand-tag\">Single-Line Architecture</span><span class=\"sld-title\">415 V LT SWITCHGEAR REFERENCE</span></div><div class=\"sld-status-pill\"><span class=\"status-beacon\" aria-hidden=\"true\"><i class=\"beacon-core\"></i></span><span class=\"sld-status-text\">SYSTEM NORMAL · 50.0 Hz</span></div></div><div class=\"sld-kpi-row\"><div class=\"sld-kpi-item\"><span class=\"kpi-label\">LINE VOLTAGE</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-volts\">415.2</span><span class=\"kpi-unit\">VAC</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">GRID FREQ</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-freq\">50.00</span><span class=\"kpi-unit\">Hz</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">ACTIVE LOAD</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-load\">1,840</span><span class=\"kpi-unit\">kVA</span></div></div><div class=\"sld-kpi-item\"><span class=\"kpi-label\">POWER FACTOR</span><div class=\"kpi-value-wrap\"><span class=\"kpi-val\" id=\"sld-pf\">0.99</span><span class=\"kpi-unit\">LAG</span></div></div></div><div class=\"sld-schematic-wrap\"><svg class=\"sld-svg\" viewBox=\"0 0 440 160\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"rgba(0, 210, 190, 0.08)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"><line x1=\"10\" y1=\"42\" x2=\"430\" y2=\"42\" /><line x1=\"10\" y1=\"88\" x2=\"430\" y2=\"88\" /><line x1=\"10\" y1=\"134\" x2=\"430\" y2=\"134\" /><line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"150\" /><line x1=\"220\" y1=\"10\" x2=\"220\" y2=\"150\" /><line x1=\"330\" y1=\"10\" x2=\"330\" y2=\"150\" /></g><path d=\"M 55 12 L 55 48 L 105 48\" stroke=\"#00d2be\" stroke-width=\"2\" /><rect x=\"28\" y=\"16\" width=\"54\" height=\"26\" rx=\"3\" fill=\"#071518\" stroke=\"#00d2be\" stroke-width=\"1.5\" /><text x=\"55\" y=\"27\" fill=\"#8faea0\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\" text-anchor=\"middle\">INCOMER</text><text x=\"55\" y=\"37\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"8\" font-weight=\"bold\" text-anchor=\"middle\" id=\"svg-acb-text\">3200A ACB</text><line x1=\"105\" y1=\"44\" x2=\"425\" y2=\"44\" stroke=\"#ef4444\" stroke-width=\"2\" /><line x1=\"105\" y1=\"44\" x2=\"425\" y2=\"44\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-r\" /><line x1=\"105\" y1=\"50\" x2=\"425\" y2=\"50\" stroke=\"#f59e0b\" stroke-width=\"2\" /><line x1=\"105\" y1=\"50\" x2=\"425\" y2=\"50\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-y\" /><line x1=\"105\" y1=\"56\" x2=\"425\" y2=\"56\" stroke=\"#38bdf8\" stroke-width=\"2\" /><line x1=\"105\" y1=\"56\" x2=\"425\" y2=\"56\" stroke=\"#ffffff\" stroke-width=\"1.2\" stroke-dasharray=\"10 30\" class=\"busbar-vector-pulse pulse-b\" /><text x=\"430\" y=\"47\" fill=\"#ef4444\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">R</text><text x=\"430\" y=\"53\" fill=\"#f59e0b\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">Y</text><text x=\"430\" y=\"59\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"7\" font-weight=\"bold\">B</text><path d=\"M 155 56 L 155 90\" stroke=\"#f59e0b\" stroke-width=\"1.6\" /><circle cx=\"155\" cy=\"56\" r=\"2.5\" fill=\"#f59e0b\" /><rect x=\"130\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#e07a1e\" stroke-width=\"1\" /><text x=\"155\" y=\"102\" fill=\"#f7a84e\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">SOLAR BoP</text><text x=\"155\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">800 kW</text><text x=\"155\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● SYNC ON</text><path d=\"M 235 56 L 235 90\" stroke=\"#00d2be\" stroke-width=\"1.6\" /><circle cx=\"235\" cy=\"56\" r=\"2.5\" fill=\"#00d2be\" /><rect x=\"210\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#00d2be\" stroke-width=\"1\" /><text x=\"235\" y=\"102\" fill=\"#64f4cf\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">MCC FEEDER</text><text x=\"235\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">630 kW</text><text x=\"235\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● 1280A LOAD</text><path d=\"M 315 56 L 315 90\" stroke=\"#b46a36\" stroke-width=\"1.6\" /><circle cx=\"315\" cy=\"56\" r=\"2.5\" fill=\"#b46a36\" /><rect x=\"290\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#b46a36\" stroke-width=\"1\" /><text x=\"315\" y=\"102\" fill=\"#f7a84e\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">APFC BANK</text><text x=\"315\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">400 kVAr</text><text x=\"315\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● PF 0.99</text><path d=\"M 390 56 L 390 90\" stroke=\"#38bdf8\" stroke-width=\"1.6\" /><circle cx=\"390\" cy=\"56\" r=\"2.5\" fill=\"#38bdf8\" /><rect x=\"365\" y=\"90\" width=\"50\" height=\"42\" rx=\"3\" fill=\"#071518\" stroke=\"#38bdf8\" stroke-width=\"1\" /><text x=\"390\" y=\"102\" fill=\"#93c5fd\" font-family=\"monospace\" font-size=\"6.5\" font-weight=\"bold\" text-anchor=\"middle\">PCC FEEDER</text><text x=\"390\" y=\"115\" fill=\"#faf8f4\" font-family=\"monospace\" font-size=\"8.5\" font-weight=\"bold\" text-anchor=\"middle\">1600 A</text><text x=\"390\" y=\"126\" fill=\"#10b981\" font-family=\"monospace\" font-size=\"6.5\" text-anchor=\"middle\">● BALANCED</text></svg></div><div class=\"sld-telemetry-strip\"><div class=\"sld-scope-box\"><div class=\"sld-scope-head\"><span>50Hz 3-PHASE WAVEFORM</span><span class=\"sld-thd\">THD &lt; 1.8%</span></div><svg class=\"sld-waveform-svg\" viewBox=\"0 0 180 24\" preserveAspectRatio=\"none\"><path class=\"wave-r\" d=\"M0 12 Q22.5 1 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.5\" /><path class=\"wave-y\" d=\"M0 12 Q22.5 23 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.5\" /><path class=\"wave-b\" d=\"M0 12 Q22.5 7 45 12 T90 12 T135 12 T180 12\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.5\" /></svg></div><div class=\"sld-phase-volts\"><div class=\"phase-pill phase-r\"><span>R-N</span><strong id=\"volts-r\">240.2 V</strong></div><div class=\"phase-pill phase-y\"><span>Y-N</span><strong id=\"volts-y\">239.8 V</strong></div><div class=\"phase-pill phase-b\"><span>B-N</span><strong id=\"volts-b\">240.5 V</strong></div></div></div><div class=\"sld-footer\"><div class=\"sld-cert-tags\"><span>CPRI TESTED · 50 kA / 1s</span><span>IEC 61439-1/2</span><span>FORM 4B</span></div><button class=\"sld-breaker-btn is-energized\" type=\"button\" aria-pressed=\"true\" aria-label=\"Toggle Main Incomer ACB Breaker\"><span class=\"breaker-dot\"></span><span class=\"breaker-label\">INCOMER ACB: CLOSED</span></button></div></div><div class=\"sld-facility-pill\" aria-hidden=\"true\"><span class=\"pill-dot\"></span><span class=\"pill-text\"><strong>IEC 61439-1 &amp; 2</strong> · 415 V 3-Phase Distribution Architecture · CPRI &amp; ERDA Tested</span></div></div></div></section><section class=\"facts-band\"><div class=\"container facts-grid\"><div class=\"fact-card\"><strong>Integrated</strong><span>fabrication, busbar<br>and assembly works</span><small class=\"fact-tag\">FACILITY</small></div><div class=\"fact-card\"><strong>CPRI and ERDA</strong><span>type-tested<br>assemblies</span><small class=\"fact-tag\">TESTED</small></div><div class=\"fact-card\"><strong>Form 4B</strong><span>segregation<br>compliance</span><small class=\"fact-tag\">SAFETY</small></div><div class=\"fact-card\"><strong>In-house</strong><span>design, engineering<br>and busbar fabrication</span><small class=\"fact-tag\">ENGINEERING</small></div><div class=\"facts-summary\"><p>Published company facts<br><small>from Power Metal Works public materials</small></p></div></div></section>"
  + renderCertificatesSection({ isInnerPage: false })
  + "<section class=\"section-block product-section\"><div class=\"container\"><div class=\"section-heading\"><div><h2>Low-voltage distribution and motor control assemblies.</h2></div><a class=\"text-link\" href=\"/products/\">All product families</a></div><div class=\"catalog-grid home-catalog\">" + featureProducts.map((product) => cardLink(product.path, product.shortTitle, product.summary, product.family, product.mark, product.specs, product.images)).join("") + "</div></div></section><section class=\"capability-band\"><div class=\"container capability-grid\"><figure class=\"capability-media\"><img src=\"/IMG/MCC-Panel.png\" alt=\"Motor Control Centre modular compartments and copper busbar routing\" width=\"560\" height=\"420\" loading=\"lazy\" /><figcaption>Motor Control Centre (MCC) · Draw-out &amp; Fixed Feeder Architecture</figcaption></figure><div class=\"capability-copy\"><h2>In-house fabrication, busbar processing, and testing.</h2><p>Power Metal Works' published capabilities span sheet-metal fabrication, electrolytic copper busbar processing, electrical testing, and application-specific design. Each project starts with its approved drawings and ends with a documented assembly ready for inspection.</p><a class=\"button button-accent\" href=\"/manufacturing-and-capabilities/\">Explore capabilities</a></div></div></section><section class=\"section-block insight-section\"><div class=\"container\"><div class=\"section-heading\"><div><h2>Engineering guidance for electrical installations.</h2></div><a class=\"text-link\" href=\"/electrical-panels-blog/\">All insights</a></div><div class=\"article-grid\">" + articles.slice(0, 3).map(articleCard).join("") + "</div></div></section><section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><h2>Review project requirements with our engineering team.</h2></div><a class=\"button button-accent\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to Power Metal Works</a></div></section></main>";
}

function renderProductsList(searchValue) {
  const query = String(searchValue || "").trim().toLocaleLowerCase("en-IN");
  const visible = productData.filter((product) => !query || [product.title, product.family, product.summary, product.mark].join(" ").toLocaleLowerCase("en-IN").includes(query));
  const cards = visible.map((product) => cardLink(product.path, product.shortTitle, product.summary, product.family, product.mark, product.specs, product.images)).join("");
  return "<main id=\"main\">" + pageIntro(staticPages["/products/"], "intro-sand") + "<section class=\"section-block\"><div class=\"container\"><div class=\"catalog-intro\"><p>Explore the product families in Power Metal Works' public catalog. Final ratings and configurations depend on the application and approved project specification.</p><form class=\"catalog-search\" action=\"/products/\" method=\"get\" role=\"search\"><label for=\"product-search\">Find a product</label><div><input id=\"product-search\" name=\"q\" type=\"search\" value=\"" + escapeHtml(searchValue) + "\" placeholder=\"Search by product or family...\" autocomplete=\"off\"><button class=\"button button-dark\" type=\"submit\">Search</button></div></form></div><p class=\"result-count\" aria-live=\"polite\">" + visible.length + " of " + productData.length + " product families</p><div class=\"catalog-grid catalog-grid-full\">" + (cards || "<div class=\"public-empty\"><h2>No matching product</h2><p>Try a different product name or browse the full range.</p><a class=\"text-link\" href=\"/products/\">Clear search</a></div>") + "</div><div class=\"catalog-note\"><span class=\"note-mark\">i</span><p>Specifications and options can change by project. Confirm the current technical schedule with Power Metal Works before procurement.</p></div></div></section></main>";
}

function renderProduct(product) {
  const related = productData.filter((item) => item.path !== product.path && item.family === product.family).slice(0, 3);
  const specs = product.specs.map(([label, value]) => "<div class=\"spec-row\"><dt>" + escapeHtml(label) + "</dt><dd>" + escapeHtml(value) + "</dd></div>").join("");
  const features = product.features.map((item) => {
    const colonIdx = item.indexOf(":");
    const content = colonIdx !== -1
      ? "<strong>" + escapeHtml(item.slice(0, colonIdx + 1)) + "</strong> " + escapeHtml(item.slice(colonIdx + 1).trim())
      : escapeHtml(item);
    return "<li><span>" + content + "</span></li>";
  }).join("");
  const primaryRating = product.specs[0] ? product.specs[0][1] : "IEC 61439";
  const productImages = (product.images && product.images.length) ? product.images : (productImageMap[product.mark] || []);
  const overviewHtml = (Array.isArray(product.overview) ? product.overview : [product.overview])
    .map((para) => "<p>" + escapeHtml(para) + "</p>")
    .join("");

  const multi = productImages.length > 1;
  const galleryHtml = productImages.length ? (
    "<div class=\"product-art product-art-with-gallery\" role=\"region\" aria-label=\"" + escapeHtml(product.title) + " image gallery\">"
    + "<div class=\"product-art-hud\"><span class=\"hud-status-tag\">SPECIFICATION · " + escapeHtml(product.mark) + "</span><span class=\"hud-rating\">" + escapeHtml(primaryRating) + "</span></div>"
    + "<div class=\"product-gallery\"" + (multi ? " data-slides=\"" + escapeHtml(JSON.stringify(productImages)) + "\" data-slide-index=\"0\" tabindex=\"0\"" : "") + ">"
    + "<div class=\"gallery-main\"><img id=\"main-product-img\" src=\"" + productImages[0] + "\" alt=\"" + escapeHtml(product.title) + " switchgear assembly\" />"
    + (multi ? "<span class=\"gallery-counter\" id=\"gallery-counter\" aria-live=\"polite\">1 / " + productImages.length + "</span><button type=\"button\" class=\"gallery-nav-btn gallery-nav-prev\" aria-label=\"Previous product photo\">&#8249;</button><button type=\"button\" class=\"gallery-nav-btn gallery-nav-next\" aria-label=\"Next product photo\">&#8250;</button>" : "")
    + "<span class=\"gallery-badge\" aria-hidden=\"true\">" + escapeHtml(product.mark) + " · FORM 4B</span></div>"
    + (multi ? "<div class=\"gallery-thumbs\" role=\"tablist\" aria-label=\"Product image gallery thumbnails\">" + productImages.map((img, i) => "<button type=\"button\" class=\"gallery-thumb-btn" + (i === 0 ? " is-active" : "") + "\" data-full-src=\"" + img + "\" data-slide-index=\"" + i + "\" aria-label=\"View image " + (i + 1) + " of " + escapeHtml(product.title) + "\"" + (i === 0 ? " aria-current=\"true\"" : "") + "><img src=\"" + img + "\" alt=\"\" loading=\"lazy\" /></button>").join("") + "</div>" : "")
    + "</div>"
    + "<span class=\"art-index\">Assembly Code · " + escapeHtml(product.mark) + "</span></div>"
  ) : (
    "<div class=\"product-art\" aria-hidden=\"true\"><div class=\"product-art-hud\"><span class=\"hud-status-tag\">SPECIFICATION · " + escapeHtml(product.mark) + "</span><span class=\"hud-rating\">" + escapeHtml(primaryRating) + "</span></div><div class=\"product-art-line\"></div><div class=\"product-unit\"><div class=\"unit-top\"><span>Power Metal Works · " + escapeHtml(product.mark) + "</span><i class=\"unit-status-dot\"></i></div><div class=\"unit-face\"><div class=\"unit-screen\"><span class=\"screen-bar\"></span><b>" + escapeHtml(product.mark) + "</b></div><div class=\"unit-switches\"><i></i><i></i><i></i></div><div class=\"unit-vents\"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=\"unit-circuit\"><span class=\"circuit-wire wire-main\"></span><span class=\"circuit-wire wire-branch\"></span><span class=\"circuit-node\"></span></div></div></div><span class=\"art-index\">Assembly Code · " + escapeHtml(product.mark) + "</span></div>"
  );

  return "<main id=\"main\"><section class=\"product-hero\"><div class=\"container product-hero-grid\"><div class=\"product-copy\"><p class=\"product-family-crumbs\"><a href=\"/products/\">Products</a><span aria-hidden=\"true\">/</span>" + escapeHtml(product.family) + "</p><h1>" + escapeHtml(product.title) + "</h1><p class=\"product-lead\">" + escapeHtml(product.summary) + "</p><a class=\"button button-dark\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Discuss your application</a><p class=\"product-proof\">Project-specific configuration · Power Metal Works</p></div>" + galleryHtml + "</div></section><div class=\"container breadcrumb-row\"><a href=\"/\">Home</a><span aria-hidden=\"true\">/</span><a href=\"/products/\">Products</a><span aria-hidden=\"true\">/</span><span aria-current=\"page\">" + escapeHtml(product.shortTitle) + "</span></div><section class=\"section-block product-detail\"><div class=\"container product-detail-grid\"><div class=\"product-overview\"><h2>Engineering Purpose &amp; System Architecture</h2>" + overviewHtml + "<p class=\"catalog-note-inline\">The details on this page reflect Power Metal Works' captured public catalog. Confirm current specifications and available configurations with the engineering team.</p><div class=\"application-list\"><h3>Applications &amp; Use Cases</h3><ul>" + product.applications.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ul></div></div><div class=\"product-spec-panel\"><div class=\"spec-panel-head\"><span>TECHNICAL SCHEDULE</span><span>" + escapeHtml(product.mark) + "</span></div><h2>Verified Specifications</h2><dl>" + specs + "</dl><p>Confirm all ratings against the approved project specification.</p></div><div class=\"feature-panel\"><h2>Key Features &amp; Benefits</h2><ul class=\"feature-list\">" + features + "</ul></div></div></section>" + (related.length ? "<section class=\"related-section\"><div class=\"container\"><div class=\"section-heading\"><div><h2>Explore related solutions.</h2></div><a class=\"text-link\" href=\"/products/\">View all products</a></div><div class=\"catalog-grid related-grid\">" + related.map((item) => cardLink(item.path, item.shortTitle, item.summary, item.family, item.mark, item.specs, item.images)).join("") + "</div></div></section>" : "") + "</main>";
}

function renderArticlesList(category, title, description) {
  const normalizedCategory = String(category || "").toLocaleLowerCase("en-IN");
  const found = articles.filter((article) => !normalizedCategory
    || normalizedCategory === "electrical panels"
    || ((normalizedCategory === "manufacturer" || normalizedCategory === "tips") && article.category === "Manufacturer selection"));
  const intro = { kicker: category ? "Article Collection" : "Insights", title: title || "Ideas for Better Electrical Systems", summary: description || "Practical notes for engineers, EPC teams, and specialists who specify electrical systems." };
  return "<main id=\"main\">" + pageIntro(intro, "intro-sand") + "<section class=\"section-block\"><div class=\"container\"><div class=\"article-grid article-grid-list\">" + found.map(articleCard).join("") + "</div></div></section></main>";
}

function renderArticle(article) {
  const body = article.sections.map(([heading, copy]) => "<section class=\"article-section\"><h2>" + escapeHtml(heading) + "</h2><p>" + escapeHtml(copy) + "</p></section>").join("");
  const heroImageHtml = article.image
    ? "<div class=\"container article-hero-media\"><div class=\"article-hero-image\"><img src=\"" + article.image + "\" alt=\"" + escapeHtml(article.title) + "\" /></div></div>"
    : "";
  return "<main id=\"main\"><article class=\"article-page\"><div class=\"article-hero\"><div class=\"container article-hero-inner\"><p class=\"product-family-crumbs\"><a href=\"/electrical-panels-blog/\">Insights</a><span aria-hidden=\"true\">/</span>" + escapeHtml(article.category) + "</p><h1>" + escapeHtml(article.title) + "</h1><p class=\"article-deck\">" + escapeHtml(article.excerpt) + "</p><div class=\"article-meta\"><span>Power Metal Works Insights</span><span aria-hidden=\"true\">·</span><span>Engineering guide</span></div></div></div>" + heroImageHtml + "<div class=\"container article-layout\"><aside class=\"article-aside\"><span class=\"aside-index\">ENGINEERING NOTES<br>Power Metal Works</span><a href=\"/category/electrical-panel/\">Electrical panel guides</a><a href=\"/faqs/\">Common questions</a><a href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to the team</a></aside><div class=\"article-content\"><p class=\"article-intro\">" + escapeHtml(article.excerpt) + "</p>" + body + "<div class=\"article-source-note\"><strong>Project-specific review</strong><p>Electrical equipment should be selected against the approved drawings, applicable standards, operating conditions, and project requirements. Contact Power Metal Works to discuss a specific application.</p><a class=\"text-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Discuss a project</a></div><nav class=\"article-back\" aria-label=\"Article navigation\"><a href=\"/electrical-panels-blog/\">Back to insights</a><a href=\"/products/\">Explore products</a></nav></div></div></article></main>";
}

function renderAbout() {
  const page = staticPages["/about-vanguard-power-systems/"];
  return "<main id=\"main\">" + pageIntro(page, "intro-sand") + "<section class=\"section-block\"><div class=\"container story-grid\"><div><h2>Dependable infrastructure starts with disciplined engineering.</h2></div><div><p>Power Metal Works designs and manufactures electrical power distribution systems and control panels for industrial, commercial, infrastructure, and renewable energy projects within the Industrial Systems Division.</p><p>Its published catalog spans main power control centres, motor control centres, automatic power factor correction systems, solar balance-of-plant boards, and protection assemblies shaped to approved single-line diagrams.</p><a class=\"text-link\" href=\"/manufacturing-and-capabilities/\">See manufacturing capabilities</a></div></div></section><section class=\"facts-band facts-band-light\"><div class=\"container facts-grid\"><div class=\"fact-card\"><strong>Integrated</strong><span>sheet-metal &amp; copper<br>busbar works</span><small class=\"fact-tag\">FACILITY</small></div><div class=\"fact-card\"><strong>ISO 9001:2015</strong><span>Cert No. 26MEQY80<br>MMS &amp; EGAC accredited</span><small class=\"fact-tag\">QUALITY</small></div><div class=\"fact-card\"><strong>ERDA Tested</strong><span>IEC 61439-1 &amp; 2<br>3600 A at 800 V AC</span><small class=\"fact-tag\">STANDARDS</small></div><div class=\"fact-card\"><strong>In-house</strong><span>design, engineering<br>and testing</span><small class=\"fact-tag\">ENGINEERING</small></div></div></section>"
    + renderCertificatesSection({ isInnerPage: true })
    + "<section class=\"section-block\"><div class=\"container about-end\"><div><h2>Integrated manufacturing, busbar processing, and testing.</h2></div><div><p>Power Metal Works conducts sheet-metal fabrication, CNC electrolytic copper busbar processing, electrical assembly testing, and project-specific engineering in house prior to dispatch.</p><a class=\"button button-dark\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Contact Power Metal Works</a></div></div></section></main>";
}

const capabilityMachines = [
  {
    id: "cnc-turret-punch",
    discipline: "SHEET METAL CNC",
    model: "AMADA AC 255 NT",
    name: "AMADA AC 255 NT CNC Turret Punching Machine",
    description: "Automated CNC turret punching for CRCA, GI, and aluminum panel enclosures, instrument cutouts, ventilation louvers, and repeatable modular frame patterns.",
    spec: "High-accuracy turret tooling · Enclosure & door blanking",
    image: "/IMG/MACHINE_CNC_PUNCHING.png",
    alt: "AMADA AC 255 NT CNC Turret Punching Machine for electrical panel enclosures"
  },
  {
    id: "hydraulic-press-brake",
    discipline: "PRECISION BENDING",
    model: "AMADA RG-35S · 1.25 m",
    name: "Hydraulic Press Brake — 1.25 Meter Bending Machine",
    description: "Precision hydraulic sheet-metal bending press with digital auto-backgauge positioning across a 1.25 meter bed for tight-tolerance switchgear doors, mullions, and mounting channels.",
    spec: "1.25 m bed length · Digital auto-backgauge",
    image: "/IMG/MACHINE_BENDING_1250MM.jpg",
    alt: "AMADA RG-35S 1.25 meter hydraulic sheet-metal bending press brake"
  },
  {
    id: "busbar-processing-station",
    discipline: "COPPER & AL BUSBAR",
    model: "HYDRAULIC SET",
    name: "Busbar Cutting, Bending & Punching Station",
    description: "Dedicated hydraulic punching, clean flat shearing, and edge/flat bending heads driven by a high-pressure electric hydraulic power pack for electrolytic copper and aluminum busbars.",
    spec: "Separate cut, bend & punch heads · Electric hydraulic pump",
    image: "/IMG/MACHINE_BUSBAR_PROCESSING.png",
    alt: "Hydraulic busbar cutting, bending, and punching machine set with electric hydraulic pump"
  },
  {
    id: "fiber-laser-welder",
    discipline: "LASER JOINING",
    model: "SMARTWELD PRO",
    name: "Fiber Laser Welding Machine",
    description: "Handheld fiber laser welding system delivering smooth, low-heat-input structural and enclosure seam welds across sheet steel and stainless panels with minimal post-weld grinding.",
    spec: "Fiber laser source · Low-distortion enclosure seams",
    image: "/IMG/MACHINE_LASER_WELDING.png",
    alt: "SmartWeld Pro handheld fiber laser welding system for panel fabrication"
  },
  {
    id: "powder-coating-oven",
    discipline: "SURFACE FINISHING",
    model: "THERMAL CURING BOOTH",
    name: "Powder Coating & Thermal Curing System",
    description: "Industrial thermal curing oven with forced hot-air circulation and PID digital temperature-control panel for uniform, corrosion-resistant epoxy-polyester panel finishes.",
    spec: "PID digital thermal control · Uniform enclosure baking",
    image: "/IMG/MACHINE_POWDER_COATING.jpg",
    alt: "Industrial powder coating thermal curing oven with PID digital temperature control cabinet"
  },
  {
    id: "hv-test-bench",
    discipline: "TESTING INFRASTRUCTURE",
    model: "RATED UP TO 800 V AC",
    name: "800 V Electrical Testing & Calibration Bench",
    description: "In-house multi-circuit test console rated up to 800 V AC with six rotary regulators, breaker banks, phase-sequence indication, and calibrated analog/digital metering for routine factory inspection.",
    spec: "Factory testing facility · Up to 800 V AC functional & metering checks",
    image: "/IMG/MACHINE_TESTING_800V.jpg",
    alt: "800 V electrical testing and calibration bench with meters, rotary regulators, and MCB bays"
  }
];

function renderManufacturing() {
  const page = staticPages["/manufacturing-and-capabilities/"];
  const capabilities = [["Fabrication and manufacturing", "CNC turret punching, 1.25 m hydraulic bending, laser welding, copper busbar processing, and powder-coating curing."], ["Testing capabilities", "800 V AC factory routine testing bench plus ERDA-verified temperature rise and short-circuit validation up to 3600 A at 800 V AC."], ["Design and engineering", "Single-line diagrams, enclosure layouts, busbar sizing, thermal analysis, protection coordination, and custom configuration."]];
  const machineCardsHtml = capabilityMachines.map((machine) =>
    "<article class=\"machine-card\">"
    + "<div class=\"machine-card-top\">"
    + "<span class=\"machine-discipline\">" + escapeHtml(machine.discipline) + "</span>"
    + "<span class=\"machine-model\">" + escapeHtml(machine.model) + "</span>"
    + "</div>"
    + "<div class=\"machine-media\"><img src=\"" + machine.image + "\" alt=\"" + escapeHtml(machine.alt) + "\" width=\"480\" height=\"360\" loading=\"lazy\" /></div>"
    + "<div class=\"machine-body\">"
    + "<h3>" + escapeHtml(machine.name) + "</h3>"
    + "<p>" + escapeHtml(machine.description) + "</p>"
    + "<span class=\"machine-spec\">" + escapeHtml(machine.spec) + "</span>"
    + "</div>"
    + "</article>"
  ).join("");
  return "<main id=\"main\">" + pageIntro(page, "intro-ink")
    + "<section class=\"section-block\"><div class=\"container manufacturing-lead\"><figure class=\"facility-photo\"><img src=\"/IMG/AMF_PANEL.jpg\" alt=\"Automatic Mains Failure switchgear assembly during factory inspection\" width=\"520\" height=\"360\" loading=\"lazy\" /><figcaption>Automatic Mains Failure &amp; LT Switchboard · Routine Verification</figcaption></figure><div><h2>Control across design, fabrication, and testing.</h2><p>Power Metal Works operates an integrated manufacturing facility and engineering department covering the complete panel lifecycle. The engineering team establishes the scope and routine inspection plan for each approved project.</p><div class=\"standard-tags\"><span>ISO 9001:2015 (Cert No. 26MEQY80)</span><span>IEC 61439-1/2 Verified Assemblies</span><span>3600 A ERDA Tested (800 V AC)</span></div></div></div><div class=\"container capability-cards\">" + capabilities.map((item) => "<article><h3>" + escapeHtml(item[0]) + "</h3><p>" + escapeHtml(item[1]) + "</p></article>").join("") + "</div></section>"
    + "<section class=\"section-block machinery-section\" id=\"in-house-machinery\" aria-labelledby=\"machinery-heading\"><div class=\"container\"><div class=\"machinery-header\"><div><h2 id=\"machinery-heading\">In-house machinery and testing facilities.</h2><p class=\"machinery-lead\">Every enclosure, busbar assembly, powder-coated frame, and wired switchboard is fabricated and routinely verified on site using dedicated CNC, hydraulic, thermal, and 800 V electrical test equipment.</p></div><span class=\"machinery-count\">6 FACILITY SYSTEMS</span></div><div class=\"machine-grid\">" + machineCardsHtml + "</div></div></section>"
    + "<section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><h2>Discuss engineering scope and testing requirements.</h2></div><a class=\"button button-accent\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Contact the team</a></div></section></main>";
}

function renderContact() {
  const page = staticPages["/contact-us-electrical-panel-manufacturer-in-india/"];
  const productOptions = productData
    .map((product) => "<option value=\"" + escapeHtml(product.title) + "\">" + escapeHtml(product.title) + "</option>")
    .join("");

  return "<main id=\"main\">"
    + pageIntro(page, "intro-sand")
    + "<section class=\"section-block contact-enquiry-section\">"
    + "<div class=\"container contact-sales-grid\">"
    + "<div class=\"contact-form-column\">"
    + "<div class=\"enquiry-card\">"
    + "<div class=\"enquiry-card-header\">"
    + "<h2>Submit Your Project Requirements</h2>"
    + "<p>Complete the form below and our sales engineering specialists will analyze your single-line diagram and load specifications.</p>"
    + "</div>"
    + "<form id=\"sales-enquiry-form\" class=\"enquiry-form\" novalidate>"
    + "<div id=\"form-status-banner\" class=\"form-status-banner\" role=\"status\" aria-live=\"polite\" hidden></div>"
    + "<div class=\"form-row-2\">"
    + "<div class=\"form-group\">"
    + "<label for=\"fullName\">Full Name <span class=\"required-indicator\" aria-hidden=\"true\">*</span></label>"
    + "<input type=\"text\" id=\"fullName\" name=\"fullName\" required placeholder=\"Rahul Varude\" autocomplete=\"name\" />"
    + "<span class=\"field-error\" id=\"fullName-error\" role=\"alert\"></span>"
    + "</div>"
    + "<div class=\"form-group\">"
    + "<label for=\"companyName\">Company Name <span class=\"required-indicator\" aria-hidden=\"true\">*</span></label>"
    + "<input type=\"text\" id=\"companyName\" name=\"companyName\" required placeholder=\"Power Metal Works\" autocomplete=\"organization\" />"
    + "<span class=\"field-error\" id=\"companyName-error\" role=\"alert\"></span>"
    + "</div>"
    + "</div>"
    + "<div class=\"form-row-2\">"
    + "<div class=\"form-group\">"
    + "<label for=\"businessEmail\">Business Email <span class=\"required-indicator\" aria-hidden=\"true\">*</span></label>"
    + "<input type=\"email\" id=\"businessEmail\" name=\"businessEmail\" required placeholder=\"name [at] company.com\" autocomplete=\"email\" />"
    + "<span class=\"field-error\" id=\"businessEmail-error\" role=\"alert\"></span>"
    + "</div>"
    + "<div class=\"form-group\">"
    + "<label for=\"contactNumber\">Contact Number <span class=\"required-indicator\" aria-hidden=\"true\">*</span></label>"
    + "<input type=\"tel\" id=\"contactNumber\" name=\"contactNumber\" required placeholder=\"Business contact number\" autocomplete=\"tel\" />"
    + "<span class=\"field-error\" id=\"contactNumber-error\" role=\"alert\"></span>"
    + "</div>"
    + "</div>"
    + "<div class=\"form-group\">"
    + "<label for=\"inquiryFor\">Inquiry For <span class=\"required-indicator\" aria-hidden=\"true\">*</span></label>"
    + "<div class=\"select-wrapper\">"
    + "<select id=\"inquiryFor\" name=\"inquiryFor\" required>"
    + "<option value=\"\" disabled selected>-- Select Product or Enquiry Type --</option>"
    + productOptions
    + "<option value=\"General Enquiry\">General Enquiry</option>"
    + "<option value=\"Other\">Other</option>"
    + "</select>"
    + "</div>"
    + "<span class=\"field-error\" id=\"inquiryFor-error\" role=\"alert\"></span>"
    + "</div>"
    + "<div class=\"form-actions\">"
    + "<button type=\"submit\" id=\"enquiry-submit-btn\" class=\"button button-dark enquiry-submit-btn\">"
    + "<span class=\"btn-spinner\" aria-hidden=\"true\"></span>"
    + "<span class=\"btn-label\">Submit Enquiry</span>"
    + "</button>"
    + "</div>"
    + "</form>"
    + "</div>"
    + "</div>"
    + "<aside class=\"contact-aside-column\">"
    + "<div class=\"direct-email-card\">"
    + "<span class=\"direct-email-badge\">DIRECT SALES DESK</span>"
    + "<h3>Prefer email?</h3>"
    + "<p>Contact our sales team directly at: <a class=\"direct-email-link\" href=\"mailto:sales@powermetal.com\">sales@powermetal.com</a></p>"
    + "<p class=\"direct-email-sub\">Share your single-line diagram (SLD), equipment specifications, or tender bill of quantities (BOQ) directly for an expedited technical review.</p>"
    + "</div>"
    + "<div class=\"sales-scope-card\">"
    + "<h3 class=\"sales-scope-heading\">What our engineering team assists with</h3>"
    + "<ul class=\"sales-scope-list\">"
    + "<li><strong>Technical SLD Evaluation</strong><span>Review of system busbar kA fault withstand, incomer ACB sizing, and protection trip units.</span></li>"
    + "<li><strong>Tender & Standard Compliance</strong><span>IEC 61439-1/2, IS 8623, CPRI/ERDA type testing, and Form 4B segregation validation.</span></li>"
    + "<li><strong>Detailed Quotation & Dispatch Timelines</strong><span>Itemized switchgear pricing, approval drawings, and fabrication milestones.</span></li>"
    + "</ul>"
    + "</div>"
    + "</aside>"
    + "</div>"
    + "</section>"
    + "</main>";
}

function renderCareers() {
  const page = staticPages["/careers/"];
  return "<main id=\"main\">" + pageIntro(page, "intro-ink") + "<section class=\"section-block\"><div class=\"container careers-grid\"><div><h2>Help build systems for dependable power distribution.</h2><p>Power Metal Works' public careers page describes work across electrical engineering and renewable energy solutions, guided by integrity, inclusivity, innovation, care, and trust.</p></div><div class=\"values-list\"><article><div><h3>Integrity</h3><p>Transparency, ethical conduct, and accountability across engineering and customer commitments.</p></div></article></div></div></section><section class=\"contact-strip\"><div class=\"container contact-strip-inner\"><div><h2>Opportunities and application details</h2><p class=\"careers-note\">This preview lists no live vacancies or direct application contact details. Check Power Metal Works' current official channels for openings.</p></div></div></section></main>";
}

function renderFaqs() {
  const page = staticPages["/faqs/"];
  const items = [
    ["How do I choose an electrical panel manufacturer for project tenders?", "Review proven experience with your voltage level, CPRI/ERDA type-test certificates, and Form 4B compartmentalization capabilities. Verify fabrication infrastructure, short-circuit withstand (kA), and DISCOM compliance. Share the single-line diagram and load schedule early for engineering alignment."],
    ["What types of panels does Power Metal Works manufacture?", "Low-voltage power products include power control centres up to 6300 A and motor control centres up to 3200 A. The range also includes AMF changeover, APFC capacitor, and VFD panels. Solar equipment includes combiner and monitoring boxes up to 1500 V DC, AC and DC distribution boards, and disconnect boxes."],
    ["Are panels compliant with IEC 61439 and applicable national standards (IS)?", "Yes, designs comply with IEC 61439-1/2 and applicable national standards (IS). Assemblies incorporate verified busbar clearances, dielectric withstand ratings, and CPRI and ERDA type-testing parameters."],
    ["Can panels be customized to project single line diagrams (SLD)?", "Every panel is tailored to the project single-line diagram. Design options include incomer ACB ratings, feeder counts, top or bottom cable entry, metering telemetry, and Form 3B or Form 4B internal segregation."],
    ["What is the significance of Form 4B segregation in LT panels?", "Form 4B provides complete physical separation between busbars, functional feeder units, and external cable terminations. This compartmentalization protects operating personnel and prevents short-circuit faults from propagating across adjacent sections."],
    ["What do solar ACDB and DCDB panels do?", "A DC Distribution Board (DCDB) collects string outputs from multiple SCBs with gPV fuse and surge protection up to 1500 V DC. An AC Distribution Board (ACDB) consolidates inverter feeds with MCCB/ACB protection and energy metering for transformer dispatch."],
    ["How does an APFC panel prevent DISCOM power factor penalties?", "An APFC panel measures instantaneous reactive current and automatically stages heavy-duty capacitor banks through detuned harmonic filtering reactors. This automatic compensation maintains a power factor between 0.98 and 0.99 and eliminates utility low power factor surcharges."],
    ["Where is Power Metal Works' manufacturing and testing facility located?", "Power Metal Works operates an integrated panel manufacturing and testing facility equipped for sheet-metal fabrication, CNC copper busbar processing, powder coating, and routine/type electrical testing."],
    ["How do I prepare a technical enquiry for quotation?", "Assemble the single-line diagram (SLD), connected load schedule, prospective fault level (kA), and ambient site conditions. Include preferred switchgear component brands and project delivery milestones before submitting your enquiry."]
  ];
  return "<main id=\"main\">" + pageIntro(page, "intro-sand") + "<section class=\"section-block\"><div class=\"container faq-layout\"><aside><p class=\"faq-aside-lead\">Have a project-specific question?</p><a class=\"text-link\" href=\"/contact-us-electrical-panel-manufacturer-in-india/\">Talk to Power Metal Works</a></aside><div class=\"faq-list\">" + items.map(([question, answer], index) => "<details" + (index === 0 ? " open" : "") + "><summary><span>" + escapeHtml(question) + "</span><span class=\"faq-plus\" aria-hidden=\"true\"></span></summary><div><p>" + escapeHtml(answer) + "</p></div></details>").join("") + "</div></div></section></main>";
}

function layout(page, pathname, bodyHtml) {
  const canonical = publicUrl(pathname);
  const ogType = articleByPath.has(pathname) ? "article" : "website";
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#0b1d22\"><meta name=\"robots\" content=\"index, follow, max-image-preview:large\"><meta name=\"description\" content=\"" + escapeHtml(page.description) + "\"><link rel=\"canonical\" href=\"" + escapeHtml(canonical) + "\"><meta property=\"og:type\" content=\"" + ogType + "\"><meta property=\"og:site_name\" content=\"Power Metal Works\"><meta property=\"og:title\" content=\"" + escapeHtml(page.metaTitle || (page.title + " | Power Metal Works")) + "\"><meta property=\"og:description\" content=\"" + escapeHtml(page.description) + "\"><meta property=\"og:url\" content=\"" + escapeHtml(canonical) + "\"><title>" + escapeHtml(page.metaTitle || (page.title + " | Power Metal Works")) + "</title><link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.svg\"><link rel=\"stylesheet\" href=\"/public-site.css\"><script defer src=\"/site-interactions.js\"></script></head><body class=\"public-site\">" + bodyHtml + "</body></html>";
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
  else if (productByPath.has(resolution.path)) { const product = productByPath.get(resolution.path); page = { title: product.title, metaTitle: product.title + " | Power Metal Works", description: product.summary }; body = renderProduct(product); }
  else if (articleByPath.has(resolution.path)) { const article = articleByPath.get(resolution.path); page = { title: article.title, metaTitle: article.title + " | Power Metal Works", description: article.description }; body = renderArticle(article); }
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
    title: page.metaTitle || (page.title + " | Power Metal Works"),
    description: page.description,
    canonical: publicUrl(resolution.path),
    openGraphType: articleByPath.has(resolution.path) ? "article" : "website",
    bodyHtml: header(resolution.path) + body + footer()
  };
}

export function renderPublicRequest(pathname, searchParams = new URLSearchParams()) {
  const page = getPublicPage(pathname, searchParams);
  if (page.type === "retired") return renderRetiredPage();
  if (page.type === "not-found") return renderNotFoundPage();
  if (page.type !== "page") return page;
  return { type: "html", status: 200, body: layout({ title: page.title, description: page.description, metaTitle: page.title }, page.path, page.bodyHtml), contentType: "text/html; charset=utf-8" };
}

export function renderRetiredPage() {
  const page = { title: "This Archive Has Been Retired", metaTitle: "Page Retired | Power Metal Works", description: "This author archive is retired and no longer available." };
  const body = "<main id=\"main\"><section class=\"page-intro intro-ink\"><div class=\"container intro-inner\"><div><h1>This Archive Has Been Retired</h1><p class=\"intro-summary\">The former WordPress author archive has been retired and is no longer published. Browse Power Metal Works' current insights or return to the home page.</p><a class=\"button button-accent\" href=\"/electrical-panels-blog/\">Browse insights</a></div></div></section></main>";
  return { type: "html", status: 410, contentType: "text/html; charset=utf-8", body: "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"description\" content=\"This author archive is retired and no longer available.\"><title>" + escapeHtml(page.metaTitle) + "</title><link rel=\"stylesheet\" href=\"/public-site.css\"></head><body class=\"public-site\">" + header("") + body + footer() + "</body></html>" };
}

export function renderNotFoundPage() {
  const page = { title: "Page Not Found", description: "The page you requested could not be found." };
  const body = "<main id=\"main\"><section class=\"page-intro intro-sand\"><div class=\"container intro-inner\"><div><h1>Page Not Found (404)</h1><p class=\"intro-summary\">The address may have changed. Browse the product catalog or return to Power Metal Works' home page.</p><a class=\"button button-dark\" href=\"/\">Back to home</a></div></div></section></main>";
  return { type: "html", status: 404, contentType: "text/html; charset=utf-8", body: "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"description\" content=\"" + page.description + "\"><title>" + page.title + " | Power Metal Works</title><link rel=\"stylesheet\" href=\"/public-site.css\"></head><body class=\"public-site\">" + header("") + body + footer() + "</body></html>" };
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
