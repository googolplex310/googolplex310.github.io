/* EDIT HERE: add public contact links and put your résumé PDF in assets/. */
const profile = {
  name: 'Jonathan Lopez',
  role: 'Electronics & Digital Hardware Design Engineer',
  bio: 'Computer engineer and Physics graduate with hands-on experience in analog and digital hardware design, FPGA platforms, and electronics verification for multidisciplinary engineering projects.',
  github: 'https://github.com/googolplex310', linkedin: 'https://www.linkedin.com/in/jonathanlopez-/', email: 'jonathan.lopez1310@gmail.com', resume: '' // e.g. assets/resume.pdf
};
/* EDIT HERE: project records. Add real evidence and approved images as available. */
const projects = [
  {id:'fpgaQuantum',title:'FPGA-Based Programmable Pulse Sequencer',category:'Digital hardware',status:'Pre-planning',statusColor: 'yellow',icon:'activity',featured:false,summary:'...',tags:['RF','VNA','S-Band','Test Plans'],goal:'Develop traceable test procedures for communications hardware.',work:['Reviewed connector and frequency requirements','Defined measurement approach and acceptance criteria','Investigated VNA measurements'],evidence:'Add authorized test plans and measured results only after verification.',next:'Record approved limits and test evidence when available.'},
  {id:'basicAnalog',title:'Analog, Digital, and Mixed-Signal Hardware Design: Progressive System Integration',category:'Electronics design',status:'Personal Project · In Progress',statusColor: 'green',image:'assets/CIRCUIT_BOARD.avif',imageZoom: 1.4,imageFit: "contain",imageBackground: "#FFFFFF",icon:'activity',featured:true,summary:'Systematic circuit development using analog, digital, and mixed-signal design principles with standardized verification techniques.',tags:['Circuit Design','Python','LTspice','Measuring Equipment','Verification'],goal:'Develop traceable test procedures for communications hardware.',work:['Reviewed connector and frequency requirements','Defined measurement approach and acceptance criteria','Investigated VNA measurements'],evidence:'Add authorized test plans and measured results only after verification.',next:'Record approved limits and test evidence when available.'},
  {id:'riscv',title:'32-bit RISC-V Processor on Nexys A7',category:'Digital hardware',status:'Personal Project · In Progress',statusColor: 'green',image:'assets/RISC_V.png',icon:'cpu',featured:true,summary:'Modular RISC-V datapath development in Verilog, with exhaustive testbenching, formal verification, and on-board validation.',tags:['Icarus Verilog','RISC-V ISA','AI-assisted Engineering','Design Verification & Validation','Nexys A7'],goal:'Develop a RISC-V processor from individual hardware modules toward an integrated datapath.',work:['Register file and data memory modules','Program counter / instruction fetch development','Component-level testbenches and waveform analysis'],evidence:'Add RTL diagrams, simulation waveforms and self-checking test reports as they become available.',next:'Integrate the datapath and control logic; verify supported instructions before claiming FPGA implementation.'},
  {id:'sharksat',title:'SharkSat | CubeSat Development',category:'Electronics design',status:'Team Project · In Progress',statusColor: 'green',image:'assets/SHARKSAT_LOGO_NEW.jpg',icon:'board',featured:true,summary:'Contributed across CubeSat communications, avionics, and power subsystems, assisting in schematic design, quality control teams, and onboarding.',tags:['Avionics Hardware Design','Schematic Design & Analysis', 'Quality Control', 'RF Hardware', 'Test Plan Development'],goal:'Facilitate CubeSat development across multiple domains, including schematic design reviews, power electronics, and RF hardware testing.',work:['Collaborated with on-board computer and mocksat (mock-board) PCB design, scrutinizing part selection, and examining ESD safety measures.','Conducted external crystal oscillator selection and trade-off analysis.','Non-volatile memory part research and selection, specifically for space applications in low-earth orbit (LEO) supporting a Triple Modular Redundancy scheme.', 'Designed test plans for arriving RF hardware, namely the EXA SSA01 S-band antenna and NanoCom AX2150 S-band transceiver to facilitate hardware validation for in-house applications.', 'Authored primer documentation, targeted for newly-joined members, on GNU Radio to expedite onboarding and improve member retention.', 'Promoted verification of commercial-off-the-shelf CubeSat electrical power system (SOLO-EPS) using scripts for conducting automated bench testing.', 'Leveraged generative AI tools (LLMs) to optimize broad research, accelerate script-writing and bench testing for power electronics.'],evidence:'',

    documents: [
    {
        title: "GNU Radio Primer Documentation",
        description: "Technical Documentation",
        format: "PDF",
        icon: "paper",
        file: "assets/documents/SHARKSAT/GNU_Radio_Installation_and_Lab_Guide.pdf"
    }],
    
    
    next:'Follow up with Winter session OBC finalization, consolidate documentation and actionable results meeting project demands for internal record-tracking. (UPDATED 12/06/2026)'},
  //{id:'analog',title:'Analog Function Generator',category:'Electronics design',status:'In development',image:'assets/analog.webp',icon:'wave',featured:true,summary:'Exploration of timer, integrator and filter circuits through LTspice simulation and bench experiments.',tags:['Analog Design','Op-Amps','LTspice','Testing'],goal:'Develop and characterize square, triangle and sine-wave generation stages.',work:['555 timer and integrator circuit experiments','Supply decoupling and waveform troubleshooting','Sallen–Key filter design exploration'],evidence:'Add circuit schematics, measured waveforms and theory-versus-measurement comparisons.',next:'Characterize the integrated generator and quantify output performance.'},
  //{id:'eps',title:'CubeSat EPS Test Development',category:'Verification',status:'In Development',icon:'activity',summary:'I²C telemetry and power distribution test development using an Arduino Uno and simulated EPS interface.',tags:['I²C','Arduino','Telemetry','Test Development'],goal:'Prepare a repeatable test approach for the satellite electrical power system.',work:['Investigated telemetry buffer limitations','Developed simulated communication and test routines','Identified missing vendor protocol and acceptance information'],evidence:'Add simulator logs and approved test procedures; simulated results are not physical EPS qualification.',next:'Confirm vendor protocol and electrical interface before physical tests.'},
  //{id:'tiva',title:'TM4C123 Embedded System',category:'Embedded systems',status:'Course project',icon:'code',summary:'Integrated RGB sensing, IMU tilt, servo actuation, LCD and UART on a Tiva C microcontroller.',tags:['C','TM4C123','I²C','UART'],goal:'Integrate sensing, actuation and user feedback in an embedded system.',work:['RGB sensor and IMU interface','Servo control and LCD feedback','UART reporting and peripheral module tests'],evidence:'Add demo photos, firmware excerpts and integration test results.',next:'Curate existing project documentation and identify any remaining verification gaps.'},
  //{id:'sband',title:'S-Band Communications Verification',category:'Verification',status:'Test planning',icon:'activity',summary:'Antenna and transceiver verification planning, connector interfaces and return-loss considerations.',tags:['RF','VNA','S-Band','Test Plans'],goal:'Develop traceable test procedures for communications hardware.',work:['Reviewed connector and frequency requirements','Defined measurement approach and acceptance criteria','Investigated VNA measurements'],evidence:'Add authorized test plans and measured results only after verification.',next:'Record approved limits and test evidence when available.'},
  {id:'crab',title:'\'CrabZerver:\' Senior Design Project',category:'Embedded systems',status:'Team Project · Completed',statusColor: 'blue',image: "assets/CRAB_STOCK.jpg",imageZoom: 0.80,imageFit: "contain",imageBackground: "#FFFFFF",icon:'code',summary:'Embedded Systems engineer lead in a team-oriented senior capstone project designing a prototyped, marketable platform for efficient crab-pot farming.',tags:['Raspberry Pi 5','Python','OpenCV','YOLOv8','Ethernet','Product Development','Embedded Systems'],goal:'Implement a functional design capable of trap monitoring in marine environments and image data transfer to a webserver.',work:['Evaluated embedded system architectures and point-to-point communication interfaces, implementing marine-grade Ethernet connectivity for underwater-to-surface data transmission following a comparative analysis of fiber-optic alternatives.','Conducted hardware trade studies balancing computational performance, power consumption, environmental ruggedness, and cost constraints.','Integrated a Raspberry Pi 5 and 12 MP Camera Module 3, developing a real-time object detection pipeline using Python, OpenCV, Picamera2, and YOLOv8.', 'Adapted YOLOv8n for ARM-based embedded hardware through NCNN conversion, implementing automated image selection based on object count, inference speed, and image sharpness.','Characterized thermal performance across three operating conditions for a field-deployable embedded system, identifying a 35.6°C temperature rise within 120 seconds of onboard AI inference and mitigating computational demands through server-side processing.','Designed and soldered LED illumination circuitry, evaluating optical performance under 3.3 V and 5 V supply conditions for improved luminosity and minimal lens glare.','Conducted subsystem verification and troubleshooting, resolving image processing and model input configuration issues and demonstrating crab detection under controlled underwater conditions.'],evidence:'',
    documents: [
    {
        title: "Embedded Systems Lead Contributions Report",
        description: "Technical Documentation",
        format: "PDF",
        icon: "paper",
        file: "assets/documents/CRABZERVER/CRABZERVER_LEAD_SUMMARY.pdf"
    }],
    next:'None - project completed and archived.'},
  {id:'rocket',title:'BLT | Liquid Rocket Development',category:'Embedded systems',status:'Team Experience · Completed',statusColor: 'blue',image:'assets/CSULB_BLT_LOGO.png',imageZoom: 0.90,imageFit: "contain",imageBackground: "#FFFFFF",icon:'board',summary:'Supported BLT avionics as a technician co-designing circuitry, performed basic soldering, and benchtop testing for verifying in-house designs.',tags:['Soldering','Oscilloscopes','Continuity Testing','Circuit Design'],goal:'Support BLT\'s avionics team in liquid rocket hardware development and preparation under directives from the subsystem lead.',work:['Assisted team lead with wiring, soldering, and continuity testing.','Co-designed a capacitor discharge ignition circuit (CDIC), supporting e-match ignition of the club\'s propietary liquid rocket (Theseus).','Verified CDIC design through repeatability testing, utilizing DMM, benchtop power supplies, and oscilloscopes for rectifying e-match ignition problems from previous test iterations.'],evidence: '',

documents: [
    {
        title: "CDIC Testing Procedural Documentation",
        description: "Technical Documentation",
        format: "PDF",
        icon: "paper",
        file: "assets/documents/BLT/Copy of C.D.I.C Test Procedure.pdf"
    }],

    videos: [
    {
        title: "CDIC Testing",
        description: "Live Demo 1",
        file: "assets/videos/BLT/CDIC.mp4"
    }], 
    next: 'None - project experience satisfied and archived.'}
];
const focusAreas = [
 {icon:'code',title:'FPGA & Digital Design',description:'Vivado, Verilog, RTL Design, GTKWave, VS Code, Yosys'},
 {icon:'cpu',title:'PCB & Circuit Design',description:'Altium & LTspice'},
 {icon:'wave',title:'Communications & Signal Processing',description:'I²C, UART, SPI, CAN, Ethernet, Bluetooth, Wi-Fi, GNU Radio'},
 {icon:'board',title:'Hardware Test & Validation',description:'Python, Test and Measuring Equipment, Quality Control'}
];
const experience = [
    {
        title: "SharkSat | CubeSat Development Team @ CSULB",
        subtitle: "RF Technician, Hardware Test Automation Engineer, and PCB Designer",
        description: "Collaborated across multiple domains for CSULB's CubeSat development team, contributing to RF hardware testing, component qualification for incoming commercial-off-the-shelf products of power systems, and schematic-level analysis and PCB design with attention to quality control.",

        skills: [
            { name: "Altium Designer", type: "design" },
            { name: "Schematic Analysis and Design", type: "design" },
            { name: "I²C", type: "embedded" },
            { name: "Test Plan Development", type: "testing" },
            { name: "Component Qualification", type: "testing" },
            { name: "Automated Bench Testing", type: "testing" }
        ]
    },

    {
        title: "Beach Launch Team | Liquid Rocket Development @ CSULB",
        subtitle: "Avionics Technician",
        description: "Supported prototyping and validation through soldering, continuity testing, and circuit design and analysis using benchtop lab equipment.",

        skills: [
            { name: "Soldering", type: "design" },
            { name: "Circuit Design and Testing", type: "design" },
            { name: "Oscilloscopes", type: "embedded" },
            { name: "Quality Control", type: "testing" },
            { name: "Continuity Testing", type: "testing" }
        ]
    },

    {
        title: "NASA Community College Aerospace Scholars (NCAS)",
        subtitle: "NCAS Participant · Enrichment Experience",
        description: "Led a concept study through NASA's enrichment program, NCAS, concerning habitation methodologies, and collaborative macro-level engineering management simulated through a gamified spaceflight operation.",
        
        skills: [
            { name: "Systems Engineering", type: "systems" },
            { name: "Mission Planning", type: "systems" },
            { name: "Research", type: "design" },
            { name: "Team Collaboration", type: "systems" }
        ],

          phases: [
            {
                number: "01",
                icon: "research",
                type: "design",

                title: "Artemis Missions Concept Study",

                subtitle: "Mission Feasibility and Trade-off Analysis",

                description: "Developed a concept study investigating habitation methodologies supporting long-duration Artemis missions, incorporating technical feedback from program mentors.",

                documents: [
                    {
                        title: "Artemis Habitation Concept Study",
                        description: "Technical research paper",
                        format: "PDF",
                        icon: "paper",
                        file: "assets/documents/ncas/j.lopez_option2 (1).pdf"
                    }
                ],

                skills: [
                    { name: "Technical Research", type: "design" },
                    { name: "Conceptual Design", type: "design" },
                    { name: "Literature Review", type: "design" },
                    { name: "Technical Documentation", type: "design" },
                    { name: "Systems Engineering Fundamentals", type: "systems" }
                ]
            },
            {
                number: "02",
                icon: "mission",
                type: "systems",

                title: "Collaboration & Mission Simulation",

                subtitle: "System-level and Project-level Decision-making",

                description: "Collaborated with national NCAS participants in a simulated spaceflight mission, and presented findings and deliberation on balancing technological capabilities, resource allocation, budget limitations, and project deadlines.",

                documents: [
                    {
                        title: "Mission Presentation (PDF)",
                        description: "Collaborative team presentation",
                        format: "PDF",
                        icon: "presentation",
                        file: "assets/documents/ncas/mission-presentation.pdf"
                    },
                ],

                skills: [
                    { name: "Mission Planning", type: "systems" },
                    { name: "Engineering Management", type: "systems" },
                    { name: "Resource Allocation", type: "systems" },
                    { name: "Team Collaboration", type: "systems" },
                    { name: "Trade-off Analysis", type: "design" }
                ]
            }
],



outcome: "Advanced to Phase II following concept study evaluation and contributed to a successful simulated mission within the team's allotted budget."
    }
];
const phaseIcons = {
    research: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.6"
             stroke-linecap="round" stroke-linejoin="round">

            <path d="M12 7v14"/>
            <path d="M3 4c4-1 6 0 9 3
                     3-3 5-4 9-3v14
                     c-4-1-6 0-9 3
                     -3-3-5-4-9-3z"/>
        </svg>
    `,

    mission: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.6"
             stroke-linecap="round" stroke-linejoin="round">

            <path d="M12 16l-4-4
                     C10 5 15 2 22 2
                     c0 7-3 12-10 14z"/>

            <circle cx="16" cy="8" r="2"/>

            <path d="M8 12H4l-2 6 7-2"/>
            <path d="M12 16v4l-6 2 2-7"/>
        </svg>
    `
};
const experienceDocuments = items => {

    if (!items || items.length === 0) {
        return "";
    }

    return `
        <div class="supporting-documents">

            <h4 class="documents-heading">
                Supporting Documentation
            </h4>

            ${items.map(doc => `

                <div class="document-card">

                    <div class="document-header">

                        <div class="document-icon document-${esc(doc.icon)}">
                            <svg viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 stroke-width="1.6"
                                 stroke-linecap="round"
                                 stroke-linejoin="round">

                                <path d="M14 2H6a2 2 0 0 0-2 2v16
                                         a2 2 0 0 0 2 2h12
                                         a2 2 0 0 0 2-2V8z"/>

                                <path d="M14 2v6h6"/>
                                <path d="M8 13h8"/>
                                <path d="M8 17h8"/>

                            </svg>
                        </div>

                        <div class="document-info">

                            <h4>${esc(doc.title)}</h4>

                            <p>
                                ${esc(doc.description)}
                                · ${esc(doc.format)}
                            </p>

                        </div>

                    </div>

                    <div class="document-actions">

    ${doc.format.toUpperCase() === "PDF" ? `

    <button
        type="button"
        class="document-button document-preview"
        aria-expanded="false">

        Preview PDF ▾

    </button>

` : ""}

</div>


${doc.format.toUpperCase() === "PDF" ? `

    <div class="pdf-preview-container" inert>

    <div class="pdf-preview-inner">

        <iframe
            class="pdf-viewer"
            data-src="${esc(doc.file)}"
            title="${esc(doc.title)}">

        </iframe>

    </div>

</div>

` : ""}

    <p class="document-disclaimer">
    Provided for professional evaluation only.
    Redistribution without permission is prohibited.
    Full documentation available upon request.
</p>

                </div>

            `).join("")}

        </div>
    `;
};
const projectVideos = items => {

    if (!items || items.length === 0) {
        return "";
    }

    return `
        <div class="supporting-documents">

            <h4 class="documents-heading">
                Video Demonstration
            </h4>

            ${items.map(video => `

                <div class="document-card video-card">

                    <div class="document-header">

                        <div class="document-icon document-video">

                            <svg viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 stroke-width="1.6"
                                 stroke-linecap="round"
                                 stroke-linejoin="round">

                                <rect x="3" y="5"
                                      width="13" height="14"
                                      rx="2"/>

                                <path d="M16 10l5-4v12l-5-4"/>

                            </svg>

                        </div>

                        <div class="document-info">

                            <h4>${esc(video.title)}</h4>

                            <p>
                                ${esc(video.description)} · MP4
                            </p>

                        </div>

                    </div>

                    <div class="document-actions">

                        <button
                            type="button"
                            class="document-button video-preview"
                            aria-expanded="false">

                            Watch Demonstration ▾

                        </button>

                    </div>

                    <div class="video-preview-container" inert>

                        <div class="video-preview-inner">

                            <video
                                class="project-video"
                                data-src="${esc(video.file)}"
                                controls
                                controlslist="nodownload"
                                preload="none"
                                playsinline
                                aria-label="${esc(video.title)}">

                                Your browser does not support
                                video playback.

                            </video>

                        </div>

                    </div>

                    <p class="document-disclaimer">
                        Provided for professional evaluation only.
                        Redistribution without permission is prohibited.
                    </p>

                </div>

            `).join("")}

        </div>
    `;
};
const experienceDetails = e => {

    // Do not render expandable content if no phases exist.

    if (!e.phases || e.phases.length === 0) {
        return "";
    }

    return `
        <details class="experience-details">

            <summary class="experience-summary">

                <span class="expand-label">
                    <span class="label-closed">
                        Explore Experience
                    </span>

                    <span class="label-open">
                        Collapse Experience
                    </span>
                </span>

                <span class="phase-count">
                    ${e.phases.length}
                    ${e.phases.length === 1 ? "phase" : "phases"}
                </span>

                <span class="expand-chevron"></span>

            </summary>

            <div class="experience-expanded">

                ${e.phases.map(phase => `

                    <section class="experience-phase">

                        <div class="phase-icon tag-${esc(phase.type)}">
                            ${phaseIcons[phase.icon] || ""}
                        </div>

                        <div class="phase-content">

                            <span class="phase-number">
                                PHASE ${esc(phase.number)}
                            </span>

                            <h3>${esc(phase.title)}</h3>

                            <p class="phase-subtitle">
                                ${esc(phase.subtitle)}
                            </p>

                            <p class="phase-description">
                                ${esc(phase.description)}
                            </p>

                            ${experienceTags(phase.skills || [])}
                            ${experienceDocuments(phase.documents || [])}

                        </div>

                    </section>

                `).join("")}

                ${e.outcome ? `

                    <!-- <div class="experience-outcome">

                        <h3>Program Outcome</h3>

                        <p>${esc(e.outcome)}</p>

                    </div> -->

                ` : ""}

            </div>

        </details>
    `;
};
const education = [
    {
        title: "B.S. in Computer Engineering",
        subtitle: "California State University, Long Beach · May 2026",
        honors: "Magna Cum Laude"
    },
    {
        title: "B.A. in Physics",
        subtitle: "California State University, Long Beach · May 2026",
        honors: "Magna Cum Laude"
    }
];
const academics = {
    cumulativeGPA: "3.885",
    institutionalGPA: "3.830",
    transferGPA: "3.926",
    scale: "4.00",

    presidentsList: [
        "Spring 2023",
        "Spring 2024",
        "Fall 2024",
        "Spring 2025"
    ],

    deansList: [
        "Spring 2026"
    ],

    distinction: "Maintained a 4.00 institutional GPA across 64 graded units through Spring 2025."
};
const notes = [
 {title:'LM358 output swing limitations',summary:'Investigating how supply rails and output loading affect measured amplifier behavior.',tags:['Analog','Op-Amps']},
 {title:'555 timer duty cycle & supply noise',summary:'Exploring timing asymmetry, decoupling and waveform quality.',tags:['Analog','Oscillators']},
 {title:'STM32 crystal load capacitance',summary:'Studying external crystal selection, parasitic capacitance and oscillator design margins.',tags:['Clocking','STM32']},
 {title:'RISC-V register file verification',summary:'Developing testbenches and interpreting simulation waveforms.',tags:['RTL','Verification']},
 {title:'Arduino I²C telemetry buffers',summary:'Investigating the 32-byte default buffer and longer telemetry transactions.',tags:['I²C','Embedded']},
 {title:'GNU Radio filtering & I/Q signals',summary:'Exploring filter cutoff and complex-baseband signal representation.',tags:['DSP','RF']}
];
const skills = [
 {title:'Languages',items:['C/C++','Python','MATLAB','Verilog']},
 {title:'Embedded/FPGA',items:['Nexys A7','Zybo Z7','TM4C123','Raspberry Pi','Arduino Uno']},
 {title:'Hardware Tools',items:['Oscilloscopes','Digital Multimeters','Soldering','Benchtop Power Supply','Function Generators','Vector Network Analyzers']},
 {title:'Software Tools',items:['LTspice','Altium Designer','GitHub','GTKWave','GNU Radio','Vivado', 'Yosys']},
 {title:'Additional',items:['Microsoft Word/Excel/PowerPoint/Outlook/Office','Microsoft Teams','Notion','Bilingual: English & Spanish']}
];
const paths={cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="10" y="10" width="4" height="4"/>',home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1z"/>',layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',book:'<path d="M12 5v16M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z"/>',briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12c6 4 12 4 18 0M10 14h4"/>',education:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6m4-2v8"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',wave:'<path d="M2 12h3l3-7 5 14 3-8 3 1h3"/>',activity:'<path d="M2 12h4l3-9 5 18 3-9h5"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',board:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 3v7h7v11M3 15h5v6M21 8h-4"/><circle cx="8" cy="11" r="1"/><circle cx="16" cy="8" r="1"/>',github:'<path d="M9 19c-4 1-4-2-6-2m12 5v-3a3 3 0 0 0-1-2c4-.4 6-2 6-6a5 5 0 0 0-1.3-3.4A5 5 0 0 0 18.5 4S17 3.6 14 6a13 13 0 0 0-4 0C7 3.6 5.5 4 5.5 4a5 5 0 0 0-.2 3.6A5 5 0 0 0 4 11c0 4 2 5.6 6 6a3 3 0 0 0-1 2v3"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',back:'<path d="M21 12H4m6-6-6 6 6 6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.board}</svg>`;
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav = [['home','Home','home'],['projects','Projects','layers'],['notebook','Engineering Notebook','book'],['experience','Experience','briefcase'],['skills','Skills','cpu'],['education','Education','education'],['resume','Résumé & Contact','file']];
const tags = items=>`<div class="tags">${items.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`;
const experienceTags = items => `
    <div class="experience-tags">
        ${items.map(skill => `
            <span class="experience-tag tag-${esc(skill.type)}">
                ${esc(skill.name)}
            </span>
        `).join('')}
    </div>
`;
const pageHead=(label,title,desc)=>`<header class="page-head"><p class="eyebrow">${esc(label)}</p><h1>${esc(title)}</h1><p>${esc(desc)}</p></header>`;
const action=(label,ico,href,primary=false)=>`<a class="btn${primary?' primary':''}" href="${esc(href)}">${icon(ico)}${esc(label)}</a>`;
const media = p => `
    <div class="project-media"
     style="background: ${esc(p.imageBackground ?? "#0D1218")};">
        ${p.image ? `
            <img
                src="${esc(p.image)}"
                alt="Project illustration"
                style="
                    transform: scale(${p.imageZoom ?? 1});
                    object-position: ${esc(p.imagePosition ?? "50% 50%")};
                    object-fit: ${esc(p.imageFit ?? "cover")};
                "
            >

            <span class="media-note">
                Illustrative image
            </span>
        ` : `
            <span class="fallback-icon">
                ${icon(p.icon)}
            </span>
        `}
    </div>
`;
const card=p=>`<a class="project-card"
   data-project-id="${esc(p.id)}"
   href="#project/${esc(p.id)}">${media(p)}<div class="card-body"><h3>${esc(p.title)}</h3><span class="status status-${esc(p.statusColor ?? 'blue')}">
    ${esc(p.status).replace(
        /in development/gi,
        '<span class="status-development">$&</span>'
    )}
</span><p>${esc(p.summary)}</p>${tags(p.tags)}</div></a>`;
const expPanel=()=>`<section class="panel"><div class="section-head"><h2>${icon('briefcase')}Experience</h2><a class="text-link" href="#experience">View Details ${icon('arrow')}</a></div><ul class="timeline">${experience.map(e=>`<li><h3>${esc(e.title)}</h3><p>${esc(e.subtitle)}</p></li>`).join('')}</ul></section>`;
const eduPanel = (detailed = false) => `
    <section class="panel">
        <h2>${icon('education')}Education</h2>

        <div class="edu">
            ${education.map(e => `
                <div>
                    <h3>${esc(e.title)}</h3>
                    <p>${esc(e.subtitle)}</p>

                    <span class="academic-honors">
                        ${esc(e.honors)}
                    </span>
                </div>
            `).join('')}
        </div>

        <div class="academic-achievements">
            <div>
                <p class="academic-label">
                    Combined Cumulative GPA
                </p>

                <span class="academic-gpa">
                    ${academics.cumulativeGPA}
                </span>

                <span class="academic-scale">
                    / ${academics.scale}
                </span>
            </div>

            ${detailed ? `
                <div>
                    <p class="academic-label">
                        CSULB Cumulative GPA
                    </p>

                    <span class="academic-gpa secondary-gpa">
                        ${academics.institutionalGPA}
                    </span>

                    <span class="academic-scale">
                        / ${academics.scale}
                    </span>
                </div>
            ` : `
                <div>
                    <p class="academic-label">
                        Academic Distinctions
                    </p>

                    <p class="academic-honors">
                        4× President's List
                    </p>

                    <p class="academic-honors">
                        1× Dean's List
                    </p>
                </div>
            `}
        </div>
    </section>
`;
const honorsPanel = () => `
    <section class="panel section">
        <h2>Academic Honors & Distinctions</h2>

        <div class="honors-grid">

            <div class="honor-card">
                <span class="honor-count">
                    ${academics.presidentsList.length}×
                </span>

                <h3>President's List</h3>

                ${academics.presidentsList.map(term => `
                    <p>${esc(term)}</p>
                `).join('')}
            </div>

            <div class="honor-card">
                <span class="honor-count">
                    ${academics.deansList.length}×
                </span>

                <h3>Dean's List</h3>

                ${academics.deansList.map(term => `
                    <p>${esc(term)}</p>
                `).join('')}
            </div>

            <div class="honor-card distinction-card">
                <span class="distinction-value">
                    4.00 GPA
                </span>

                <h3>Sustained Academic Excellence</h3>

                <p>${esc(academics.distinction)}</p>
            </div>

        </div>
    </section>
`;
function home(){return `<section class="hero"><div><p class="greeting">Hello, I'm</p><h1>${esc(profile.name)}</h1><p class="role">${esc(profile.role)}</p><p class="intro">${esc(profile.bio)}</p><div class="actions">${action(profile.resume?'Download Résumé':'Résumé','download',profile.resume||'#resume',true)}${action('GitHub','github',profile.github||'#resume')}${action('Contact','mail','#resume')}</div></div><div class="focus"><h2>Core Competencies</h2><div class="focus-grid">${focusAreas.map(f=>`<div class="focus-item"><span class="focus-icon">${icon(f.icon)}</span><div><h3>${esc(f.title)}</h3><p>${esc(f.description)}</p></div></div>`).join('')}</div></div></section><section class="section"><div class="section-head"><h2>Featured Projects</h2><a class="text-link" href="#projects">View All Projects ${icon('arrow')}</a></div><div class="project-grid">${projects.filter(p=>p.featured).map(card).join('')}</div></section><div class="summary-grid">${expPanel()}${eduPanel()}</div>`}
function archive() {

    return pageHead(
        'Project archive',
        'Engineering Projects',
        'Explore design work, implementation progress and verification activities by technical discipline.'
    )

    + `

        <div class="filter-bar" id="filters">

            ${['All', ...new Set(projects.map(p => p.category))]
                .map((c, i) => `

                    <button
                        class="filter"
                        data-category="${esc(c)}"
                        aria-pressed="${i === 0}">

                        ${esc(c)}

                    </button>

                `).join('')}


            <!-- Expandable Search Bar -->

            <div class="search-wrapper">

                <div class="search-expand" id="search-expand">

                    <!-- Magnifying Glass -->

                    <button
                        type="button"
                        class="search-toggle"
                        id="search-toggle"
                        aria-label="Open search"
                        aria-expanded="false"
                        aria-controls="search-field">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            aria-hidden="true">

                            <circle cx="10.5" cy="10.5" r="6.5"/>
                            <path d="M16 16l5 5"/>

                        </svg>

                    </button>


                    <!-- Search Input -->

                    <div class="search-field"
                         id="search-field"
                         inert>

                        <input
                            class="search"
                            id="search"
                            type="search"
                            placeholder="Search projects..."
                            aria-label="Search projects"
                            autocomplete="off">


                        <!-- Close Search Button -->

                        <button
                            type="button"
                            class="search-close"
                            id="search-close"
                            aria-label="Close search">

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                aria-hidden="true">

                                <path d="M6 6l12 12M18 6L6 18"/>

                            </svg>

                        </button>

                    </div>

                </div>

            </div>

        </div>


        <!-- Project Cards -->

        <div
            class="project-grid"
            id="project-results"
            aria-live="polite">

            ${projects.map(card).join('')}

        </div>

    `;
}
function detail(p){return `<a class="back" href="#projects">${icon('back')} All projects</a>${pageHead(p.category,p.title,p.summary)}<div class="detail-grid"><article>${media(p)}<section class="panel"><h2>Objective</h2><p>${esc(p.goal)}</p></section><section class="panel"><h2>Personal Contributions & Design Work</h2><ul>${p.work.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></section><section class="panel">

    <h2>Testing & Technical Evidence</h2>

    <p>${esc(p.evidence)}</p>

    ${p.documents?.length || p.videos?.length ? `

        ${experienceDocuments(p.documents || [])}

        ${projectVideos(p.videos || [])}

    ` : `

        <div class="notice">
            Documentation pending. No unverified test results
            or performance claims are presented.
        </div>

    `}

</section></article><aside><section class="panel"><p class="eyebrow">Project status</p><h3>${esc(p.status)}</h3>${tags(p.tags)}</section><section class="panel"><h2>Next steps</h2><p>${esc(p.next)}</p></section></aside></div>`}
function notebook(){return pageHead('Technical archive','Engineering Notebook','Short investigations and lessons that complement the larger engineering projects. These are starter summaries, not published lab reports.')+`<div class="list-grid">${notes.map(n=>`<article class="panel entry"><span class="status">Documentation pending</span><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p>${tags(n.tags)}</article>`).join('')}</div>`}
function experiencePage() {

    return pageHead(
        "Applied engineering",
        "Experience",
        "Team projects and collaborative engineering contributions."
    )

    + `
        <div class="list-grid">

            ${experience.map(e => `

                <article class="panel entry">

                    <h3>${esc(e.title)}</h3>

                    <p class="experience-subtitle">${esc(e.subtitle)}</p>

                    <p>${esc(e.description)}</p>

                    ${experienceTags(e.skills || [])}

                    ${experienceDetails(e)}

                </article>

            `).join("")}

        </div>
    `;
}
function skillPage(){return pageHead('Technical competencies','Skills','Tools and technical areas used or studied through coursework, projects and hands-on practice.')+`<div class="summary-grid">${skills.map(s=>`<section class="panel"><h2>${esc(s.title)}</h2><div style="margin-top:14px">${tags(s.items)}</div></section>`).join('')}</div>`}
function eduPage() {
    return pageHead(
        "Academic background",
        "Education",
    )

    + eduPanel(true)

    + honorsPanel()

    + `
        <section class="panel section">
            <h2>Relevant Coursework</h2>

            <div class="course-group">

                <h3>Digital Hardware & Computer Engineering</h3>

                ${tags([
                    "Computer Architecture",
                    "Digital Design & Verification",
                    "System-on-Chip Design",
                    "Computer Logic Design I & II",
                    "Embedded Systems I–III",
                    "Digital Signal Processing",
                    "Operating Systems",
                    "Data Structures",
                    "Algorithms"
                ])}

            </div>

            <div class="course-group">

                <h3>Physics & Applied Mathematics</h3>

                ${tags([
                    "Quantum Physics I",
                    "Electricity & Magnetism",
                    "Applied Modern Physics",
                    "Analytical Mechanics",
                    "Thermodynamics",
                    "Applied Mathematics",
                    "Linear Algebra",
                    "Numerical Methods",
                    "Probability & Statistics"
                ])}

            </div>
        </section>
    `;
}
function resumePage(){return pageHead('Professional connections','Résumé & Contact','Find my résumé and professional contact information here.')+`<div class="contact-grid"><section class="panel"><h2>${icon('file')}Résumé</h2><p>${profile.resume?'Download my current résumé.':'Résumé PDF has not been added yet.'}</p>${profile.resume?action('Download Résumé','download',profile.resume,true):'<p class="notice">Add your PDF to assets/ and set profile.resume in script.js.</p>'}</section><section class="panel"><h2>${icon('mail')}Contact</h2><p>Professional links and contact details.</p><div class="actions">${profile.github?action('GitHub','github',profile.github):''}${profile.linkedin?action('LinkedIn','linkedin',profile.linkedin):''}${profile.email?action('Email','mail','mailto:'+profile.email):''}</div>${!(profile.github&&profile.linkedin&&profile.email)?'<p class="notice">Public contact links can be added in script.js. Missing links are intentionally not shown.</p>':''}</section></div>`}
const view=document.getElementById('view');
/* Inline video preview functionality */

view.addEventListener("click", event => {

    const button = event.target.closest(
        "button.video-preview"
    );

    if (!button) return;

    const card = button.closest(".video-card");

    const container = card.querySelector(
        ".video-preview-container"
    );

    const video = container.querySelector(
        ".project-video"
    );

    const isOpening = !container.classList.contains("open");

    // Load video only when first requested.

    if (isOpening && !video.hasAttribute("src")) {

        video.src = video.dataset.src;

    }

    // Pause playback when closing the preview.

    if (!isOpening) {

        video.pause();

    }

    // Toggle the animated preview.

    container.classList.toggle("open", isOpening);

    container.inert = !isOpening;

    button.textContent = isOpening
        ? "Close Video ▴"
        : "Watch Demonstration ▾";

    button.setAttribute(
        "aria-expanded",
        String(isOpening)
    );

});
/* Inline PDF preview functionality */

view.addEventListener("click", event => {

    const button = event.target.closest(
        "button.document-preview"
    );

    if (!button) return;

    const card = button.closest(".document-card");

    const container = card.querySelector(
        ".pdf-preview-container"
    );

    const iframe = container.querySelector(".pdf-viewer");

    const isOpening = !container.classList.contains("open");

    // Load PDF only when first requested.

    if (isOpening && !iframe.hasAttribute("src")) {
        iframe.src = iframe.dataset.src + "#toolbar=0&navpanes=0";
    }

    // Toggle the animated preview.

    container.classList.toggle("open", isOpening);

    container.inert = !isOpening;

    button.textContent = isOpening
        ? "Close Preview ▴"
        : "Preview PDF ▾";

    button.setAttribute(
        "aria-expanded",
        String(isOpening)
    );

});
/* =========================================
   Animated Project Filter Reflow
   ========================================= */

function animateProjectFilter(results, filteredProjects) {

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const existingCards = [
        ...results.querySelectorAll('.project-card')
    ];

    const firstPositions = new Map();

    const visibleIDs = new Set(
        filteredProjects.map(p => String(p.id))
    );


    /* FIRST — Record current card positions */

    existingCards.forEach(element => {

        firstPositions.set(
            element.dataset.projectId,
            element.getBoundingClientRect()
        );

    });


    /* Stop any previous reflow animations */

    existingCards.forEach(element => {

        element.getAnimations().forEach(animation => {
            animation.cancel();
        });

    });

    results.querySelectorAll('.reflow-exit').forEach(element => {
        element.remove();
    });


    /* Prepare disappearing cards */

    const exitingCards = [];

    if (!reducedMotion) {

        existingCards.forEach(element => {

            const id = element.dataset.projectId;

            if (visibleIDs.has(id)) return;

            const rect = firstPositions.get(id);

            const clone = element.cloneNode(true);

            clone.classList.remove('project-card');
            clone.classList.add('reflow-exit');

            clone.removeAttribute('href');
            clone.removeAttribute('data-project-id');

            clone.inert = true;
            clone.setAttribute('aria-hidden', 'true');

            exitingCards.push({ clone, rect });

        });

    }


    /* LAST — Preserve matching cards and update grid */

    const existingMap = new Map(
        existingCards.map(element => [
            element.dataset.projectId,
            element
        ])
    );

    const fragment = document.createDocumentFragment();

    filteredProjects.forEach(project => {

        const existing = existingMap.get(String(project.id));

        if (existing) {

            fragment.appendChild(existing);

        } else {

            const template = document.createElement('template');

            template.innerHTML = card(project).trim();

            fragment.appendChild(
                template.content.firstElementChild
            );

        }

    });

    results.replaceChildren(fragment);

    if (!filteredProjects.length) {

        results.innerHTML =
            '<p class="empty">No matching projects.</p>';

    }

    if (reducedMotion) return;


    /* Animate disappearing project cards */

    const gridRect = results.getBoundingClientRect();

    exitingCards.forEach(({ clone, rect }) => {

        Object.assign(clone.style, {
            left: `${rect.left - gridRect.left}px`,
            top: `${rect.top - gridRect.top}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`
        });

        results.appendChild(clone);

        const animation = clone.animate(
            [
                {
                    opacity: 1,
                    transform: 'scale(1)'
                },
                {
                    opacity: 0,
                    transform: 'scale(0.94)'
                }
            ],
            {
                duration: 180,
                easing: 'ease-out',
                fill: 'forwards'
            }
        );

        animation.onfinish = () => clone.remove();
        animation.oncancel = () => clone.remove();

    });


    /* INVERT & PLAY — Animate remaining cards */

    const newCards = [
        ...results.querySelectorAll('.project-card')
    ];

    newCards.forEach(element => {

        const id = element.dataset.projectId;

        const first = firstPositions.get(id);

        const last = element.getBoundingClientRect();


        /* Existing cards move to their new positions */

        if (first) {

            const deltaX = first.left - last.left;
            const deltaY = first.top - last.top;

            if (
                Math.abs(deltaX) < 1 &&
                Math.abs(deltaY) < 1
            ) return;

            element.animate(
                [
                    {
                        transform:
                            `translate(${deltaX}px, ${deltaY}px)`
                    },
                    {
                        transform: 'translate(0, 0)'
                    }
                ],
                {
                    duration: 450,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
                }
            );

        }


        /* Newly appearing cards fade into position */

        else {

            element.animate(
                [
                    {
                        opacity: 0,
                        transform: 'translateY(12px) scale(0.96)'
                    },
                    {
                        opacity: 1,
                        transform: 'translateY(0) scale(1)'
                    }
                ],
                {
                    duration: 300,
                    easing: 'ease-out'
                }
            );

        }

    });

}
function bindFilters() {

    /* =========================================
       Retrieve Page Elements
       ========================================= */

    const buttons = [
        ...document.querySelectorAll('.filter')
    ];

    const search = document.getElementById('search');

    const results = document.getElementById('project-results');

    const searchExpand = document.getElementById('search-expand');

    const searchToggle = document.getElementById('search-toggle');

    const searchField = document.getElementById('search-field');

    const searchClose = document.getElementById('search-close');


    let category = 'All';


    /* =========================================
       Project Search & Filtering
       ========================================= */

    const update = () => {

    const q = search.value.trim().toLowerCase();

    const list = projects.filter(p =>

        (category === 'All' || p.category === category)

        &&

        [
            p.title,
            p.summary,
            p.category,
            ...(p.tags || [])
        ]
        .join(' ')
        .toLowerCase()
        .includes(q)

    );

    animateProjectFilter(results, list);

};


    /* =========================================
       Category Filter Events
       ========================================= */

    buttons.forEach(b => {

        b.addEventListener('click', () => {

            category = b.dataset.category;

            buttons.forEach(x => {

                x.setAttribute(
                    'aria-pressed',
                    String(x === b)
                );

            });

            update();

        });

    });


    /* Live Search */

    search.addEventListener('input', update);


    /* =========================================
       Expand / Collapse Search
       ========================================= */

    function toggleSearch(open) {

        searchExpand.classList.toggle('open', open);

        searchToggle.setAttribute(
            'aria-expanded',
            String(open)
        );

        searchToggle.setAttribute(
            'aria-label',
            open ? 'Close search' : 'Open search'
        );

        searchField.inert = !open;


        if (open) {

            // Automatically focus on the search input.

            search.focus({
                preventScroll: true
            });

        } else {

            // Clear the search and restore project results.

            search.value = '';

            update();

            searchToggle.focus({
                preventScroll: true
            });

        }

    }


    /* =========================================
       Magnifying Glass Event
       ========================================= */

    searchToggle.addEventListener('click', () => {

        toggleSearch(
            !searchExpand.classList.contains('open')
        );

    });


    /* =========================================
       Close Button Event
       ========================================= */

    searchClose.addEventListener('click', () => {

        toggleSearch(false);

    });


    /* =========================================
       Escape Key Support
       ========================================= */

    searchExpand.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            searchExpand.classList.contains('open')
        ) {

            event.preventDefault();

            toggleSearch(false);

        }

    });

}
function render(){let route=location.hash.slice(1)||'home';if(route==='main')return;const [page,id]=route.split('/');const p=projects.find(x=>x.id===id);const pages={home,projects:archive,notebook,experience:experiencePage,skills:skillPage,education:eduPage,resume:resumePage};view.innerHTML=page==='project'&&p?detail(p):pages[page]?pages[page]():pageHead('Navigation','Page not found','Choose a section from the navigation to continue.')+action('Return home','home','#home');document.querySelectorAll('.nav-link').forEach(a=>{const active=a.getAttribute('href')==='#'+(page==='project'?'projects':page);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(page==='project'&&p?p.title:nav.find(n=>n[0]===page)?.[1]||'Portfolio')+' | '+profile.name;if(page==='projects')bindFilters();closeMenu();window.scrollTo(0,0);}
const sidebar=document.getElementById('sidebar'),toggle=document.getElementById('menu-toggle'),scrim=document.getElementById('scrim');
function closeMenu(){sidebar.classList.remove('open');toggle.setAttribute('aria-expanded','false');scrim.hidden=true;syncMenu()}
function syncMenu(){sidebar.inert=window.matchMedia('(max-width:720px)').matches&&!sidebar.classList.contains('open')}
function openMenu(){sidebar.classList.add('open');toggle.setAttribute('aria-expanded','true');scrim.hidden=false;syncMenu();sidebar.querySelector('a').focus()}
document.getElementById('navigation').innerHTML=nav.map(([id,label,ico])=>`<a class="nav-link" href="#${id}">${icon(ico)}${label}</a>`).join('');
document.getElementById('socials').innerHTML=[['GitHub','github',profile.github],['LinkedIn','linkedin',profile.linkedin],['Contact','mail',profile.email?'mailto:'+profile.email:'']].map(([label,ico,url])=>`<a href="${esc(url||'#resume')}" aria-label="${label}${url?'':' — contact setup'}">${icon(ico)}</a>`).join('');
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.getElementById('year').textContent=new Date().getFullYear();toggle.addEventListener('click',()=>sidebar.classList.contains('open')?closeMenu():openMenu());scrim.addEventListener('click',()=>{closeMenu();toggle.focus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sidebar.classList.contains('open')){closeMenu();toggle.focus()}});sidebar.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});window.addEventListener('resize',syncMenu);window.addEventListener('hashchange',()=>{render();if(location.hash!=='#main')document.getElementById('main').focus({preventScroll:true})});render();
