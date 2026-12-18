const repoRoot = "assets/images/";

const projects = [
  {
    id:"geoalarm", title:"GeoAlarm", category:"ANDROID APPLICATION",
    description:"An Android app that triggers an alarm when you reach a chosen location.",
    hero:"geoalarm/hero 5.png",
    tools:["Android Studio","Java","Google Maps API","Background location"],
    overview:"GeoAlarm is a location-based alarm application developed as my final project in the Computer Science track in high school. Instead of setting a time, the user enters a destination and a distance threshold.",
    contribution:"I developed the entire application independently, from the UI and user experience to the background location logic. The app converts a typed address into coordinates using the Google Maps API, monitors the user's location, calculates the distance to the destination and triggers the alarm when the selected threshold is reached. The project received a final grade of 100.",
    sections:[["Location-based triggering","The app combines address geocoding with ongoing location monitoring to make the alarm depend on proximity rather than time."],["End-to-end development","I implemented the interface, location processing and alarm behavior in Java using Android Studio."]],
    repo:"https://github.com/yehudadi/GeoAlarm", media:[]
  },
  {
    id:"articulating-hand", title:"Articulating Robotic Hand", category:"MECHANICAL DESIGN · RESEARCH LAB",
    description:"A compact, cable-driven robotic hand mechanism developed for a general-purpose quadruped robot.",
    hero:"articulating-hand/IMG-20260318-WA0026.jpg",
    tools:["SolidWorks","Mechanism design","3D printing","Bearings and linkages","Prototyping"],
    overview:"The hand is part of a general-purpose robot dog intended to perform a range of tasks. Its design had to be agile and compact enough to work in confined spaces, while keeping the motors and most of their mass at the base of the arm.",
    contribution:"As a research lab assistant in Prof. Nir Shvalb's lab at Ariel University, I carried out most of the mechanical CAD work and prototype iterations in collaboration with doctoral researcher Alon David. I designed the mechanism in SolidWorks, printed and fitted parts, identified problems during testing and developed the next iterations. A working 3D-printed version was produced and the materials for the final hand were ordered; final manufacturing was postponed while the wider project moved on to other priorities.",
    sections:[["Cable-driven articulation","Motors at the base pull tendons routed through the arm, reducing moving mass near the hand. The internal mechanism is designed to keep the sections evenly spaced as they articulate."],["From CAD to prototype","The work involved repeated cycles of modeling, 3D printing, fitting and refining the mechanism, with attention to compact packaging and manufacturability."]],
    media:[
      {type:"video",file:"articulating-hand/VID-20260324-WA0004.mp4",caption:"Prototype articulation test",duration:20},
      {type:"video",file:"articulating-hand/PXL_20260513_073959392.TS.mp4",caption:"Robotic hand mechanism demonstration",duration:20},
      {type:"image",file:"articulating-hand/IMG-20251209-WA0016.jpg",caption:"Robotic hand development — early prototype"},
      {type:"image",file:"articulating-hand/IMG-20260104-WA0015.jpg",caption:"Robotic hand mechanism — development view"},
      {type:"image",file:"articulating-hand/IMG-20260318-WA0026.jpg",caption:"Robotic hand — later prototype iteration"},
      {type:"image",file:"articulating-hand/Screenshot_20261206-071138.png",caption:"Robotic hand CAD and design reference"}
    ]
  },
  {
    id:"ball-balancing-robot", title:"Ball-Balancing Robot", category:"ROBOTICS · END-TO-END DEVELOPMENT",
    description:"A three-servo platform that balances a ball using computer vision and closed-loop PID control.",
    hero:"ball-balancing-robot/hero 4.jpeg",
    tools:["SolidWorks","3D printing","Arduino Nano","Python","OpenCV","ArUco markers","Inverse kinematics","PID control"],
    overview:"I designed and built a complete ball-balancing platform, taking it from mechanical CAD and fabrication to a working system that continuously adjusts the platform to keep a ball from rolling off.",
    contribution:"I handled the project from start to finish: mechanical design, snap-fit features, 3D printing, assembly, electronics and software. A webcam connected to my laptop tracks the red ball with OpenCV. ArUco markers at the platform corners provide its position and orientation. A PID controller calculates the required platform correction, which inverse kinematics converts into commands for the three servos driven by an Arduino Nano.",
    sections:[["Vision and position estimation","OpenCV detects the ball against the platform background, while ArUco markers define the platform coordinate frame. This lets the controller work with the ball's position relative to the platform."],["Control and actuation","The PID controller determines the desired platform response. Inverse kinematics translates that response into three servo positions, closing the loop between camera measurements and physical motion."],["System integration","The main challenge was bringing mechanical design, fabrication, electronics, computer vision and control together into one reliable working project."]],
    media:[
      {type:"video",file:"ball-balancing-robot/PXL_20260930_194623248.mp4",caption:"Ball-balancing system in operation",duration:20},
      {type:"video",file:"ball-balancing-robot/PXL_20260928_195458728.mp4",caption:"Platform response during a balancing test",duration:20},
      {type:"image",file:"ball-balancing-robot/PXL_20260930_125032198.jpg",caption:"Assembled ball-balancing platform"},
      {type:"image",file:"ball-balancing-robot/IMG-20261206-WA0005.jpg",caption:"Ball-balancing project — additional hardware view"},
      {type:"image",file:"ball-balancing-robot/PXL_20260826_164740842.jpg",caption:"Ball-balancing platform — prototype detail"},
      {type:"image",file:"ball-balancing-robot/PXL_20260929_154406585.jpg",caption:"Ball-balancing system — development photo"},
      {type:"image",file:"ball-balancing-robot/PXL_20260930_195820659.jpg",caption:"Ball-balancing platform — completed build"}
    ]
  },
  {
    id:"drone-imu-research", title:"Audible Excitation of Drone MEMS IMUs", category:"EXPERIMENTAL RESEARCH",
    description:"An experimental investigation into the response of a drone's inertial sensors to acoustic excitation.",
    hero:"drone-imu-research/PXL_20260830_140022836.jpg",
    tools:["MEMS IMU","Python","Betaflight","Experimental testing","Data analysis","Matplotlib"],
    overview:"This research project explored whether sound at selected frequencies could mechanically excite a drone's MEMS inertial measurement unit and produce a measurable change in its readings.",
    contribution:"Under the supervision of Prof. Nir Shvalb, I developed the test code to play tones while collecting IMU measurements, then processed and examined the resulting data. The investigation was an initial exploration and did not reach a conclusive demonstration of the intended effect; the work was discontinued after the early tests.",
    sections:[["Experimental approach","The central task was to characterize the sensor response across excitation frequencies: identify any response peaks and examine the frequency range and signal level associated with them."],["Measurements and limitations","The images show the drone test hardware and example response plots. The results are presented as exploratory measurements rather than proof of a successful attack."]],
    media:[
      {type:"image",file:"drone-imu-research/PXL_20260830_140032307.jpg",caption:"Drone flight controller and experimental setup"},
      {type:"image",file:"drone-imu-research/drone_response_plot  1.png",caption:"Measured IMU response during acoustic excitation"},
      {type:"image",file:"drone-imu-research/drone_response_plot 2.png",caption:"Response data from a separate test run"},
      {type:"image",file:"drone-imu-research/drone_response_plot  3.png",caption:"Frequency-response measurements"},
      {type:"image",file:"drone-imu-research/drone_response_plot 4.png",caption:"Additional experimental response data"}
    ]
  },
  {
    id:"modular-scaffolding-robot", title:"Modular Scaffolding Robot", category:"MECHANICAL DESIGN · ROBOTICS",
    description:"A modular robot made of simple units that connect and rotate to create more complex structures and motion.",
    hero:"modular-scaffolding-robot/hero 2.jpeg",
    tools:["Onshape","Mechanical design","Modular mechanisms","3D printing","Iterative prototyping"],
    overview:"The concept uses multiple simple robotic units that connect to and rotate relative to one another. Coordinated movement of the connected units can produce more complex overall motion.",
    contribution:"I work on the mechanical and physical design under the supervision of Dr. Oded Medina, as part of Eitan Avisar's master's research. My work focuses on iterating the unit geometry and developing the coupling and rotation mechanisms so that the modules can connect, detach and move while remaining simple, light, strong and practical to manufacture.",
    sections:[["Design constraints","Each module should contribute to the overall structure without becoming mechanically complicated. The design therefore balances strength, low mass, simple actuation, reliable connections and ease of assembly."],["Ongoing development","The project is still in progress. Current work is focused on refining the mechanical design and making the connection and rotation behavior practical."]],
    media:[
      {type:"video",file:"modular-scaffolding-robot/PXL_20261005_184607841.mp4",caption:"Modular robot prototype and mechanism demonstration",duration:20},
      {type:"image",file:"modular-scaffolding-robot/IMG-20261206-WA0004.jpg",caption:"Modular robot — additional prototype view"},
      {type:"image",file:"modular-scaffolding-robot/PXL_20261005_192248696.jpg",caption:"Modular robot — physical design iteration"},
      {type:"image",file:"modular-scaffolding-robot/PXL_20261007_211439697.jpg",caption:"Modular robot — assembly and mechanism detail"}
    ]
  },
  {
    id:"portable-battery", title:"Portable High-Capacity Battery", category:"ELECTRONICS · PRODUCT DEVELOPMENT",
    description:"Repurposing an e-bike battery as a portable power source with custom electronics integration and enclosure design.",
    hero:"portable-battery/hero1.jpeg",
    tools:["Fusion 360","Buck converters","USB charging modules","Soldering","Electrical wiring","3D printing"],
    overview:"After my e-bike became unusable, I repurposed its battery into a portable power bank rather than leaving the battery unused.",
    contribution:"I developed the electrical concept, selecting and integrating voltage-conversion modules, USB charging hardware, fuses and a cooling approach. I also designed a new case and handle, then soldered and assembled the electronics myself.",
    sections:[["Electrical integration","The project combines the original battery with conversion and USB charging modules to provide useful portable outputs. The wiring, protection and component layout were part of the design work."],["Enclosure and assembly","I designed custom enclosure components in Fusion 360 and built the unit around the selected electronics."]],
    media:[
      {type:"video",file:"portable-battery/PXL_20261108_182652987.TS.mp4",caption:"Portable battery assembly and hardware",duration:20},
      {type:"video",file:"portable-battery/PXL_20261108_183117486.TS.mp4",caption:"Portable power unit demonstration",duration:20},
      {type:"image",file:"portable-battery/IMG-20260623-WA0165.jpg",caption:"Original e-bike battery before conversion"},
      {type:"image",file:"portable-battery/IMG-20260623-WA0166.jpg",caption:"Battery and components for the power-bank build"},
      {type:"image",file:"portable-battery/PXL_20260830_140022836.jpg",caption:"Portable battery project — electronics and assembly"},
      {type:"image",file:"portable-battery/PXL_20261108_183116090.jpg",caption:"Portable power bank — completed enclosure"}
    ]
  },
  {
    id:"linear-differential-transmission", title:"Linear Differential Transmission", category:"MECHANISM RESEARCH",
    description:"An early-stage research project exploring a linear transmission concept driven by two motors.",
    hero:"linear-differential-transmission/hero.jpeg",
    tools:["Onshape","Stepper motors","Motor controllers","Arduino Nano","C++","Kinematics"],
    overview:"This ongoing research project investigates a linear transmission in which two motor inputs are combined to produce an output motion. The concept aims to let both motors operate in favorable performance regions while providing a useful combined transmission behavior.",
    contribution:"I am the primary student researcher, responsible for developing the test hardware, programming the control system and investigating the mechanism's behavior. The project began in 2026 under the supervision of Dr. Oded Medina and is still at an early stage.",
    sections:[["Operating concept","The mechanism uses the relative speeds of two motors to create the desired transmission output. The current work is focused on building a test platform and characterizing its behavior."],["Current stage","This is an active research effort. The prototype and experiments are being developed, so performance claims and applications remain to be validated."]],
    media:[
      {type:"video",file:"linear-differential-transmission/PXL_20261202_222537292.TS.mp4",caption:"Linear differential transmission prototype",duration:20},
      {type:"video",file:"linear-differential-transmission/PXL_20261202_222914794.TS.mp4",caption:"Two-motor transmission test",duration:20}
    ]
  }
];

function assetUrl(file){
  return repoRoot + file.split("/").map(encodeURIComponent).join("/");
}
function videoUrl(file) {
  return `https://media.githubusercontent.com/media/yehudadi/yehudadi.github.io/main/assets/images/${file
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}
function setHero(img, project){
  if(!project.hero){
    img.remove();
    img.parentElement.innerHTML='<span class="image-fallback">VIDEO DEMONSTRATION</span>';
    return;
  }
  img.loading="eager";
  img.decoding="async";
  img.src=assetUrl(project.hero);
  img.onerror=()=>{
    img.remove();
    img.parentElement.innerHTML='<span class="image-fallback">PROJECT PHOTO</span>';
  };
}
function mediaMarkup(item){
  const caption=item.caption;
  if(item.type==="video"){
    return `<figure class="gallery-item gallery-video"><video controls playsinline preload="metadata" data-max-duration="${item.duration||20}" aria-label="${caption}"><source src="${videoUrl(item.file)}" type="video/mp4">Your browser does not support video playback.</video><figcaption>${caption}</figcaption></figure>`;
  }
  return `<figure class="gallery-item"><img src="${assetUrl(item.file)}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
}

const grid=document.querySelector("#project-grid");
if(grid){
  grid.innerHTML=projects.map(p=>`<a class="project-card" href="project.html?id=${p.id}"><div class="project-image">${p.hero ? `<img src="${assetUrl(p.hero)}" alt="${p.title}" loading="eager" decoding="async">` : '<span class="image-fallback">PROJECT PHOTO</span>'}</div><div class="card-meta">${p.category}</div><h3>${p.title}</h3><p>${p.description}</p></a>`).join("");
  grid.querySelectorAll(".project-image img").forEach(img=>{
    img.addEventListener("error",()=>{
      img.replaceWith(Object.assign(document.createElement("span"),{className:"image-fallback",textContent:"PROJECT PHOTO"}));
    },{once:true});
  });
}

const detail=document.querySelector("#project-detail");
if(detail){
  const id=new URLSearchParams(location.search).get("id");
  const p=projects.find(item=>item.id===id);
  if(!p){
    detail.innerHTML='<p>Project not found. <a href="index.html#projects">Return to projects</a>.</p>';
  }else{
    document.title=p.title+" | Yehuda Makdoosi";
    const sections=p.sections.map(([heading,body])=>`<h2>${heading}</h2><p>${body}</p>`).join("");
    const repo=p.repo?`<a class="repo-link" href="${p.repo}" target="_blank" rel="noreferrer">View project on GitHub ↗</a>`:"";
    const gallery=p.media.length?p.media.map(mediaMarkup).join(""):'<p class="gallery-note">No additional project media has been added yet.</p>';
    detail.innerHTML=`<a class="back-link" href="index.html#projects">← All projects</a>
      <header class="detail-head"><p class="eyebrow">${p.category}</p><h1>${p.title}</h1><p class="detail-lead">${p.description}</p></header>
      <div class="detail-hero"><img data-project-hero="${p.id}" alt="${p.title}"></div>
      <div class="detail-layout"><article class="detail-content">
        <h2>Overview</h2><p>${p.overview}</p><h2>My contribution</h2><p>${p.contribution}</p>${sections}
        <h2>Project media</h2><div class="gallery">${gallery}</div>
      </article><aside class="detail-aside"><h3>Tools & skills</h3><div class="skill-list">${p.tools.map(t=>`<span>${t}</span>`).join("")}</div>${repo}</aside></div>`;
    const heroImage=detail.querySelector("[data-project-hero]");
    if(heroImage)setHero(heroImage,p);
    detail.querySelectorAll("video[data-max-duration]").forEach(video=>{
      const max=Number(video.dataset.maxDuration);
      video.addEventListener("timeupdate",()=>{
        if(video.currentTime>=max){video.pause();video.currentTime=max;}
      });
    });
  }
}
