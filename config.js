// EDIT HERE: all content and image paths live in this file.
// Education text is copied from the resume PDF (assets/resume/Bittu-Kumar-Resume.pdf).
const CONFIG = {
  // Main profile photograph (supplied "Id Cards Photo.jpeg"), exported at three sizes in WebP + JPEG
  profile: {
    alt: "Bittu Kumar, IT Project Manager, in a blue suit",
    w: 1199, h: 1312,
    sizes: [480, 800, 1199],
    base: "assets/profile/bittu-kumar-"          // -480 / -800 / -1199 + .webp or .jpg
  },
  resume: "assets/resume/Bittu-Kumar-Resume.pdf",
  phone: "8102528984", email: "bittukr.singh81025@gmail.com", location: "Patna, Bihar",

  // [number, suffix, label, optional prefix, optional link]. The former election district-count statistic is intentionally not used.
  stats: [[10,"+","Years of experience"],[4500,"","Team members led during election operations","200–"],[38,"","Districts, Bihar CCTV & kiosk monitoring"],[8,"","Geographical locations","","#coverage"]],

  experience: [
    ["Brihaspathi Technologies Limited, Patna","Project Manager – IT","Dec 2025 – Present",["Managing multiple projects, including West Bengal Election, Assam Election and East Central Railway (ECR) projects.","Handling project planning, resource coordination, material and inventory tracking, vendor follow-ups and execution monitoring.","Coordinating with internal teams, clients, departments and field teams to resolve operational issues and ensure timely delivery.","Supporting ongoing project execution and coordinating projects in the pipeline."]],
    ["Graphics Trades Pvt. Ltd., Patna","Project Manager / Project In-Charge","Aug 2019 – Nov 2025",["Led government IT infrastructure and monitoring projects across Bihar, Maharashtra and Jammu & Kashmir.","Oversaw Command & Control Centre operations for BASU Patna, DMD Bihar, WRD Bihar and Planning & Development Department, Bihar.","Directed webcasting and GPS tracking during Legislative and Parliament Elections 2024 (CEO, Jammu & Kashmir) and Bihar Assembly Election 2025.","Managed Data Centre and SEOC setup at Maharashtra Mantralaya.","Supervised CCTV and kiosk monitoring across 38 DRCC districts in Bihar.","Led large technical teams, including 200–4,500 members during election operations."]],
    ["Wipro InfoTech (Client: IIFL) · Partner: Renovision Automation Services Pvt. Ltd., Patna","Desktop & Network Support Engineer – Team Leader","Oct 2016 – Apr 2019",["Managed IT operations and network troubleshooting for IIFL sites across Bihar and Jharkhand.","Ensured system uptime and user support across client branches.","Led a 28-member multi-location engineering team."]],
    ["ANG India Pvt. Ltd., Cochin, Kerala","Service Engineer / Team Leader","Aug 2014 – Sep 2016",["Provided system, laptop and CCTV maintenance support for banking-sector clients.","Led a four-member team."]],
    ["Taj Techno Tec Pvt. Ltd., Patna","Desktop Service Engineer","Feb 2013 – Jul 2013",["Delivered desktop and server troubleshooting across client offices.","Supported Windows Server 2000, Windows XP and Windows 7."]]
  ],

  skills: {
    "Project Management":["IT Project Planning & Execution","Team Leadership","Vendor Management","Client Coordination","Department Coordination","Field-Team Coordination","Resource Coordination"],
    "Networking & Infrastructure":["Network Design","Network Configuration","Network Troubleshooting","CCNA Certified (as stated in resume)","Data Centre Administration","Server Administration","Firewall & Network Security"],
    "Surveillance & Monitoring":["CCTV Systems","GPS Tracking","System Integration","Railway CCTV / MNVR Project Coordination","Command & Control Centre Operations"],
    "Government Technology":["Election Technology","Webcasting","GPS Vehicle Tracking","Government IT Infrastructure","Emergency Monitoring Systems"]
  },

  projects: [
    ["Bihar Animal Sciences University (BASU), Patna","Project In-Charge and Network Administrator",["Data Centre operations.","IT infrastructure setup.","System security."]],
    ["RPCAU, Samastipur","Network and CCTV maintenance",["Network maintenance.","CCTV maintenance.","Reliable communication and 24×7 surveillance support."]],
    ["Patna Nagar Nigam — Sump House Monitoring (40 Locations)","Patna Nagar Nigam",["IoT-enabled monitoring.","Real-time water-level monitoring.","Pump control."]],
    ["Water Resources Department, Bihar","Government of Bihar",["Command & Control Centre setup.","Integration of data from multiple SCADA units."]],
    ["Disaster Management Department, Bihar","Government of Bihar",["Command & Control Centre operations.","Emergency data.","Alert systems.","GIS-based situational awareness."]],
    ["Planning & Development Department, Bihar","Government of Bihar",["State-level Command & Control Centre.","CCTV and kiosk system integration across 38 districts.","Secure connectivity coordination with NIC and BSNL."]],
    ["Chief Electoral Office, Bihar","Legislative Election 2025",["State Election Monitoring System.","Webcasting.","GPS vehicle tracking."]],
    ["Chief Electoral Office, Jammu & Kashmir","Legislative and Parliament Elections 2024",["Webcasting project management.","GPS tracking."]],
    ["SEOC, Maharashtra Mantralaya","State Emergency Operations Centre",["Data Centre infrastructure.","Application deployment.","State Emergency Operations Centre."]],
    ["DRCC, Bihar — 38 Districts","Bihar",["CCTV monitoring system implementation.","Kiosk monitoring.","Integration with centralized platform."]]
  ],
  projectTags: [
    ["Data Centre","IT Infrastructure","System Security"],["Network","CCTV","24x7 Surveillance"],["IoT Monitoring","Water Level","Pump Control"],
    ["Command & Control Centre","SCADA"],["Command & Control Centre","GIS","Alert Systems"],["Command & Control Centre","CCTV","Kiosk","NIC","BSNL"],
    ["Election Monitoring","Webcasting","GPS Tracking"],["Webcasting","GPS Tracking","Elections 2024"],["Data Centre","Application Deployment","Emergency Operations"],["CCTV","Kiosk Monitoring","Centralized Platform"]
  ],
  // ------------------------------------------------------------------------------------------
  // PROJECT IMAGES — mapping file section.
  // Folder per project (descriptive names): assets/projects/01-basu/ … assets/projects/10-drcc-bihar/
  // To add a photograph: (1) copy it into the project's folder, (2) add one line to projectMedia below.
  //   projectMedia: { 1: [ { file:"basu-data-centre.jpg", caption:"Optional factual caption" } ] }
  // Up to four images per project are shown (slot 1 is the large one). Slots without an entry show a designed
  // placeholder and make NO network request, so missing photographs never cause broken images or console errors.
  // ------------------------------------------------------------------------------------------
  projectSlugs: ["01-basu","02-rpcau","03-patna-nagar-nigam-sump-houses","04-wrd-bihar","05-dmd-bihar","06-pnd-bihar","07-ceo-bihar-election","08-ceo-jk-election","09-seoc-maharashtra","10-drcc-bihar"],
  projectMedia: {
    // 1: [ { file:"example.jpg", caption:"" } ],
  },
  projectImage: (p, n) => { const m=(CONFIG.projectMedia[p]||[])[n-1]; return m?{src:`assets/projects/${CONFIG.projectSlugs[p-1]}/${m.file}`,caption:m.caption||""}:null; },

  // Bihar infrastructure & institutional projects. Abbreviations are kept exactly as supplied.
  biharProjects: [
    { abbr:"BASU", name:"Bihar Animal Sciences University, Patna", tag:"Institution" },
    { abbr:"LAN/WAN", name:"LAN/WAN Campus — BASU", tag:"Campus network" },
    { abbr:"RPCAU", name:"Dr. Rajendra Prasad Central Agricultural University, Pusa", tag:"Institution" },
    { abbr:"LAN/WAN", name:"LAN/WAN Campus — RPCAU", tag:"Campus network" },
    { abbr:"3", name:"Three Colleges", tag:"Institutions" },
    { abbr:"MWRD", name:"Minor Water Resources Department", tag:"Department" },
    { abbr:"CCC", name:"WRD — Water Resource Department", tag:"CCC" },
    { abbr:"P&D", name:"Planning & Development Department", tag:"CCC" },
    { abbr:"Health", name:"Health Department", tag:"CCC" },
    { abbr:"RCD", name:"Road Construction Department Network Centre", tag:"Network Centre" }
  ],


  // ------------------------------------------------------------------------------------------
  // CERTIFICATES & AWARDS GALLERY  (add a new one = add ONE line below + drop the file in the folder)
  //   kind:  "certificate" | "award"
  //   slug:  base file name expected in the folder (assets/certificates/<slug>.jpg or assets/awards/<slug>.jpg)
  //   image: set to the real path (image or PDF) once the file is available, for example image:"assets/certificates/<slug>.jpg".
  //          While null, the card shows an neutral document placeholder and makes no network request.
  // Nothing is invented: these four certificates and two awards are the ones that were already in the portfolio.
  // ------------------------------------------------------------------------------------------
  certificates: [
    { kind:"certificate", title:"PMP Certificate", issuer:"IIM Ranchi", date:"February 2026", slug:"pmp", image:null },
    { kind:"certificate", title:"JCHNE", issuer:"", date:"", slug:"jchne", image:null },
    { kind:"certificate", title:"RHCE", issuer:"", date:"", slug:"rhce", image:null },
    { kind:"certificate", title:"DCA", issuer:"City Zone, Patna", date:"", slug:"dca", image:null },
    { kind:"certificate", title:"CCNA", issuer:"", date:"", slug:"ccna", image:null },
    { kind:"certificate", title:"Cyber Security", issuer:"", date:"", slug:"cyber-security", image:null },
    { kind:"certificate", title:"Certificate Course in Hardware & Networking", issuer:"Jetking", date:"2014", slug:"jetking", image:null },
    { kind:"certificate", title:"Sophos Firewall XG Training Certificate", issuer:"Sophos", date:"", slug:"sophos", image:null },
    { kind:"award", title:"Project Excellence Award 2025–2026", issuer:"Brihaspathi Technologies Limited", date:"", slug:"project-excellence", image:null },
    { kind:"award", title:"Appreciation Letter", issuer:"District Magistrate (DM), Murshidabad", date:"In recognition of project-related work", slug:"dm-murshidabad", image:null }
    // ,{ kind:"certificate", title:"New certificate name", issuer:"Issuer name", date:"Year", slug:"new-certificate", image:null }
  ],

  // Professional certifications (shown beside, but separate from, academic education)
  qualifications: [
    { name:"PMP", detail:"IIM Ranchi · February 2026", id:"PMP Certificate" }, { name:"JCHNE", detail:"", id:"JCHNE" }, { name:"RHCE", detail:"", id:"RHCE" },
    { name:"DCA", detail:"City Zone, Patna", id:"DCA" }, { name:"CCNA", detail:"", id:"CCNA" }, { name:"CYBER SECURITY", detail:"", id:"Cyber Security" }
  ],

  // The ten professional capability areas (every point below comes from the resume / existing portfolio)
  capabilities: [
    { id:"pm", group:"management", title:"Project Management", summary:"Planning, resource coordination and delivery across government and field projects.", points:["Resource coordination, material and inventory tracking, vendor follow-ups and execution monitoring.","Coordination with internal teams, clients, departments and field teams to resolve issues and keep delivery on time.","Stakeholder coordination, team leadership and vendor management.","PMP certification (see Certifications)."] },
    { id:"itpm", group:"management", title:"IT Project Management", summary:"IT project planning and execution for government infrastructure and monitoring programmes.", points:["IT project planning and execution.","Project Manager / Project In-Charge, Graphics Trades Pvt. Ltd. (Aug 2019 – Nov 2025): government IT infrastructure and monitoring projects across Bihar, Maharashtra and Jammu & Kashmir.","Project Manager – IT, Brihaspathi Technologies Limited (Dec 2025 – Present): West Bengal Election, Assam Election and East Central Railway (ECR) projects, plus projects in the pipeline."] },
    { id:"infra", group:"infrastructure", title:"IT Infrastructure Management", summary:"Government IT infrastructure and monitoring projects.", points:["Led government IT infrastructure and monitoring projects across Bihar, Maharashtra and Jammu & Kashmir.","Patna Nagar Nigam: IoT-enabled monitoring of 40 sump house locations for real-time water-level and pump control.","IT infrastructure setup at BASU Patna.","IT operations for IIFL sites across Bihar and Jharkhand."] },
    { id:"netadmin", group:"infrastructure", title:"Network Administration", summary:"Network administration and maintenance for universities, banks and government sites.", points:["BASU Patna: Project In-Charge and Network Administrator.","Network design, configuration and troubleshooting (CCNA certified, as stated in the resume).","RPCAU, Samastipur: network and CCTV maintenance supporting reliable communication.","IIFL sites: IT operations and network troubleshooting across Bihar and Jharkhand."] },
    { id:"dc", group:"infrastructure", title:"Data Centre Administration", summary:"Data Centre and server administration for government infrastructure.", points:["Data Centre and SEOC setup at Maharashtra Mantralaya: infrastructure and application deployment.","BASU Patna: Data Centre operations, IT infrastructure setup and system security.","Data Centre and server administration."] },
    { id:"net", group:"infrastructure", title:"Firewall and Network Infrastructure", summary:"Firewall, network security and secure connectivity.", points:["Firewall and network security; Sophos Firewall XG training certificate.","Network design, configuration and troubleshooting.","Secure connectivity coordination with NIC and BSNL for the Planning & Development Department."] },
    { id:"cc", group:"operations", title:"Command Centre Operations", summary:"Command & Control Centre setup and operations for state departments.", points:["Oversaw Command & Control Centre operations for BASU Patna, DMD Bihar, WRD Bihar and the Planning & Development Department, Bihar.","Water Resources Department: centre setup integrating data from multiple SCADA units.","Disaster Management Department: emergency data, alert systems and GIS-based situational awareness.","Planning & Development Department: state-level centre integrating CCTV and kiosk systems across 38 districts."] },
    { id:"election", group:"operations", title:"Election Technology Operations", summary:"Webcasting, GPS vehicle tracking and election monitoring systems.", points:["Bihar: State Election Monitoring System, webcasting and GPS vehicle tracking for the Legislative Election 2025.","Jammu & Kashmir: webcasting and GPS tracking project management during the Legislative and Parliament Elections 2024.","West Bengal and Assam election projects, managed in the current role (Dec 2025 – Present).","Led technical teams of 200–4,500 members during election operations."] },
    { id:"cctv", group:"operations", title:"CCTV & Kiosk Monitoring", summary:"CCTV and kiosk monitoring systems integrated with centralized platforms.", points:["Supervised CCTV and kiosk monitoring across 38 DRCC districts in Bihar.","DRCC Bihar: monitoring system implementation integrated with the centralized platform.","RPCAU, Samastipur: network and CCTV maintenance supporting 24×7 surveillance.","System, laptop and CCTV maintenance support for banking-sector clients."] },
    { id:"rail", group:"operations", title:"Railway CCTV / MNVR", summary:"Railway CCTV / MNVR project coordination.", points:["Railway CCTV / MNVR project coordination.","East Central Railway (ECR) projects, managed in the current role at Brihaspathi Technologies Limited."] },
    { id:"trouble", group:"operations", title:"Technical Troubleshooting", summary:"Hands-on network, desktop and server troubleshooting.", points:["Network troubleshooting for IIFL sites across Bihar and Jharkhand.","Desktop and server troubleshooting across client offices (Windows Server 2000, Windows XP, Windows 7).","System uptime and user support across client branches."] },
    { id:"field", group:"operations", title:"Field Operations", summary:"Field execution and coordination across multiple locations.", points:["Field execution across multiple locations.","Client, department and field-team coordination.","Led large technical teams, including 200–4,500 members, during election operations.","Led a 28-member multi-location engineering team."] }
  ],
  // which capability areas each of the ten projects belongs to (index = project number − 1)
  projectCats: [["dc","cc","infra","net","netadmin","itpm","pm"],["cctv","net","netadmin"],["infra"],["cc","infra"],["cc"],["cc","cctv","net"],["election","itpm","pm"],["election","itpm","pm"],["dc","cc","infra"],["cctv"]],

  // Geographical coverage: the eight locations. lat/lon only position the schematic map.
  coverage: [
    { id:"bihar", name:"Bihar", lat:25.6, lon:85.1, info:"Legislative Election 2025: State Election Monitoring System, webcasting and GPS vehicle tracking. Also Command & Control Centres, Data Centre operations and CCTV & kiosk monitoring across 38 DRCC districts." },
    { id:"wb", name:"West Bengal", lat:22.6, lon:88.4, info:"Election project, managed in the current role at Brihaspathi Technologies Limited (Dec 2025 – Present)." },
    { id:"assam", name:"Assam", lat:26.2, lon:92.9, info:"Election project, managed in the current role at Brihaspathi Technologies Limited (Dec 2025 – Present)." },
    { id:"jk", name:"Jammu & Kashmir", lat:34.1, lon:74.8, info:"Legislative and Parliament Elections 2024: webcasting and GPS tracking project management for the Chief Electoral Office." },
    { id:"uk", name:"Uttarakhand", lat:30.3, lon:79.0, info:"Part of the geographical coverage of completed projects." },
    { id:"pb", name:"Punjab", lat:31.1, lon:75.3, info:"Part of the geographical coverage of completed projects." },
    { id:"up", name:"Uttar Pradesh", lat:26.8, lon:80.9, info:"Part of the geographical coverage of completed projects." },
    { id:"mh", name:"Maharashtra", lat:19.1, lon:75.7, info:"Data Centre and SEOC (State Emergency Operations Centre) at Maharashtra Mantralaya." }
  ],

  // Education: exact details from the resume
  education: [
    { title:"Bachelor of Science – Chemistry (Hons)", inst:"LNMU", period:"Mar 2011 – Mar 2014", score:"61%" },
    { title:"Intermediate in Science", inst:"BSEB", period:"Mar 2009 – Mar 2011", score:"64.25%" },
    { title:"Matriculation", inst:"BSEB", period:"2009", score:"60%" }
  ]
};
