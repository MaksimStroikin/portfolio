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
                "src": "images/autonomous-robot-demo.mp4",
                "type": "video",
                "poster": "images/autonomous-robot-cover.webp",
                "printPoster": false,
                "alt": "Silent demonstration of autonomous maze navigation and bottle retrieval",
                "caption": "Autonomous maze navigation, traffic light response and bottle retrieval (3× speed, no audio).",
                "width": 640,
                "height": 360
            },
            {
                "src": "images/autonomous-robot-01.webp",
                "alt": "Assembled mobile robot with ultrasonic sensors and a servo-controlled robotic arm.",
                "caption": "Completed autonomous mobile manipulator on the maze testing course.",
                "width": 1200,
                "height": 904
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
