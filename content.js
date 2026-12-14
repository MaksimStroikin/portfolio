// PORTFOLIO CONTENT
// Edit this file to change website labels, categories, settings or project content.
// Add projects by copying an existing object, giving it a unique id, and
// changing its content. Array order controls the order of the project cards.
// Paths are relative to index.html. Keep filenames and capitalization exact.
// The id is also used in shareable project links: keep existing ids stable.
// Set thumbnail explicitly; use "" for no thumbnail. No other image is substituted.
// Use thumbnailStyle "" for the default crop; existing styles are listed in CSS.
// Gallery captions also serve as alt text unless a separate alt is provided.
// Gallery entries with type: "video" are videos; all others are photographs.
// Optional video poster: add "poster": "images/demo-preview.webp" to the video.
// It doubles as the thumbnail and the printed image. Without it, the video
// is omitted from PDFs. No gallery or an empty array hides the gallery.
// Each technicalDetails row is ["Parameter", "Value"]. Add, remove or reorder
// rows freely. Set "technicalDetails": [] or omit it to hide the whole section.
// Do not remove the commas between objects or fields. Plain text is supported.

// ============================================================================
// 01. WEBSITE LABELS
// ============================================================================

const labels = {
    allProjects: "All",
    projectDetails: "Project Details",
    projectsHeading: "Engineering Projects",
    resumeLabel: "View Resume (PDF)",
    linkedinLabel: "LinkedIn",

    // Project description headings
    tools: "Tools",
    what: "What",
    how: "How",
    result: "Result",
    technicalDetails: "Technical Details",

    // Gallery and accessibility labels
    gallery: "Project gallery",
    previous: "Previous item",
    next: "Next item",
    image: "Image",
    video: "Video",
    videoFallback: "Your browser does not support video playback.",

    // Print formatting
    portfolioHeading: "Engineering Portfolio",
    page: "Page",
    of: "of",

    // Image viewer
    desktopZoomTip: "Scroll to zoom · Drag to pan",
    mobileZoomTip: "Pinch to zoom · Drag to pan"
};

// ============================================================================
// 02. PROJECT CATEGORIES
// ============================================================================

// Define each category once. The filter order follows the order below.
// Use categoryNames.<key> in each project. Keep names unique and do not use "All".
// category is the primary card label; optional filterCategories adds other filter memberships.
// Additional memberships are never displayed as extra tags.
const categoryNames = {
    automation: "Automation",
    embedded: "Embedded Systems",
    modelling: "Modelling"
};

// ============================================================================
// 03. ORGANIZATIONS AND COURSES
// ============================================================================

const contexts = {
    petra: "Petra Hygienic Systems, Concord, ON",
    roboticsTeam: "University of Guelph Robotics Team, Guelph, ON",
    engineeringDesignII: "Engineering and Design II Course, Guelph, ON",
    autonomousSystems: "Autonomous Systems and Robotics Course, Guelph, ON",
    wirelessNetworks: "Wireless Sensor Networks Course, Guelph, ON",
    esw: "Engineers for a Sustainable World, Guelph, ON"
};

// ============================================================================
// 04. PERSONAL INFORMATION AND INTRODUCTION
// ============================================================================

const profile = {
    "name": "Maksim Stroikin",
    "location": "Richmond Hill, ON",
    "portfolio": "https://maksimstroikin.github.io/portfolio/",
    // Canadian 10-digit number, or an international number beginning with +.
    "phone": "437-557-6980",
    "email": "mstroiki@uoguelph.ca",
    "linkedin": "https://www.linkedin.com/in/maksim-stroikin",
    "introduction": "I'm a fourth-year engineering student and President of the University of Guelph Robotics Team, where I lead the development of our rover for the Canadian International Rover Competition. I'm particularly interested in robotics, industrial automation, and PLC programming. I enjoy and often work on projects that integrate mechanical, electrical, and software, whether through student teams, coursework, or personal projects.",
    "availabilityBefore": "I'm currently looking for an ",
    "availability": "8-month co-op position starting in May 2027",
    "availabilityAfter": ". Feel free to reach out to discuss opportunities or any of my projects!",
    "university": "University of Guelph",
    "degree": "B.Eng. in Engineering Systems and Computing (Co-op)",
    "graduation": "Expected Apr 2028",
    "resume": "MaksimStroikin_Resume.pdf"
};

// ============================================================================
// 05. WEBSITE SETTINGS
// ============================================================================

const settings = {
    // Curated two-page PDF: project IDs in print order. Website cards are unaffected.
    printProjectIds: ["pump-transfer", "autonomous-robot", "occupancy", "arm-drive", "facility", "elephant"],
    // Projects per overview print page. Review pagination after changing text or selection.
    printProjectsPerPage: 3
};

// ============================================================================
// 06. ENGINEERING PROJECTS
// ============================================================================

const projects = [
    // 01. AUTONOMOUS MOBILE MANIPULATOR
    {
        "id": "autonomous-robot",
        "title": "Autonomous Mobile Manipulator",
        "category": categoryNames.embedded,
        "filterCategories": [categoryNames.automation],
        "year": "2026",
        "context": contexts.autonomousSystems,
        "date": "December 2026",
        "summary": "An Arduino-controlled robot that navigates a maze, responds to traffic lights and retrieves a bottle using a robotic arm.",
        "tools": [
            "Arduino Mega 2560",
            "C++",
            "HC-SR04",
            "TCS34725",
            "PCA9685",
            "Soldering"
        ],
        "what": "Our team built an autonomous mobile robot to navigate a maze, respond to red and green traffic lights, retrieve a bottle using a five-servo robotic arm and return to base. The robot used a custom 3D-printed chassis and component mounts.",
        "how": "I programmed the Arduino Mega 2560 in C++, integrating three ultrasonic sensors, a colour sensor and five servo motors controlled through a PCA9685 PWM driver. I developed the navigation, obstacle avoidance, traffic light detection and arm control logic. I also soldered electrical connections, organized the wiring and helped assemble the robot with 5 V and 12 V power rails and XT60 battery connectors.",
        "result": "The completed robot autonomously traversed the maze, responded to red and green lights, retrieved the bottle and returned to base.",
        "technicalDetails": [
            ["Controller", "Arduino Mega 2560"],
            ["Ultrasonic sensors", "3 × HC-SR04"],
            ["Colour sensor", "TCS34725"],
            ["Arm control", "5 servos, PCA9685 PWM driver"],
            ["Power rails", "5 V and 12 V"]
        ],
        "thumbnail": "images/autonomous-robot-cover.webp",
        "thumbnailStyle": "",
        "gallery": [
            {
                "src": "images/autonomous-robot-01.webp",
                "alt": "Assembled mobile robot with ultrasonic sensors and a servo-controlled robotic arm.",
                "caption": "Completed autonomous mobile manipulator on the maze testing course.",
                "width": 1200,
                "height": 904
            },
            {
                "src": "images/autonomous-robot-demo.mp4",
                "type": "video",
                "alt": "Silent demonstration of autonomous maze navigation and bottle retrieval",
                "caption": "Autonomous maze navigation, traffic light response and bottle retrieval (3× speed, no audio).",
                "width": 640,
                "height": 360
            }
        ]
    },

    // 02. PUMP TRANSFER CONVEYOR
    {
        "id": "pump-transfer",
        "title": "PLC-Based Pump Transfer Conveyor",
        "category": categoryNames.automation,
        "year": "2026",
        "context": contexts.petra,
        "date": "August 2026",
        "summary": "A PLC-controlled conveyor that feeds pumps and caps into a dual-arm robotic cell.",
        "tools": [
            "CLICK PLUS PLC",
            "C-more HMI",
            "Pneumatics"
        ],
        "what": "I built a 300 mm ball-screw conveyor to replace an unreliable feed mechanism in a dual-arm robotic cell at Petra Hygienic Systems.",
        "how": "I wired a DM556 stepper driver, a relay, two fibre-optic sensors and a five-port pneumatic valve. I programmed the CLICK PLUS PLC in ladder logic and built the operator interface on a 7-inch C-more touchscreen.",
        "result": "I tested the prototype with adjustable speed, acceleration, stroke length and operating modes. Operators could change those settings from the touchscreen to suit different pumps and caps.",
        "technicalDetails": [
            ["Conveyor length", "300 mm"],
            ["Controller", "CLICK PLUS PLC"],
            ["Operator interface", "7-inch C-more touchscreen"],
            ["Stepper driver", "DM556"],
            ["Sensors", "2 fibre-optic sensors"]
        ],
        "thumbnail": "images/pump-transfer-cover.webp",
        "thumbnailStyle": "conveyor",
        "gallery": [
            {
                "src": "images/pump-transfer-01.webp",
                "caption": "Ball-screw transfer assembly and its control hardware.",
                "width": 816,
                "height": 615
            },
            {
                "src": "images/pump-transfer-02.webp",
                "caption": "C-more HMI screen showing sensor states and operator controls.",
                "width": 318,
                "height": 189
            }
        ]
    },

    // 03. WIRELESS OCCUPANCY TRACKER
    {
        "id": "occupancy",
        "title": "Wireless Radar Occupancy Tracking System",
        "category": categoryNames.embedded,
        "year": "2026",
        "context": contexts.wirelessNetworks,
        "date": "November 2026",
        "summary": "Two radar nodes send live position data to an ESP32 base station for display and replay.",
        "tools": [
            "ESP32",
            "LD2450 radar",
            "Bluetooth",
            "C++"
        ],
        "what": "Our team built a wireless system that displays movement in two areas and lets users replay an earlier recording.",
        "how": "I connected two LD2450 radar modules to separate ESP32 boards and programmed them to send coordinates over Bluetooth Classic to a third ESP32. I developed the Wi-Fi dashboard and the 1.8-inch TFT display, with SD card logging at one-second intervals.",
        "result": "Users can switch between radar nodes on the display or in a browser. The dashboard can replay a selected time interval while the base station continues recording new positions.",
        "technicalDetails": [
            ["Radar nodes", "2 × ESP32 with LD2450 radar"],
            ["Base station", "ESP32 with 1.8-inch TFT"],
            ["Node communication", "Bluetooth Classic"],
            ["Data logging", "SD card, 1 s interval"]
        ],
        "thumbnail": "images/occupancy-01.webp",
        "thumbnailStyle": "radar",
        "gallery": [
            {
                "src": "images/occupancy-01.webp",
                "caption": "Base station with its ESP32, TFT display, and SD card reader.",
                "width": 940,
                "height": 708
            },
            {
                "src": "images/occupancy-02.webp",
                "caption": "Browser dashboard for viewing radar coordinates.",
                "width": 940,
                "height": 607
            },
            {
                "src": "images/occupancy-03.webp",
                "caption": "The two wired LD2450 radar sensors.",
                "width": 940,
                "height": 708
            }
        ]
    },

    // 04. ROVER ARM DRIVE PCB
    {
        "id": "arm-drive",
        "title": "STM32 Rover Arm Motor-Control PCB",
        "category": categoryNames.embedded,
        "year": "2025",
        "context": contexts.roboticsTeam,
        "date": "October 2025",
        "summary": "A four-layer board that connects an STM32 to ODrive motor controllers and Dynamixel actuators.",
        "tools": [
            "KiCad",
            "STM32",
            "CAN",
            "RS-485"
        ],
        "what": "I co-designed a motor-control board for our rover arm. It needed to connect an STM32 to ODrive motor controllers over CAN and Dynamixel actuators over RS-485.",
        "how": "I routed the four-layer PCB in KiCad and incorporated a CAN transceiver and a MAX485 interface to convert UART to RS-485. I designed the power supply with a 12 V to 5 V buck converter and a 5 V to 3.3 V regulator.",
        "result": "The completed schematic and PCB layout brought both communication interfaces and the 5 V and 3.3 V supplies onto one board.",
        "technicalDetails": [
            ["PCB layers", "4"],
            ["Controller", "STM32"],
            ["ODrive interface", "CAN"],
            ["Dynamixel interface", "RS-485 via MAX485"],
            ["Power conversion", "12 V to 5 V to 3.3 V"]
        ],
        "thumbnail": "images/arm-drive-01.webp",
        "thumbnailStyle": "pcb",
        "gallery": [
            {
                "src": "images/arm-drive-01.webp",
                "caption": "KiCad rendering of the arm-control board.",
                "width": 363,
                "height": 289
            },
            {
                "src": "images/arm-drive-02.webp",
                "caption": "Schematic detail of the CAN transceiver and bus protection.",
                "width": 326,
                "height": 198
            }
        ]
    },

    // 05. INDUSTRIAL FACILITY MODEL
    {
        "id": "facility",
        "title": "Industrial Facility Layout and 3D Model",
        "category": categoryNames.modelling,
        "year": "2026",
        "context": contexts.petra,
        "date": "April to August 2026",
        "summary": "A full-scale AutoCAD model and floor plans for a two-storey, 120,000 sq. ft. manufacturing plant.",
        "tools": [
            "AutoCAD Architecture",
            "Plant layout"
        ],
        "what": "I created a single set of 2D floor plans and a 3D model of Petra’s manufacturing plant to replace a collection of incomplete drawings.",
        "how": "I measured the building on site and recreated it at full scale in AutoCAD Architecture. I modelled more than 75 pieces of equipment across 10 production lines and mapped 52 areas over two floors.",
        "result": "Departments used the same model to plan equipment placements, prepare for audits and map emergency evacuation routes.",
        "technicalDetails": [
            ["Floor area", "120,000 sq. ft."],
            ["Floors", "2"],
            ["Mapped areas", "52"],
            ["Production lines", "10"],
            ["Equipment modelled", "Over 75 pieces"]
        ],
        "thumbnail": "images/facility-01.webp",
        "thumbnailStyle": "facility",
        "gallery": [
            {
                "src": "images/facility-01.webp",
                "caption": "Isometric view of the two-storey facility in AutoCAD.",
                "width": 387,
                "height": 249
            },
            {
                "src": "images/facility-02.webp",
                "caption": "Plan view showing production areas and functional zones.",
                "width": 336,
                "height": 314
            }
        ]
    },

    // 06. MINIATURE BASKETBALL LAUNCHER
    {
        "id": "basketball",
        "title": "3D-Printed Ratchet-and-Pawl Launcher",
        "category": categoryNames.modelling,
        "year": "2025",
        "context": contexts.engineeringDesignII,
        "date": "January to April 2025",
        "summary": "A 3D-printed basketball launcher that fits inside a 10 cm egg when disassembled.",
        "tools": [
            "SolidWorks",
            "Prusa 3D printing"
        ],
        "what": "I designed a tabletop basketball toy that had to pack into a 10 cm Kinder Maxi egg and launch a miniature ball across a room.",
        "how": "I modelled a spring-loaded arm and a ratchet-and-pawl mechanism in SolidWorks. I printed the parts on a Prusa printer, then adjusted clearances between prototypes so the parts could be assembled and taken apart.",
        "result": "The prototype launched the ball up to 3 m. All the disassembled components fit inside the egg.",
        "technicalDetails": [
            ["Launch range", "Up to 3 m"],
            ["Storage container", "10 cm Kinder Maxi egg"],
            ["Mechanism", "Spring-loaded arm and ratchet"]
        ],
        "thumbnail": "images/basketball-01.webp",
        "thumbnailStyle": "launcher",
        "gallery": [
            {
                "src": "images/basketball-01.webp",
                "caption": "SolidWorks assembly of the launch arm and base.",
                "width": 416,
                "height": 315
            },
            {
                "src": "images/basketball-02.webp",
                "caption": "Printed and assembled prototype loaded with a miniature basketball.",
                "width": 407,
                "height": 302
            }
        ]
    },

    // 07. MECHANICAL ELEPHANT ASSEMBLY
    {
        "id": "elephant",
        "title": "Reverse-Engineered Mechanical Assembly",
        "category": categoryNames.modelling,
        "year": "2025",
        "context": contexts.engineeringDesignII,
        "date": "January to April 2025",
        "summary": "A 139-part SolidWorks assembly reverse-engineered from a solar hydraulic toy.",
        "tools": [
            "SolidWorks",
            "Reverse engineering",
            "Technical drawings"
        ],
        "what": "I recreated the mechanical elephant from a 12-in-1 solar hydraulic kit as a digital assembly.",
        "how": "I measured each component with calipers and modelled 68 unique parts in SolidWorks. I reused repeated parts to assemble the legs, body and moving linkages.",
        "result": "The complete assembly contained 139 parts. I produced 2D technical drawings and an animated exploded view showing how the parts fit together.",
        "technicalDetails": [
            ["Unique parts", "68"],
            ["Total parts", "139"],
            ["Measurement tool", "Calipers"]
        ],
        "thumbnail": "images/elephant-01.webp",
        "thumbnailStyle": "elephant",
        "gallery": [
            {
                "src": "images/elephant-01.webp",
                "caption": "SolidWorks model of the mechanical elephant.",
                "width": 387,
                "height": 268
            },
            {
                "src": "images/elephant-02.webp",
                "caption": "Isometric detail from a component drawing.",
                "width": 219,
                "height": 272
            }
        ]
    },

    // 08. POP-TAB PINBALL MACHINE
    {
        "id": "pinball",
        "title": "Arduino-Based Pinball System",
        "category": categoryNames.embedded,
        "year": "2024",
        "context": contexts.esw,
        "date": "September to November 2024",
        "summary": "An Arduino pinball machine that starts with a recycled pop tab and posts scores over Wi-Fi.",
        "tools": [
            "Arduino",
            "ESP32",
            "C++",
            "Sensors"
        ],
        "what": "Our seven-person team built a pinball game for a campus carnival. Players deposited an aluminium pop tab to start a round.",
        "how": "I helped integrate six sensors, 30 LEDs, an LCD, speakers and a motor. I programmed the scoring and lighting in C++ and used an ESP32 to send scores over Wi-Fi.",
        "result": "At the carnival, the machine detected each deposited tab, tracked points during play and posted scores to a live leaderboard.",
        "technicalDetails": [
            ["Sensors", "6"],
            ["Lighting", "30 LEDs"],
            ["Display", "LCD"],
            ["Leaderboard connection", "ESP32 over Wi-Fi"]
        ],
        "thumbnail": "images/pinball-01.webp",
        "thumbnailStyle": "pinball",
        "gallery": [
            {
                "src": "images/pinball-01.webp",
                "caption": "Completed pinball machine with illuminated playfield.",
                "width": 454,
                "height": 605
            },
            {
                "src": "images/pinball-02.webp",
                "caption": "Wiring and electronics beneath the playfield.",
                "width": 565,
                "height": 750
            }
        ]
    }

];
