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
// It doubles as the thumbnail and the printed image unless printPoster is false. Without it, the video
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
    shortResume: "Resume",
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
    digitalSystems: "Digital Systems Design Course, Guelph, ON",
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
    "introduction": "I'm a fourth-year engineering student and President of the University of Guelph Robotics Team, where I lead the development of our rover for the Canadian International Rover Competition. My main interests are robotics, industrial automation and PLC programming.",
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
        "summary": "An autonomous mobile robot that navigates a maze, responds to traffic lights and retrieves a bottle using a robotic arm.",
        "tools": [
            "Arduino",
            "C++",
            "Ultrasonic Sensors",
            "RGB Sensors",
            "Soldering"
        ],
        "what": "I developed the electrical system and navigation software for an autonomous mobile robot designed to autonomously navigate a maze, respond to a traffic light, as well as retrieve a bottle and return to base within 3 minutes.",
        "how": "I designed and assembled the 5 V and 12 V power distribution system, soldered wiring harnesses and integrated the sensors, driving motors, and robotic arm. I programmed the Arduino Mega 2560 in C++ to navigate the maze and avoid obstacles using ultrasonic sensors. I also implemented colour recognition using normalized RGB values to identify traffic signals and locate the target bottle.",
        "result": "The robot completed the challenge in 119 seconds, successfully retrieving the bottle and returning to base without collisions or incurring any penalties.",
        "technicalDetails": [
            ["Controller", "Arduino Mega 2560"],
            ["Sensors", "3 × HC-SR04, TCS34725"],
            ["Arm control", "5 servos, PCA9685 PWM driver"],
            ["Power distribution", "5 V and 12 V, XT60 connectors"]
        ],
        "thumbnail": "images/autonomous-robot-01.jpg",
        "thumbnailStyle": "",
        "gallery": [
            {
                "src": "images/autonomous-robot-demo.mp4",
                "type": "video",
                "alt": "Autonomous robot navigating a maze and retrieving a bottle.",
                "caption": "Autonomous maze navigation, traffic light response and bottle retrieval (3× speed, no audio).",
                "width": 640,
                "height": 360
            },
            {
                "src": "images/autonomous-robot-01.jpg",
                "alt": "Completed mobile robot with ultrasonic sensors and a five-servo robotic arm.",
                "caption": "Completed autonomous mobile manipulator on the maze course.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/autonomous-robot-02.png",
                "alt": "Traffic light classification thresholds based on normalized RGB sensor readings.",
                "caption": "Traffic light classification using normalized RGB sensor readings."
            }
        ]
    },

    // 02. PUMP TRANSFER CONVEYOR
        // 02. PUMP TRANSFER CONVEYOR
    {
        "id": "pump-transfer",
        "title": "PLC-Controlled Pump and Cap Transfer Conveyor",
        "category": categoryNames.automation,
        "year": "2026",
        "context": contexts.petra,
        "date": "August 2026",
        "summary": "An adjustable-width conveyor that automatically transfers dispensing pumps and caps between two robotic arms.",
        "tools": [
            "CLICK PLUS PLC",
            "Ladder Logic",
            "C-more HMI",
            "Fibre-Optic Sensors",
            "Pneumatics"
        ],
        "what": "I designed and built an adjustable-width conveyor for a dual-arm robotic cell to accommodate different pump and cap sizes while preventing misalignment, stacking and tangling of pump dip tubes during transfer.",
        "how": "I selected the components, assembled and wired the them, as well as  programmed the CLICK PLUS PLC using ladder logic to coordinate two fibre-optic sensors, a pneumatic pusher and a stepper motor driven ball-screw actuator. I designed the HMI to support automatic operation, manual jogging, single-cycle operation and various adjustments, as well as enabled saving and loading motion parameters.",
        "result": "I successfully tested and integrated the conveyor into the robotic cell. The system automatically accommodated variations in robotic pickup, advancing 1–4 pumps per pick-up cycle and remaining idle when no pumps were deposited. When full, it stopped both the pusher and loading robot until space became available, preventing any resulting damage.",
        "technicalDetails": [
            ["Controller", "CLICK PLUS C2-03CPU-2 with C2-08D1-4VC I/O"],
            ["Linear actuator", "300 mm ball-screw stroke, DM556 stepper driver"],
            ["Sensors & pneumatics", "2 E3X-NA11 fibre-optic sensors, 24 V DC 5/2-way solenoid valve"],
            ["HMI parameters", "Speed, acceleration, deceleration, stroke length and cycle delays"]
        ],
        "thumbnail": "images/pump-transfer-01.webp",
        "thumbnailStyle": "conveyor",
        "gallery": [
            {
                "src": "images/pump-transfer-01.webp",
                "caption": "Pump and cap transfer conveyor with its PLC, stepper driver and 7-inch C-more HMI.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/pump-transfer-02.webp",
                "caption": "Stepper-driven ball-screw actuator and pneumatic pusher assembly.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/pump-transfer-03.png",
                "caption": "PLC ladder logic for travel direction selection and cycle initiation.",
                "width": 1917,
                "height": 1015
            },
            {
                "src": "images/pump-transfer-04.png",
                "caption": "C-more HMI showing sensor feedback, cycle counters and operating mode selection.",
                "width": 795,
                "height": 472
            }
        ]
    },

    // 03. WIRELESS OCCUPANCY TRACKER
        // 03. WIRELESS RADAR OCCUPANCY TRACKING SYSTEM
    {
        "id": "occupancy",
        "title": "Wireless Radar Occupancy Tracking System",
        "category": categoryNames.embedded,
        "year": "2026",
        "context": contexts.wirelessNetworks,
        "date": "November 2026",
        "summary": "Multi-node wireless radar network for real-time indoor occupancy tracking, local data logging and historical movement visualization.",
        "tools": [
            "ESP32",
            "C++",
            "UART",
            "SPI",
            "Bluetooth",
            "Wi-Fi"
        ],
        "what": "I developed a multi-node wireless occupancy tracking system that uses mmWave radar to detect and track multiple people across separate indoor areas, providing real-time position monitoring and historical movement playback.",
        "how": "I programmed two ESP32 sensor nodes in C++ to decode radar data transmitted over UART and send target coordinates to the base station over Bluetooth Classic. I connected a TFT display and microSD reader to the base station through SPI and developed a web interface hosted directly on the base station, accessible over Wi-Fi using HTTP.",
        "result": "The system successfully tracked multiple people simultaneously, displayed their real-time positions both locally and remotely, and recorded their timestamped coordinates for playback. Users could switch between live sensor views and historical movement playback without interrupting data collection.",
        "technicalDetails": [
            ["Network architecture", "2 sensor nodes, 1 base station, star topology"],
            ["Radar sensors", "HLK-LD2450, 24 GHz mmWave"],
            ["Detection capacity", "Up to 3 targets per sensor within 6 m"],
            ["Update intervals", "100 ms acquisition, 200 ms transmission, 1 s display and logging"],
            ["Communication protocols", "UART, SPI, Bluetooth Classic, Wi-Fi, HTTP"]
        ],
        "thumbnail": "images/occupancy-01.jpg",
        "thumbnailStyle": "radar",
        "gallery": [
            {
                "src": "images/occupancy-01.jpg",
                "caption": "ESP32 base station with a 1.8-inch TFT display, microSD reader and sensor selection buttons.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/radar-demo.mp4",
                "type": "video",
                "poster": "images/occupancy-replay.webp",
                "alt": "Web dashboard demonstrating live radar tracking and historical movement playback.",
                "caption": "Live position tracking and historical movement playback through the web dashboard (2.5× speed, no audio).",
                "width": 900,
                "height": 912
            },
            {
                "src": "images/occupancy-wiring.png",
                "caption": "Wiring diagram of both radar sensor nodes and the base station, including UART and shared SPI connections.",
                "width": 1473,
                "height": 722
            },
            {
                "src": "images/occupancy-03.jpg",
                "caption": "HLK-LD2450 radar modules with soldered power and UART connections.",
                "width": 2048,
                "height": 1542
            }
        ]
    },

    // 04. ROVER ARM DRIVE PCB
    {
        "id": "arm-drive",
        "title": "STM32 Rover Arm Control PCB",
        "category": categoryNames.embedded,
        "year": "2025",
        "context": contexts.roboticsTeam,
        "date": "October 2025",
        "summary": "A custom four-layer PCB for power regulation and communication between a Mars rover and its robotic arm.",
        "tools": [
            "KiCad",
            "PCB Design",
            "STM32",
            "CAN Bus",
            "RS-485"
        ],
        "what": "As part of the University of Guelph Robotics Team, I co-designed a control board to interface our rover’s main controller with the robotic arm’s ODrive motor controllers and Dynamixel actuators.",
        "how": "I designed the onboard power supply using a buck converter and an LDO regulator and contributed to schematic development and four-layer PCB routing in KiCad. We incorporated separate CAN interfaces for the rover bus and ODrive controllers, along with a MAX485 transceiver for UART-to-RS-485 communication with Dynamixel actuators.",
        "result": "The completed design consolidated two motor communication protocols and onboard power regulation onto a single PCB, allowing a common STM32 microcontroller to manage both actuator systems.",
        "technicalDetails": [
            ["Microcontroller", "STM32G0B1CET6"],
            ["PCB Construction", "4-layer PCB"],
            ["Power Supply", "12 V input, 5 V and 3.3 V regulated outputs"],
            ["Communication", "2 × CAN, RS-485 via MAX485"],
            ["Programming & Debugging", "SWD"]
        ],
        "thumbnail": "images/arm-drive-01.png",
        "thumbnailStyle": "pcb",
        "gallery": [
            {
                "src": "images/arm-drive-01.png",
                "caption": "3D rendering of the rover arm control PCB in KiCad.",
                "width": 907,
                "height": 722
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
        "summary": "A full-scale 3D model and 2D floor plans of a 2 story manufacturing facility developed to support production planning, equipment relocation and quality audits.",
        "tools": [
            "AutoCAD Architecture",
            "3D Modelling",
            "2D Drafting",
            "Field Measurements"
        ],
        "what": "I independently developed a full-scale 3D model and corresponding 2D floor plans of Petra’s manufacturing facility, consolidating existing documentation and on-site measurements into a comprehensive representation of both floors.",
        "how": "I cross-referenced existing drawings with on-site measurements taken using a tape measure and laser distance meter. I reconstructed both floors in AutoCAD Architecture while modelling the equipment using measured footprints and heights, incorporating standardized equipment nomenclature. I organized and scetched architectural elements, furniture, equipment, utilities, and safety devices into dedicated layers and views that could be displayed individually or all together.",
        "result": "The completed model enabled maintenance personnel to evaluate proposed production layouts, plan equipment relocations and identify suitable locations for new machinery. It also supported quality audits by documenting designated storage areas for raw materials, bulk products, finished goods and rejected goods.",
        "technicalDetails": [
            ["Facility size", "120,000+ sq. ft."],
            ["Layout", "2 floors, 52 areas, 10 production lines"],
            ["Equipment", "75+ individually identified assets"]
        ],
        "thumbnail": "images/facility-01.png",
        "thumbnailStyle": "facility",
        "gallery": [
            {
                "src": "images/facility-01.png",
                "caption": "Isometric wireframe view of the facility in AutoCAD Architecture.",
                "width": 967,
                "height": 622
            },
            {
                "src": "images/facility-02.png",
                "caption": "First-floor layout showing equipment, safety devices and the custom drawing legend.",
                "width": 840,
                "height": 785
            },
            {
                "src": "images/facility-03.png",
                "caption": "Dimensioned layout of the compounding area showing tank locations, equipment identifiers and capacities.",
                "width": 570,
                "height": 637
            }
        ]
    },


    // 06. 3D-PRINTED RATCHET-AND-PAWL LAUNCHER
    {
        "id": "basketball",
        "title": "3D-Printed Ratchet-and-Pawl Launcher",
        "category": categoryNames.modelling,
        "year": "2025",
        "context": contexts.engineeringDesignII,
        "date": "January to April 2025",
        "summary": "A spring-powered miniature basketball launcher with an adjustable launch distance of up to 3 m.",
        "tools": [
            "SolidWorks",
            "Iterative Design",
            "3D Printing"
        ],
        "what": "As part of a 4 member team I designed a miniature basketball launcher that had to be simple enough for children to operate while fitting inside a Kinder Maxi egg when disassembled.",
        "how": "I developed a spring-loaded launching mechanism with a winding dial to adjust the launch distance and a release lever to shoot the projectile. I created the 3D models and technical drawings in SolidWorks and iteratively tested the 3D-printed prototypes to improve structural strength, connection stability, compactness and launch distance.",
        "result": "The final design achieved an adjustable launch distance of up to 3 meters while fitting inside a 10 cm Kinder Maxi egg when disassembled.",
        "technicalDetails": [
            ["Material", "PLA"],
            ["Maximum launch distance", "3 m"],
            ["Packaging constraint", "10 cm Kinder Maxi egg"]
        ],
        "thumbnail": "images/basketball-01.png",
        "thumbnailStyle": "launcher",
        "gallery": [
            {
                "src": "images/basketball-01.png",
                "caption": "Complete launcher assembly modelled in SolidWorks.",
                "width": 1040,
                "height": 786
            },
            {
                "src": "images/basketball-02.jpg",
                "caption": "Final 3D-printed prototype showing the ratchet-and-pawl mechanism and release lever.",
                "width": 1319,
                "height": 948
            },
            {
                "src": "images/basketball-03.png",
                "caption": "Disassembled launcher packed inside the Kinder Maxi egg.",
                "width": 1040,
                "height": 1032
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
        "summary": "A functional, reverse engineered SolidWorks model of a solar-powered mechanical elephant assembly.",
        "tools": [
            "SolidWorks",
            "3D Modelling",
            "2D Technical Drawings",
            "Reverse Engineering"
        ],
        "what": "I worked in a team of 4 members to reverse engineer a solar-powered mechanical elephant and replicate its geometry and mechanical motion.",
        "how": "I measured individual components using calipers and created 3D models and 2D technical drawings in SolidWorks. We combined the parts into a single assembly and verified the movement of the gears and linkages.",
        "result": "We completed a functional assembly consisting of 69 unique parts and 138 total components. I also created an animated exploded view illustrating the assembly sequence.",
        "technicalDetails": [
            ["Unique parts", "69"],
            ["Total components", "138"]
        ],
        "thumbnail": "images/elephant-01.png",
        "thumbnailStyle": "elephant",
        "gallery": [
            {
                "src": "images/elephant-01.png",
                "caption": "Complete mechanical elephant assembly in SolidWorks.",
                "width": 967,
                "height": 670
            },
            {
                "type": "video",
                "src": "images/elephant-assembly.mp4",
                "caption": "Exploded view animation showing the assembly sequence.",
                "width": 1920,
                "height": 664
            },
            {
                "src": "images/elephant-02.png",
                "caption": "Internal gear train and motor housing.",
                "width": 792,
                "height": 586
            },
            {
                "src": "images/elephant-03.png",
                "caption": "Isometric view from a component's technical drawing.",
                "width": 365,
                "height": 453
            }
        ]
    },

    // 08. 8-LED SEQUENCER PCB
    {
        "id": "led-sequencer",
        "title": "8-LED Sequencer PCB",
        "category": categoryNames.embedded,
        "year": "2025",
        "context": contexts.roboticsTeam,
        "date": "March 2025",
        "summary": "An LED .sequencing circuit prototyped on a breadboard and assembled on a custom PCB.",
        "tools": ["KiCad", "Circuit Design", "PCB Design", "Soldering"],
        "what": "I designed and built a circuit that lights up 8 LEDs one at a time in a repeating sequence.",
        "how": "I first assembled and tested the circuit on a breadboard. Afterwards, I verified that it operates as designed, I recreated the circuit in KiCad, designed the PCB layout and routed the traces. I then ordered the manufactured PCB and soldered the components onto the board by hand.",
        "result": "The completed PCB operated as designed without the breadboard, cycling through all 8 LEDs in the intended sequence.",
        "technicalDetails": [
            ["Timer", "NE555P"],
            ["Binary counter", "SN74HC161N, 4-bit"],
            ["Decoder", "SN74HC138N, 3-to-8"],
            ["Outputs", "8 LEDs"],
            ["Passive components", "12 resistors, 2 capacitors"],
            ["Assembly", "Through-hole soldering"]
        ],
                "thumbnail": "images/sequencer-01.jpg",
        "thumbnailStyle": "",
        "gallery": [
            {
                "src": "images/sequencer-01.jpg",
                "caption": "Completed LED sequencer PCB during operation.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/sequencer-02.jpg",
                "caption": "Initial breadboard prototype.",
                "width": 2048,
                "height": 1542
            },
            {
                "src": "images/sequencer-03.png",
                "caption": "Preliminary PCB layout and trace routing in KiCad.",
                "width": 1247,
                "height": 656
            },
            {
                "src": "images/sequencer-04.png",
                "caption": "KiCad 3D render of the preliminary PCB design.",
                "width": 1140,
                "height": 622
            }
        ]
    },

    // 09. POP-TAB PINBALL MACHINE
    {
        "id": "pinball",
        "title": "Arduino-Based Pinball System",
        "category": categoryNames.embedded,
        "year": "2024",
        "context": contexts.esw,
        "date": "September to November 2024",
                "summary": "An Arduino-based pinball machine that accepts aluminum pop tabs in exchange for gameplay.",
        "tools": [
            "Arduino",
            "ESP32",
            "C++",
            "Arduino IDE"
        ],
        "what": "Worked in a multidisciplinary team of 7 members as part of the University of Guelph's Engineers for a Sustainable World chapter to design and build a pinball machine that collected aluminum pop tabs to be used for donation to the Royal Canadian Legion.",
        "how": "I designed and assembled the circuit and programmed the Arduino and ESP32 in C++ via Arduino's IDE. An infrared sensor detected incoming pop tabs, triggering a servo-operated gate to release the ball. I also integrated 6 sensors to track the player's score and trigger lighting sequences and sound effects. Scores were displayed on an LCD and uploaded to the ESW website over Wi-Fi through ESP32.",
        "result": "The completed machine automated pop tab collection, ball release and scorekeeping, resetting after each game to accept another donation.",
        "technicalDetails": [
            ["Microcontrollers", "Arduino Uno, ESP32"],
            ["Programming", "C++ (Arduino IDE)"],
            ["Actuation", "Servo motor"],
            ["Outputs", "30 LEDs, 16x2 LCD Display, 2 30W Speakers"]
        ],
        "thumbnail": "images/pinball-01.jpg",
        "thumbnailStyle": "pinball",
        "gallery": [
            {
                "src": "images/pinball-01.jpg",
                "caption": "Completed pinball machine with illuminated playfield, pop tab slot and LCD.",
                "width": 1512,
                "height": 2016
            },
            {
                "src": "images/pinball-02.jpg",
                "caption": "Arduino, ESP32 and associated circuitry mounted beneath the playfield.",
                "width": 1542,
                "height": 2048
            }
        ]
    },

    // 10. 4-BIT ARITHMETIC LOGIC UNIT
    {
        "id": "alu",
        "title": "4-bit Arithmetic Logic Unit (FPGA)",
        "category": categoryNames.embedded,
        "year": "2024",
        "context": contexts.digitalSystems,
        "date": "November 2024",
        "summary": "A 4-bit arithmetic logic unit designed in VHDL, simulated in Xilinx ISE and implemented on a Nexys 3 FPGA",
        "tools": [
            "VHDL",
            "Xilinx ISE",
            "FPGA"
        ],
        "what": "I designed a modular 4-bit Arithmetic Logic Unit (ALU) capable of performing arithmetic and bitwise logic operations on two 4-bit binary inputs.",
        "how": "I developed individual VHDL modules for the half adder, full adder, arithmetic circuit and logic circuit. I integrated these modules using three operation selection signals and a carry input. I then created a testbench in Xilinx ISE and compared the simulated output waveforms against the expected results for each operation.",
        "result": "I implemented the ALU on a Nexys 3 FPGA and verified its functionality by changing the binary inputs using the switches on the board and observing the results on the seven-segment display.",
        "technicalDetails": [
            ["Development board", "Digilent Nexys 3"],
            ["FPGA", "Xilinx Spartan-6"],
            ["Operand width", "4 bits"],
            ["Operation selection", "3 select bits and 1 carry input"],
            ["Arithmetic operations", "Transfer, increment, decrement, addition, and subtraction"],
            ["Logic operations", "AND, OR, XOR, and NOT"],
            ["Output width", "4 bits"]
        ],
        "thumbnail": "images/alu-01.jpg",
        "thumbnailStyle": "",
        "gallery": [
            {
                "src": "images/alu-01.jpg",
                "caption": "Nexys 3 FPGA displaying the ALU output during hardware testing.",
                "width": 1542,
                "height": 2048
            },
            {
                "src": "images/alu-02.png",
                "caption": "Xilinx ISE simulation waveforms showing input operands, operation selection signals and seven-segment display outputs.",
                "width": 1081,
                "height": 577
            },
            {
                "src": "images/alu-03.png",
                "caption": "ALU function table showing the arithmetic and logic operations selected by the control signals and carry input.",
                "width": 555,
                "height": 306
            }           
        ]
    },


];
