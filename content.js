/* ==================================================================
   content.js: EVERYTHING ON YOUR SITE IS WRITTEN HERE.
   Edit the text, save, refresh the browser. That's it.

   Tips
   - Text goes inside "double quotes". If you need a double quote
     inside text, use “curly quotes” instead.
   - Every item in a list ends with a comma.
   - You can use simple HTML inside any text: <strong>bold</strong>,
     <em>italic</em>, <a href="https://...">a link</a>.
   - Images go in the assets/ folder, then reference them as
     "assets/your-photo.jpg".
   ================================================================== */

window.SITE = {
  name: "Feiyu Wu",
  authorName: "F. Wu",            // bolded in publication author lists
  tagline: "Mechanical engineering student at Northeastern University, minoring in robotics and mathematics. I like building things I can ride, race, or fly.",
  email: "wu.feiyu@northeastern.edu",
  location: "Boston, MA",
  resumePdf: "assets/Feiyu_Wu_Resume.pdf",
  updated: "2026-11-30",          // change this whenever you update the site
  links: {
    github: "https://github.com/thefeiyu",
    linkedin: "https://linkedin.com/in/feiyu-wu",
  },

  about: [
    "I’m a mechanical engineering student at Northeastern, graduating in May 2028. Most recently I spent eight months as a thermal systems engineering co-op at Bosch, rebuilding a test bench for electric-vehicle thermal management.",
    "Before that I did research on passive perching mechanisms for flying robots at Colorado State’s Adaptive Robotics Lab, which led to two publications, and built a Python interface for FPGA stochastic computing at MIT.",
    "Outside of work I race karts and sim race, restore watches, ride motorcycles, and snowsports.",
  ],

  contactNote: "The best way to reach me is email. I’m happy to talk about co-ops, research, or anything with an engine.",

  /* ---------------- PROJECTS ----------------
     To add a project: copy one whole { ... } block, paste it where you
     want it in the list (order here = order on the site), and edit it.
     slug     = short name used in the web address (lowercase, dashes)
     featured = true shows it on the home page
     hidden   = true hides the project everywhere without deleting it
     cover    = optional image path; delete the line if you don't have one
     sections = the write-up. Each has a heading, and optionally
                paragraphs, bullets, and images (with captions).
     log      = optional dated build log, great for ongoing projects
     images   = 2+ images in a section show side by side. Optional extras:
                wide: true       makes one image span the full width
                fit: "contain"   shows the whole image uncropped (sketches, CAD)
  */
  projectsIntro: "Things I’ve designed, built, and tested, at work, in the lab, and in the garage.",

  projects: [
    {
      slug: "minibike",
      hidden: true,          // delete this line (or set to false) to show it again
      title: "Compact storable minibike",
      dates: "Sep 2026 – present",
      status: "in progress",
      context: "personal project",
      featured: true,
      // cover: "assets/minibike-cover.jpg",
      tags: ["CAD", "fabrication", "welding", "powertrain"],
      summary: "A collapsible minibike inspired by the WWII Welbike, designed to be fuel efficient and to fold down small enough to store anywhere.",
      sections: [
        {
          heading: "goals",
          bullets: [
            "Fold down into a compact package for storage and transport",
            "Stay fuel efficient for short-range trips",
            // add your target dimensions, weight, engine, etc.
          ],
        },
        {
          heading: "design",
          paragraphs: [
            "Replace this with how the folding mechanism works, frame material choices, and what you learned from the original Welbike.",
          ],
          images: [
            // { src: "assets/minibike-cad.png", caption: "Folding frame in Onshape" },
          ],
        },
      ],
      log: [
        { date: "Sep 2026", text: "Started the project." },
        // { date: "Dec 2026", text: "Frame welded and test-folded." },
      ],
      links: [
        // { label: "Onshape model", url: "https://..." },
      ],
    },

    {
      slug: "ev-test-bench",
      title: "EV thermal test bench rebuild",
      dates: "Jan 2026 – Aug 2026",
      context: "Bosch co-op",
      featured: true,
      tags: ["thermodynamics", "LabVIEW", "instrumentation", "CAD", "CNC"],
      summary: "Re-engineered the coolant, refrigerant, and air flow paths of an electric-vehicle thermal management test bench at Robert Bosch LLC.",
      sections: [
        {
          heading: "what I did",
          bullets: [
            "Integrated pumps and parallel control valves, then mapped flow performance curves across 36 valve configurations (12 gate valve × 3 ball valve positions)",
            "Calibrated and validated 100+ thermocouples alongside RTDs, flowmeters, and differential-pressure flow calculations",
            "Revised LabVIEW control logic and automated data reporting",
            "Ran energy balance validations across 20+ test cases and BLEVE safety modeling comparing R-290 and R-1234yf refrigerants",
            "Designed and fabricated mounts for pumps, valves, and e-compressors using CAD, 3D printing, and CNC machining",
          ],
        },
      ],
    },

    {
      slug: "perching-robot",
      title: "Passive perching mechanism for flying robots",
      dates: "Jun 2020 – Aug 2023",
      context: "Colorado State University, Adaptive Robotics Lab",
      featured: true,
      tags: ["robotics", "mechanism design", "shape memory alloys", "research"],
      summary: "Bistable mechanisms that let small drones perch on ceilings and walls without powered grippers. Published at ICRA 2022 and in Advanced Intelligent Systems.",
      sections: [
        {
          heading: "overview",
          bullets: [
            "Modeled and assembled passive bistable mechanisms that let flying robots attach to ceilings and vertical surfaces",
            "Designed and fabricated a custom passive suction cup that holds over 35 N and releases easily",
            "Used shape memory alloys to tune the triggering force, so the mechanism adapts to different contact speeds and angles",
          ],
        },
      ],
      links: [
        { label: "ICRA 2022 paper", url: "https://doi.org/10.1109/ICRA46639.2022.9811671" },
        { label: "Advanced Intelligent Systems paper", url: "https://doi.org/10.1002/aisy.202500107" },
      ],
    },

    {
      slug: "go-kart",
      title: "670cc roll-cage go-kart",
      dates: "Spring 2022",
      status: "complete",
      context: "IB Personal Project",
      featured: true,
      cover: "assets/go-kart/finished-kart.jpg",
      coverAlt: "Finished tube-frame go-kart with seat, steering wheel, and wheels, parked in snow",
      tags: ["Onshape", "MIG welding", "tube-frame fabrication", "drivetrain", "torque converter"],
      summary: "I designed and welded a full roll-cage go-kart frame, then fitted it with a 22 hp Predator 670cc V-twin and a torque converter. I learned to weld and fabricate along the way, under a mentor at a local welding shop.",
      sections: [
        {
          heading: "why a roll cage",
          paragraphs: [
            "Almost every go-kart frame I researched was the same: flat, compact, and open. Bumpers help, but the driver’s arms and body are still exposed. I designed a frame closer to a car roll cage instead, so the driver is protected on every side.",
          ],
        },
        {
          heading: "design",
          paragraphs: [
            "I started with sketches in my notebook (1 grid = 10 cm). I began with a boxy floor, then rounded off corners so the shape could be triangulated. I widened the frame to 1 m after the first version came out too narrow. Triangulation keeps the frame stiff and minimizes flex.",
            "I then modeled the frame in Onshape. Angled planes held each sketch, and the beam tool turned the sketch lines into tube. The final frame measured 1 × 2.9 × 1 m (W×L×H). It has a driver cell of about 1 × 1.1 × 1 m and an engine bay of 1 × 0.8 m.",
          ],
          images: [
            { src: "assets/go-kart/sketches.jpg", caption: "Early frame layouts from my notebook", fit: "contain" },
            { src: "assets/go-kart/frame-cad.jpg", caption: "Final frame modeled in Onshape", fit: "contain" },
          ],
        },
        {
          heading: "parts and drivetrain",
          paragraphs: [
            "I built a parts list organized by system: drivetrain, steering, engine, wheels, and safety gear like a harness and helmet. The hardest part was compatibility. For example, the engine and axle sprockets had to match the same chain size.",
            "The engine is a Predator 670cc V-twin making about 22 hp. I first wanted a centrifugal clutch for top speed. But the kart is heavier than a racing kart, and the clutches rated for that power were either undersized or over $1,000. I switched to a torque converter, which handles the power and adjusts the ratio with engine RPM.",
          ],
        },
        {
          heading: "material",
          paragraphs: [
            "My plan was AISI 4130 chromoly, which has a tensile strength of about 560 MPa. Its price had doubled that year, though. My mentor Caleb, owner of Distinctive Welding Inc., and I settled on 1-inch schedule 40 steel pipe, with a tensile strength of about 470 MPa.",
          ],
        },
        {
          heading: "fabrication",
          paragraphs: [
            "Before touching the frame, I practiced on a 4 × 4 × 4 in cube to learn the band saw and basic welding.",
          ],
          bullets: [
            "<strong>Tack both sides before welding out.</strong> A full bead on one side pulls the joint toward it, so tacking first keeps the pieces flat.",
            "<strong>Draw it full-scale with trig, not a protractor.</strong> On long tubes, half a degree of error grows to 2–3 cm. I laid out the right-triangle legs from Onshape and checked distances from a centerline to keep the frame symmetric.",
            "<strong>Cut with a jig and a level.</strong> I used a miter saw for the angles and a bubble level to keep each tube upright, so the joints lined up at assembly.",
            "<strong>Brace joints temporarily.</strong> I tacked on short ½-inch bars to hold angles while welding, then cut them off afterward.",
            "<strong>Repair blow-through.</strong> Where the thin wall melted through, I lowered the voltage and closed the hole with small tacks, pausing between each to let it cool. Then I built the weld up thicker than the tube wall.",
            "<strong>Grind flush, not concave.</strong> Grinding past flush thins the wall and weakens the joint.",
            "<strong>Clamp the floor flat.</strong> The bottom layer had warped slightly, so we clamped it to the table. I then built the upper structure in flat sections and tacked them into place.",
          ],
          images: [
            { src: "assets/go-kart/cut-list.jpg", caption: "Cut list and full-scale layout" },
            { src: "assets/go-kart/tacking-on-drawing.jpg", caption: "Tacking tubes over the full-scale drawing" },
            { src: "assets/go-kart/bottom-layer.jpg", caption: "Finished bottom layer, welds ground flush" },
            { src: "assets/go-kart/welding.jpg", caption: "Welding practice" },
            { src: "assets/go-kart/full-frame.jpg", caption: "Completed frame on the welding table", wide: true },
          ],
        },
        {
          heading: "assembly",
          bullets: [
            "Slid the rear axle through all four bearings before welding the mounts, so the bearings were aligned by the axle itself",
            "Tacked each steering spindle bracket once, then bent it straight against a level before welding it fully and adding gussets",
            "The shop crane was blocked, so I used a forklift to lower the frame over the engine and hoisted the engine from inside it",
            "Built a motor mount across three crossbars with slotted holes, so the engine can slide to tension the chain",
            "Mounted the torque converter and battery tray, and placed the fuel tank above the engine for gravity feed",
            "Ran the first test on jack stands to check the throttle cable and brakes before driving",
          ],
          images: [
            { src: "assets/go-kart/engine-drop.jpg", caption: "Lowering the frame over the engine with a forklift" },
            { src: "assets/go-kart/drivetrain.jpg", caption: "Torque converter, chain, and rear axle" },
          ],
        },
      ],
      links: [
        { label: "Full project report (PDF)", url: "assets/go-kart/go-kart-report.pdf" },
      ],
    },
  ],

  /* ---------------- CAD ----------------
     Each model gets its own page at cad/<slug>.md, listed on the cad/
     index. The folder only appears once there's at least one model.

     slug      = short name for the web address (lowercase, dashes)
     hidden    = true hides the model without deleting it
     sections  = optional write-up, exactly like projects: headings,
                 paragraphs, bullets, and images (e.g. photos in use)

     model     = a .glb file for the interactive 3D viewer (optional)
     poster    = an image shown before the 3D model loads, or on its own
                 if there's no model. Use a PNG with a transparent
                 background so it floats like the 3D view.
     downloads = files people can download, like STEP or STL (optional)
     links     = e.g. a public Onshape link (optional)
     project   = slug of a project page to link to, like "go-kart" (optional)
     orientation = rotate a model that loads sideways, e.g. "0deg -90deg 0deg"
     autoRotate  = false stops the slow spin for that model

     Put the files in assets/cad/, then copy one of the entries below.
  */
  cad: [
    {
      slug: "perching-mechanism",
      title: "Perching mechanism",
      date: "2020 – 2023",
      software: "Onshape",
      description: "Passive perching mechanism for flying robots, from my research at Colorado State’s Adaptive Robotics Lab.",
      model: "assets/cad/perching-mechanism.glb",
      poster: "assets/cad/perching-mechanism.png",
      posterAlt: "Render of a multi-part perching mechanism assembly above a clear suction cup",
      project: "perching-robot",
      downloads: [{ label: "STEP", url: "assets/cad/perching-mechanism.step" }],
    },
    {
      slug: "go-kart-chassis",
      title: "Go-kart chassis",
      date: "2021",
      software: "Onshape",
      description: "Roll-cage frame for my 670cc go-kart, modeled with angled sketch planes and Onshape’s beam tool in 1-inch schedule 40 pipe.",
      model: "assets/cad/go-kart-chassis.glb",
      poster: "assets/cad/go-kart-chassis.png",
      posterAlt: "Render of a triangulated tube-frame go-kart chassis",
      project: "go-kart",
      downloads: [{ label: "STEP", url: "assets/cad/go-kart-chassis.step" }],
      sections: [
        {
          heading: "built",
          paragraphs: ["I welded the real frame from this model in 1-inch schedule 40 pipe, then fitted it with a 670cc V-twin and a torque converter."],
          images: [
            { src: "assets/go-kart/full-frame.jpg", caption: "The finished frame on the welding table" },
            { src: "assets/go-kart/finished-kart.jpg", caption: "Assembled with seat, steering, and wheels" },
          ],
        },
      ],
    },
    {
      slug: "cable-strain-relief",
      title: "Cable strain relief",
      date: "2026",
      software: "SolidWorks",
      tags: ["3D printing", "80/20", "test bench"],
      description: "A strain relief I designed and printed for the pressure transducer cables on our EV thermal test bench at Bosch. The transducer connections are delicate, so taking the load off them extends their life and cuts down on failures and damage during maintenance. Additionally, this bracket can be easily mounted onto 80/20 test bench with quarter-turn T-slot twist on keys.",
      model: "assets/cad/cable-strain-relief.glb",
      poster: "assets/cad/cable-strain-relief.png",
      posterAlt: "Render of a cable strain relief: a base with seven cable cradles, a clip-on cover, and two twist-lock fasteners",
      project: "ev-test-bench",
      downloads: [{ label: "STEP", url: "assets/cad/cable-strain-relief.step" }],
      sections: [
        {
          heading: "in use",
          images: [
            { src: "assets/cad/cable-strain-relief-in-use.jpg", caption: "Mounted on the test bench’s 80/20 frame, holding seven transducer cables", alt: "Light grey 3D-printed strain relief clamping seven cables to an aluminum extrusion" },
          ],
        },
      ],
    },
    {
      slug: "modular-valve-bracket",
      title: "Modular valve bracket",
      date: "2026",
      tags: ["3D printing", "rapid prototyping", "snap fit", "customer demo"],
      description: "A modular, snap-together bracket I designed to hold valves for a customer demonstration at a Bosch lab, showcasing what the valves can do. It was assigned on a Thursday and demonstrated on Monday, so the design had to be finished by Friday evening.",
      model: "assets/cad/modular-valve-bracket.glb",
      poster: "assets/cad/modular-valve-bracket.png",
      posterAlt: "Render of one T-shaped valve bracket module with a hanging clip attached at the end",
      downloads: [{ label: "STEP", url: "assets/cad/modular-valve-bracket.step" }],
      sections: [
        {
          heading: "why modular",
          paragraphs: [
            "Making each valve its own module meant I could test and validate the design on a single valve first, then add more once it was finalized.",
          ],
        },
        {
          heading: "process",
          paragraphs: [
            "After taking all the measurements I needed, I drafted the bracket and 3D printed test pieces to check fit and function. A few quick revisions later, the design was done by Friday evening, and I printed the final parts on multiple printers at once to finish in time.",
          ],
        },
        {
          heading: "snap-together design",
          paragraphs: [
            "Everything snaps together securely: brackets snap to each other, the clip snaps onto the bracket, and each valve snaps into its bracket. The clip then simply hangs on the lip of the test rig.",
          ],
          images: [
            { src: "assets/cad/modular-valve-bracket-clip.jpg", caption: "Clip snapped onto the end of a bracket", alt: "Hand holding a light grey printed bracket end with the hanging clip attached" },
            { src: "assets/cad/modular-valve-bracket-pieces.jpg", caption: "A single module next to a row of printed brackets", alt: "Hand holding one printed T-shaped bracket module, with more modules on the desk behind" },
            { src: "assets/cad/modular-valve-bracket-assembly.jpg", caption: "Five modules snapped together, ready for five valves", alt: "Five light grey printed bracket modules joined in a row on a table", wide: true },
          ],
        },
        {
          heading: "before and after",
          paragraphs: ["The after photo shows the bracket partway through installation; I didn’t get a photo of the final setup."],
          images: [
            { src: "assets/cad/valve-demo-before.jpg", caption: "Before: valves hanging loosely from the tubing over the beakers", alt: "Five valves dangling from clear tubing above measuring beakers on a test rig" },
            { src: "assets/cad/valve-demo-after.jpg", caption: "After: valves held in the printed brackets, hung on the rig’s lip", alt: "Valves held upright in light grey printed brackets mounted along the edge of the test rig" },
          ],
        },
      ],
    },
    {
      slug: "exv-mounts",
      title: "EXV mounts",
      date: "2026",
      software: "SolidWorks",
      tags: ["CNC machining", "aluminum", "80/20", "test bench"],
      description: "On our EV thermal test bench at Bosch, the electronic expansion valves (EXVs) were suspended by the copper tubing connected to them. That put stress on the joints and led to failures and leaks. I designed and CNC machined aluminum mounts for two valves, then mounted them on added 80/20 supports so the copper connections no longer carry the valves’ weight.",
      model: "assets/cad/exv-mounts.glb",
      poster: "assets/cad/exv-mounts.png",
      posterAlt: "Render of two rectangular mounting plates with slotted mounting holes: a top plate with a round valve opening and a base plate with a rectangular pocket",
      project: "ev-test-bench",
      downloads: [{ label: "STEP", url: "assets/cad/exv-mounts.step" }],
      sections: [
        {
          heading: "in use",
          images: [
            { src: "assets/cad/exv-mounts-in-use.jpg", caption: "Installed on the test bench: the valve held between the two aluminum plates, mounted on added 80/20", alt: "An expansion valve clamped between two machined aluminum plates bolted to an aluminum extrusion, surrounded by insulated refrigerant lines" },
          ],
        },
      ],
    },
    {
      slug: "condensate-line-bracket",
      title: "Condensate line bracket",
      software: "SolidWorks",
      date: "2026",
      tags: ["3D printing", "80/20", "test bench", "humidity testing"],
      description: "A 3D-printed bracket for routing the condensate drain line on our EV thermal test bench at Bosch. It installs on the 80/20 frame with a quarter-turn T-slot key, the same one used on my cable strain relief, and the drain tubing simply clips in. That made it easy to mass produce and quick to install along the whole run.",
      model: "assets/cad/condensate-line-bracket.glb",
      poster: "assets/cad/condensate-line-bracket.png",
      posterAlt: "Render of a compact bracket with a T-slot key on one side and an open clip for tubing on the other",
      project: "ev-test-bench",
      downloads: [{ label: "STEP", url: "assets/cad/condensate-line-bracket.step" }],
      sections: [
        {
          heading: "the problem",
          paragraphs: [
            "During high-humidity testing, the original condensate tank kept overflowing. I used these brackets to extend the condensate drain pump’s line down to a 5-gallon bucket.",
          ],
          images: [
            { src: "assets/cad/condensate-drain-setup.jpg", caption: "Full drain run from the test bench down to the 5-gallon bucket", alt: "Clear drain line running from the test bench down past an air duct into a white 5-gallon bucket" },
          ],
        },
        {
          heading: "keeping the air loop closed",
          paragraphs: [
            "Letting the tube drain straight to open air would have opened the air loop to the atmosphere and lost energy from the system. Instead, I configured the drain tubing into a P-trap before the bucket, so the air loop stayed a closed system.",
            "The setup also gave us a new measurement: by measuring how much water collected per hour of testing, we could determine the rate of condensation.",
          ],
          images: [
            { src: "assets/cad/condensate-line-bracket-in-use.jpg", caption: "Brackets holding the drain line along the 80/20 frame", alt: "Clear drain tubing clipped into light grey printed brackets along an aluminum extrusion frame" },
          ],
        },
      ],
    },
    {
      slug: "ner-steering-wheel",
      title: "NER steering wheel prototype",
      software: "Onshape",
      date: "2024",
      model: "assets/cad/ner-steering-wheel.glb",
      poster: "assets/cad/ner-steering-wheel.png",
      posterAlt: "Render of a flat steering wheel plate with button holes and contoured grips",
      downloads: [{ label: "STEP", url: "assets/cad/ner-steering-wheel.step" }],
    },
    {
      slug: "gauge-housing",
      title: "Gauge housing",
      software: "SolidWorks",
      date: "2026",
      tags: ["3D printing", "automotive"],
      description: "A custom pod I designed for a friend’s race car to hold his wideband air/fuel gauge on the dash.",
      model: "assets/cad/gauge-housing.glb",
      poster: "assets/cad/gauge-housing.png",
      posterAlt: "Render of a rounded gauge pod with a circular opening for the gauge",
      downloads: [{ label: "STEP", url: "assets/cad/gauge-housing.step" }],
      sections: [
        {
          heading: "installed",
          images: [
            { src: "assets/cad/gauge-housing-installed.jpg", caption: "Installed in the car, with the wideband air/fuel gauge reading 14.6", alt: "Light grey gauge pod with a glowing blue air/fuel gauge, mounted on a car dash beside the steering wheel" },
          ],
        },
        {
          heading: "printed part",
          images: [
            { src: "assets/cad/gauge-housing-front.jpg", caption: "Front, with the gauge fitted", alt: "Printed gauge pod held in hand, with the gauge seated in the front opening" },
            { src: "assets/cad/gauge-housing-top.jpg", caption: "Top", alt: "Top of the printed gauge pod, showing its curved shell" },
            { src: "assets/cad/gauge-housing-back.jpg", caption: "Back", alt: "Back of the printed gauge pod with two round openings and a rectangular cutout", wide: true },
          ],
        },
      ],
    },
  ],

  /* ---------------- MOTORSPORTS ----------------
     To add a result, copy a { year: ..., title: ..., detail: ... } line
     into the right group. Add a whole new group (e.g. "Motorcycles")
     by copying a { group: ..., items: [...] } block.
  */
  motorsports: {
    intro: "I race karts and sim, and ride motorcycles. Engineering is how I got into motorsports, and racing is why I keep building.",
    // Groups show in this order. Within each group, keep newest first.
    // year can be "" for results without a single date.
    achievements: [
      {
        group: "Sim racing",
        items: [
          { year: "2026", title: "iRacing Sports Car Challenge by Falken Tyre", detail: "Season 2, Division 3 champion" },
          { year: "2026", title: "iRacing GT4 Falken Tyre Challenge", detail: "Season 2, Division 3 champion" },
          { year: "2026", title: "24H of Daytona", detail: "Division 1, top-5 class finish" },
          { year: "2024", title: "WSS MX-5 Cup Summer Championship", detail: "P7 finish" },
          { year: "2024", title: "Hyundai N Virtual Cup", detail: "Regional qualifier" },
        ],
      },
      {
        group: "Karting",
        items: [
          { year: "2025", title: "K1 Speed Jessup former track record holder", detail: "New track layout" },
          { year: "2024", title: "K1 Speed Teen National Championship qualifier", detail: "" },
          { year: "", title: "K1 Speed Teen Regional Championship podium", detail: "3rd"},
          { year: "", title: "K1 Speed Teen League winner", detail: "1× win" },
          { year: "", title: "K1 Speed Teen League podiums", detail: "2× podiums" },
          { year: "", title: "K1 Speed Adult League podium", detail: "1× podium" },
        ],
      },
    ],
    sponsorship: {
      text: "I’m open to sponsorships and partnerships for the upcoming season. I can offer:",
      offers: [
        "Logo placement on my kart, suit, and helmet",
        "Race recaps and posts on my social media",
        "Engineering write-ups on this site featuring parts and gear I use",
      ],
      // mediaKit: "assets/media-kit.pdf",   // optional: uncomment if you make one
      emailSubject: "Sponsorship inquiry",
    },

    /* ---------------- ONBOARDS ----------------
       Each page is a filterable list of laps. Click a lap to open its
       page with a synced multi-camera player.

       filters = which fields get filter buttons, in this order. To add a
                 new filter later (e.g. "layout", "weather", "tags"), give
                 laps that field and add its name here. A field can be one
                 value ("GT4") or a list (["night", "rain"]).
       columns = what the list shows, in this order.
       fields  = display names for any field (optional).

       Each lap:
         slug   short unique name for the web address
         sim, car, class, track: use the exact names the sim uses
         time   "1:30.197"     date   "2026-05-02" (leave "" if unknown)
         cams   first one is the default view; list cockpit first when you have it.
                Each cam: { name: "Chase", src: "assets/onboards/<slug>/chase.mp4" }
                All cams of a lap must be trimmed to the same start (Claude does this).
         poster image shown before playing (optional)
         notes  optional text under the video
       hidden: true on a page hides it until you're ready. */
    onboards: [
      {
        slug: "sim-onboards",
        title: "Sim onboards",
        filters: ["sim", "class", "car", "track"],
        columns: ["sim", "car", "track", "time", "date"],
        laps: [
          {
            slug: "oschersleben-gp-mercedes-amg-gt4",
            sim: "iRacing",
            car: "Mercedes-AMG GT4",
            class: "GT4",
            track: "Motorsport Arena Oschersleben - Grand Prix",
            time: "1:30.197",
            date: "2026-05-02",
            poster: "assets/onboards/oschersleben-gp-mercedes-amg-gt4/poster.jpg",
            cams: [
              { name: "Roll bar", src: "assets/onboards/oschersleben-gp-mercedes-amg-gt4/roll-bar.mp4" },
              { name: "Chase", src: "assets/onboards/oschersleben-gp-mercedes-amg-gt4/chase.mp4" },
              { name: "TV1", src: "assets/onboards/oschersleben-gp-mercedes-amg-gt4/tv1.mp4" },
            ],
          },
          {
            slug: "barber-mercedes-amg-gt4",
            sim: "iRacing",
            car: "Mercedes-AMG GT4",
            class: "GT4",
            track: "Barber Motorsports Park - Full Course",
            time: "1:28.905",
            date: "2026-04-19",
            poster: "assets/onboards/barber-mercedes-amg-gt4/poster.jpg",
            cams: [
              { name: "Cockpit", src: "assets/onboards/barber-mercedes-amg-gt4/cockpit.mp4" },
              { name: "Roll bar", src: "assets/onboards/barber-mercedes-amg-gt4/roll-bar.mp4" },
              { name: "Chase", src: "assets/onboards/barber-mercedes-amg-gt4/chase.mp4" },
              { name: "TV1", src: "assets/onboards/barber-mercedes-amg-gt4/tv1.mp4" },
            ],
          },
          {
            slug: "sonoma-sports-car-alt-mercedes-amg-gt4",
            sim: "iRacing",
            car: "Mercedes-AMG GT4",
            class: "GT4",
            track: "Sonoma Raceway - Sports Car Course Alt",
            time: "1:37.674",
            date: "2026-04-07",
            poster: "assets/onboards/sonoma-sports-car-alt-mercedes-amg-gt4/poster.jpg",
            cams: [
              { name: "Cockpit", src: "assets/onboards/sonoma-sports-car-alt-mercedes-amg-gt4/cockpit.mp4" },
              { name: "Roll bar", src: "assets/onboards/sonoma-sports-car-alt-mercedes-amg-gt4/roll-bar.mp4" },
              { name: "TV1", src: "assets/onboards/sonoma-sports-car-alt-mercedes-amg-gt4/tv1.mp4" },
            ],
          },
          {
            slug: "adelaide-mercedes-amg-gt4",
            sim: "iRacing",
            car: "Mercedes-AMG GT4",
            class: "GT4",
            track: "Adelaide Street Circuit - Street Circuit",
            time: "1:23.483",
            date: "2026-03-22",
            poster: "assets/onboards/adelaide-mercedes-amg-gt4/poster.jpg",
            cams: [
              { name: "Cockpit", src: "assets/onboards/adelaide-mercedes-amg-gt4/cockpit.mp4" },
              { name: "Chase", src: "assets/onboards/adelaide-mercedes-amg-gt4/chase.mp4" },
              { name: "TV1", src: "assets/onboards/adelaide-mercedes-amg-gt4/tv1.mp4" },
            ],
          },
        ],
      },
      {
        slug: "karting-onboards",
        title: "Karting onboards",
        intro: "Onboard laps from the kart.",
        filters: ["track", "kart"],
        columns: ["track", "kart", "time", "date"],
        laps: [],
      },
    ],
  },

  /* ---------------- PUBLICATIONS ---------------- */
  publications: [
    {
      title: "Tunable Mechanism Enables Robust Surface Perching Under Different Landing Impacts and Orientation Misalignment",
      authors: "M. Saikot, F. Wu, E. Lerner, and J. Zhao",
      venue: "Advanced Intelligent Systems, 2025, 7, 2500107",
      doi: "10.1002/aisy.202500107",
    },
    {
      title: "A Novel Passive Mechanism for Flying Robots to Perch onto Surfaces",
      authors: "H. Hsiao, F. Wu, J. Sun, and J. Zhao",
      venue: "ICRA 2022, Philadelphia, PA, pp. 1183–1189",
      doi: "10.1109/ICRA46639.2022.9811671",
    },
  ],

  /* ---------------- RESUME ---------------- */
  resume: {
    education: [
      {
        school: "Northeastern University",
        location: "Boston, MA",
        detail: "B.S. Mechanical Engineering; minors in Robotics and Mathematics",
        dates: "Expected May 2028",
        bullets: [
          "GPA 3.61 / 4.00, Dean’s List",
          "Coursework: Fluid Mechanics, Thermodynamics, Mechanics of Materials, Computer Vision",
        ],
      },
    ],

    experience: [
      {
        org: "Robert Bosch LLC, Thermal Management for Electric Vehicles Lab",
        location: "Waltham, MA",
        role: "Thermal Systems Engineering Co-op",
        dates: "Jan 2026 – Aug 2026",
        bullets: [
          "Re-engineered test bench coolant, refrigerant, and air flow paths; integrated pumps and parallel control valves; mapped flow performance curves across 36 valve configurations (12 gate valve and 3 ball valve positions) to improve testing efficiency",
          "Performed data analysis, thermodynamic calculations, and energy balance validations across 20+ test cases; conducted BLEVE EPA safety compliance modeling comparing rupture pulse energies between R-290 and R-1234yf refrigerants",
          "Calibrated and validated 100+ thermocouples alongside RTDs, flowmeters, and differential-pressure flow calculations; revised LabVIEW control logic and automated data reporting while maintaining hardware-to-software continuity",
          "Designed and fabricated custom mounts for pumps, valves, and e-compressors via CAD, 3D printing, and CNC machining; integrated environmental humidification systems and mapped controller-to-ambient humidity offsets",
        ],
      },
      {
        org: "The 1916 Company, Radcliffe Jewelers",
        location: "Pikesville, MD",
        role: "Watch Technician Intern",
        dates: "Jul 2025 – Sep 2025",
        bullets: [
          "Serviced, regulated, and sized mechanical and quartz timepieces on-site using horological tooling across luxury maisons including Rolex, Cartier, Grand Seiko, Omega, Jaeger-LeCoultre, IWC, Breguet, Breitling, and TAG Heuer",
          "Polished, cleaned, and inspected watches and jewelry using ultrasonic cleaners, polishing machines, dry/wet pressure testers, steamers, and microscopes; identified necessary repairs",
        ],
      },
      {
        org: "MIT Research Laboratory of Electronics",
        location: "Cambridge, MA",
        role: "Research Intern",
        dates: "Apr 2024 – Aug 2024",
        bullets: [
          "Designed a Python user interface for a stochastic computation demonstration on field-programmable gate arrays (FPGA)",
          "Presented a research poster at the 2024 SUPREME Annual Review at MIT",
        ],
      },
      {
        org: "Colorado State University, Adaptive Robotics Lab",
        location: "Fort Collins, CO",
        role: "Research Intern",
        dates: "Jun 2020 – Aug 2023",
        bullets: [
          "3D modeled and assembled passive bistable mechanisms for flying robots to mount onto ceilings and vertical surfaces",
          "Designed and fabricated a custom passive suction cup able to withstand forces upwards of 35 N with an easy-release design",
          "Used shape memory alloys to adjust the mechanism’s triggering force, adapting to different contact speeds and angles",
        ],
      },
    ],

    skills: [
      { group: "Mechanical", items: ["3D printing", "Welding / metal working", "80/20", "Rapid prototyping", "Thermodynamic modeling"] },
      { group: "Electrical", items: ["Soldering and wiring", "Arduino"] },
      { group: "Software", items: ["SolidWorks", "Onshape", "MATLAB", "LabVIEW", "Excel", "C++", "Python", "Figma", "Photoshop", "Overleaf"] },
      { group: "Languages", items: ["English", "Mandarin Chinese (proficient)"] },
    ],

    activities: [
      {
        org: "Northeastern Automotive Club",
        location: "Boston, MA",
        role: "Co-Founder and Executive Board Member",
        dates: "Oct 2024 – Dec 2025",
        bullets: ["Led the marketing team, handling recruiting and social media; grew social media following by over 400%"],
      },
      {
        org: "IEEE",
        location: "Remote",
        role: "Journal Reviewer, Author, and Member",
        dates: "Oct 2023 – present",
        bullets: ["Invited to review a paper for IEEE Robotics and Automation Letters"],
      },
    ],

    interests: "Motorsports (2024 K1 Speed Teen National Championship qualifier), sim and kart racing, motorcycles, watch restoration, Taekwondo (3× UWTA Grand National Champion), skiing and snowboarding.",
  },
};
