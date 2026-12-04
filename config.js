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

  stats: [[10,"+","Years of experience"],[4500,"+","Maximum team size led (peak election operations)"],[38,"","Districts, Bihar CCTV & kiosk monitoring"],[19,"","Districts, Bihar election monitoring"]],

  experience: [
    ["Brihaspathi Technologies Limited, Patna","Project Manager – IT","Dec 2025 – Present",["Managing multiple projects, including West Bengal Election, Assam Election and East Central Railway (ECR) projects.","Handling project planning, resource coordination, material and inventory tracking, vendor follow-ups and execution monitoring.","Coordinating with internal teams, clients, departments and field teams to resolve operational issues and ensure timely delivery.","Supporting ongoing project execution and coordinating projects in the pipeline."]],
    ["Graphics Trades Pvt. Ltd., Patna","Project Manager / Project In-Charge","Aug 2019 – Nov 2025",["Led government IT infrastructure and monitoring projects across Bihar, Maharashtra and Jammu & Kashmir.","Oversaw Command & Control Centre operations for BASU Patna, DMD Bihar, WRD Bihar and Planning & Development Department, Bihar.","Directed webcasting and GPS tracking during Legislative and Parliament Elections 2024 (CEO, Jammu & Kashmir) and Bihar Assembly Election 2025 across 19 districts.","Managed Data Centre and SEOC setup at Maharashtra Mantralaya.","Supervised CCTV and kiosk monitoring across 38 DRCC districts in Bihar.","Led large technical teams, including 200–4,500 members during election operations."]],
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
    ["Chief Electoral Office, Bihar","Legislative Election 2025",["State Election Monitoring System.","Webcasting.","GPS vehicle tracking across 19 districts."]],
    ["Chief Electoral Office, Jammu & Kashmir","Legislative and Parliament Elections 2024",["Webcasting project management.","GPS tracking."]],
    ["SEOC, Maharashtra Mantralaya","State Emergency Operations Centre",["Data Centre infrastructure.","Application deployment.","State Emergency Operations Centre."]],
    ["DRCC, Bihar — 38 Districts","Bihar",["CCTV monitoring system implementation.","Kiosk monitoring.","Integration with centralized platform."]]
  ],
  projectTags: [
    ["Data Centre","IT Infrastructure","System Security"],["Network","CCTV","24x7 Surveillance"],["IoT Monitoring","Water Level","Pump Control"],
    ["Command & Control Centre","SCADA"],["Command & Control Centre","GIS","Alert Systems"],["Command & Control Centre","CCTV","Kiosk","NIC","BSNL"],
    ["Election Monitoring","Webcasting","GPS Tracking"],["Webcasting","GPS Tracking","Elections 2024"],["Data Centre","Application Deployment","Emergency Operations"],["CCTV","Kiosk Monitoring","Centralized Platform"]
  ],
  imageExt: "jpg", // change to "webp" / "png" if you export project photographs in another format
  projectImage: (p, n) => `assets/projects/project-${String(p).padStart(2,"0")}/project-${String(p).padStart(2,"0")}-${String(n).padStart(2,"0")}.${CONFIG.imageExt}`,

  // ------------------------------------------------------------------------------------------
  // CERTIFICATES & AWARDS GALLERY  (add a new one = add ONE line below + drop the file in the folder)
  //   kind:  "certificate" | "award"
  //   file:  path to an image (.jpg .png .webp) or a PDF. If the file is missing the card shows an honest "not added yet" state.
  // Nothing is invented: these four certificates and two awards are the ones that were already in the portfolio.
  // ------------------------------------------------------------------------------------------
  certificates: [
    { kind:"certificate", title:"PMP Certificate", issuer:"IIM Ranchi", date:"February 2026", file:"assets/certificates/pmp.jpg" },
    { kind:"certificate", title:"Certificate Course in Hardware & Networking", issuer:"Jetking", date:"2014", file:"assets/certificates/jetking.jpg" },
    { kind:"certificate", title:"DCA", issuer:"City Zone, Patna", date:"", file:"assets/certificates/dca.jpg" },
    { kind:"certificate", title:"Sophos Firewall XG Training Certificate", issuer:"Sophos", date:"", file:"assets/certificates/sophos.jpg" },
    { kind:"award", title:"Project Excellence Award 2025–2026", issuer:"Brihaspathi Technologies Limited", date:"", file:"assets/awards/project-excellence.jpg" },
    { kind:"award", title:"Appreciation Letter", issuer:"District Magistrate (DM), Murshidabad", date:"In recognition of project-related work", file:"assets/awards/dm-murshidabad.jpg" }
    // ,{ kind:"certificate", title:"New certificate name", issuer:"Issuer name", date:"Year", file:"assets/certificates/new-certificate.jpg" }
  ],

  // Education: exact details from the resume
  education: [
    { title:"Bachelor of Science – Chemistry (Hons)", inst:"LNMU", period:"Mar 2011 – Mar 2014", score:"61%" },
    { title:"Intermediate in Science", inst:"BSEB", period:"Mar 2009 – Mar 2011", score:"64.25%" },
    { title:"Matriculation", inst:"BSEB", period:"2009", score:"60%" }
  ]
};
