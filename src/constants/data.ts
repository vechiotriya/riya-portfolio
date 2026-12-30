import { ProjectData, StatProps } from "./types";

/**
 * @type {ProjectItemProps[]}
 * @description Project and work experience in an array
 */
export const projects: ProjectData[] = [
  {
    id:'Q2hvcHBh',
    type: "personal",
    timeline: "Dec 2023",
    image:
      "https://raw.githubusercontent.com/vechiotriya/Choppa/refs/heads/main/assets/sprites/choppa-logo.png",
    extraImage:['https://images.prismic.io/riya-vechiot-portfolio/Z8SWpBsAHJWomCBw_choppa.png','https://images.prismic.io/riya-vechiot-portfolio/Z9SDeziBA97Gigj0_Untitleddesign.png'],
    name: "Choppa",
    article:`Choppa, a 2D web-based desktop platformer game that pays homage to classic gameplay. In this adventure, players assume the role of Choppa, a reindeer human ready to embark on a thrilling journey filled with vibrant landscapes, cleverly designed obstacles, and rewarding challenges. Mastery of precision jumping, exploration of hidden pathways, and encounters with a cast of charming characters and formidable foes are all part of the journey.

The intuitive gameplay mechanics allow players to seamlessly navigate through the world using familiar controls. In the spirit of classic platformers, Choppa delivers a memorable gaming experience, blending responsive controls, engaging level design, and a touch of nostalgia. Get ready to guide the protagonist through jumps, runs, and exploration across the vibrant landscapes of Choppa, where the spirit of classic platformers meets the innovation of Kaboom.js, providing players with an immersive and delightful gameplay experience.`,
    description:
      "A 2D platformer built with Kaboom.js uses a component-based entity system where sprites, physics, collisions, and input are composed declaratively in JavaScript. The game runs on a lightweight canvas renderer with a built-in game loop, scene management, and arcade-style physics for jumping, gravity, and tile-based levels.",
    tags: ["Javascript", "Kaboom.js", "HTML"],
    demoUrl: "https://vechiotriya.github.io/Choppa/",
    githubUrl: "https://github.com/vechiotriya/Choppa/",
  },
  {
    id:'QnVveUFwcA',
    type: "personal",
    timeline: "Jun 2025",
    image:
      "https://images.unsplash.com/photo-1616536975721-b20a4d151511?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    extraImage:['https://images.prismic.io/riya-vechiot-portfolio/CHcjTp5V1VAWPU41_Splashscreen.png','https://images.prismic.io/riya-vechiot-portfolio/y-J0BPQ72h8jIJSd_Login.png','https://images.prismic.io/riya-vechiot-portfolio/nga-gwcD5Ciuig0S_Homepage.png','https://images.prismic.io/riya-vechiot-portfolio/u9zj4oLs5QTA8XxO_Enterexpense.png'],
    name: "Buoy App",
    article:`This project started with a simple goal: build a budgeting app that felt easy to use on any device. I designed the UI myself from scratch, then built it cross-platform with React Native and Expo, focusing on a smooth, responsive experience with clean charts, a calculator-style input for logging transactions, and card-based layouts that make spending data easy to scan at a glance.
 
On the backend, I built a Spring Boot (Java) REST API for authentication and data management. My last hands-on Java project with Spring was back in 2019, right after an NIIT Java course, so a lot had changed with Spring Boot since then. With the help of AI tools, I was able to get back up to speed quickly and adapt to the newer patterns and conventions.
 
Owning both the frontend and backend let me design each screen knowing exactly how the data behind it worked, keeping the whole app feeling cohesive from login to spending charts.`,
    description:
      "A cross-platform mobile app built with React Native (Expo), offering a smooth and responsive user experience. Backed by a Spring Boot (Java) REST API for secure authentication and scalable data management.",
    tags: ["Typescript", "Java", "React Native","Spring Boot","Expo"],
    demoUrl: "",
    githubUrl: "https://github.com/vechiotriya/buoy-app",
    mobileApp: true,
  }
];

export const archivedProjects: ProjectData[] = [
    {
    id:'U2hvcHBpbmc',
    type: "personal",
    timeline: "Mar 2019",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Shopping spree",
    article:`Shopping spree, a full-stack e-commerce application is built with Spring MVC for backend logic, JSP for the frontend, Hibernate as the ORM framework, and H2 Database for storage. It follows the Model-View-Controller (MVC) design pattern for a structured and scalable architecture.

The frontend uses JSP to render dynamic pages and display product listings, with JSTL simplifying data display while maintaining MVC principles. The backend, powered by Spring MVC, handles HTTP requests, manages business logic via @Controller classes, and uses Spring Boot for easy setup.

Hibernate (JPA) serves as the ORM, mapping Java objects to database tables and supporting CRUD operations through JpaRepository. The H2 in-memory database is used for development and testing, providing a web-based UI for querying. Spring Data JPA simplifies database interactions with built-in query methods.

For dependency management, Maven efficiently handles project dependencies. Additional technologies include Spring Boot Starter Web for web development, JSTL for JSP logic, and Spring Boot Starter Data JPA for database integration.`,
    description:
      "A full-stack e-commerce application is built with Spring MVC for backend logic, JSP for the frontend, Hibernate as the ORM framework, and H2 Database for storage. It follows the Model-View-Controller (MVC) design pattern for a structured and scalable architecture.",
    tags: [
      "Archived",
      "Java",
      "Spring MVC",
      "Hibernate",
      "JSP",
      "H2 Database",
      "MVC Pattern",
    ],
    demoUrl: "",
    githubUrl: "https://github.com/vechiotriya/ShoppingSpree",
  },
  {
    id:'RmluS2VlcGVycw',
    type: "personal",
    timeline: "Jun 2023",
    extraImage:["https://images.prismic.io/riya-vechiot-portfolio/Z9VD8TiBA97Gig5A_finkeeps.png","https://images.prismic.io/riya-vechiot-portfolio/Z9VBOziBA97Gig4T_Home.png"],
    image:
      "https://images.unsplash.com/photo-1436891461396-6df41158de09?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "FinKeepers",
    article:`FinKeepers is an innovative aquarium automation project designed to streamline essential tasks such as feeding fish, managing aquarium lighting, and monitoring critical environmental parameters. By utilizing an Arduino Uno board and an array of sensors, the system ensures optimal conditions for the aquarium's inhabitants.

The system is capable of tracking vital factors such as water temperature, pH levels, and light intensity while effectively controlling devices like a servo motor. This level of automation minimizes manual effort and fosters a stable, healthy environment for aquatic organisms.
It is designed to enable remote monitoring and control of aquarium functions through the use of actuators and sensors. The fish feeder integrates a servo motor and load cell, allowing control and monitoring via a mobile application, which also notifies the user each time the fish are fed.

Key sensors, such as a temperature sensor, pH sensor, and turbidity sensor, help ensure water quality by monitoring factors like water temperature, pH levels, and turbidity. Notifications alert the user about any unsafe conditions, like harmful pH levels, enabling timely water changes. A manual on/off lighting system with scheduled control further enhances the user’s ability to maintain the aquarium effectively.

This low-cost and efficient system is adaptable to any aquarium setup, replacing labor-intensive maintenance with a smart, automated process that fosters a stable and healthy environment for aquatic life.
`,
    description:
      "FinKeepers is an innovative aquarium automation project designed to streamline essential tasks such as feeding fish, managing aquarium lighting, and monitoring critical environmental parameters. By utilizing an Arduino Uno board and an array of sensors, the system ensures optimal conditions for the aquarium's inhabitants.",
    tags: ["Archived", "React.js", "ThingSpeak API", "IoT"],
    demoUrl: "",
    githubUrl: "https://github.com/vechiotriya/FinKeepers",
  },
  {
    id:'UHJpZXN0',
    type: "personal",
    timeline: "Apr 2019",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Priest",
    article:`The Priest is a Windows desktop-based online multiplayer game that portrays the inner conflict of a person’s mind against evils like greed, jealousy, anger, and ego. The player embodies the mind, engaging in battles against an army of skeletons that symbolize these destructive traits. The game allows up to four players, including the host, to participate in a match. The host automatically joins the match at its creation, and three additional players can connect to the room. Player movements are controlled using keyboard inputs, with the left and right arrow keys enabling movement, the up arrow key facilitating jumps, and the “F” key used for firing the weapon. Skeletons are eliminated when hit by bullets, and victory is achieved when all enemies in the scene are defeated.

The game opens with a main menu, which serves as the starting point. Here, players can click the play button to begin, access the user guide through the info button, adjust the music volume using the volume slider, or exit the application with the exit button. To play online, users can either host a match or join an existing one. Hosting a match involves entering a room name in the host game section and clicking the host button, while joining a match allows players to browse a list of hosted games on the Unity matchmaking server. The list provides details about the matches, including the number of players already joined, and players can join by selecting the desired match.

The actual gameplay begins once the match is set. In this phase, players must aim to destroy all skeletons by shooting them to achieve victory. The current score is displayed on the top left corner of the screen, allowing players to track their progress as they eliminate their enemies.`,
    description:
      "A Windows desktop-based online multiplayer game that portrays the inner conflict of a person’s mind against evils like greed, jealousy, anger, and ego. The player embodies the mind, engaging in battles against an army of skeletons that symbolize these destructive traits. The game allows up to four players, including the host, to participate in a match. The host automatically joins the match at its creation, and three additional players can connect to the room.",
    tags: ["Archived", "C#", "Unity"],
    demoUrl: "",
    githubUrl: "https://github.com/vechiotriya/PriestGame",
  },
  {
    id:'R2xhbmNl',
    type: "personal",
    timeline: "Feb 2020",
    extraImage:["https://images.prismic.io/riya-vechiot-portfolio/Z9XR6jiBA97GihKw_glanceui.png","https://images.prismic.io/riya-vechiot-portfolio/Z9XSBDiBA97GihKx_glancedetect.png"],
    image:
      "https://images.unsplash.com/photo-1501621667575-af81f1f0bacc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    name: "Glance",
    article:`Glance is an object detection app designed to run on Windows. Object detection is a branch of computer technology, closely related to computer vision and image processing, that identifies instances of specific semantic objects within digital images or videos.

Features and Technology:





The app leverages YOLO (You Only Look Once), a cutting-edge deep learning algorithm for object detection. YOLO is one of the fastest approaches to object detection and frames the task as a regression problem. It spatially separates bounding boxes and class probabilities, enabling a single neural network to predict bounding boxes and class probabilities directly from full images in a single evaluation.



Glance is built using Python and OpenCV (Open Source Computer Vision Library). OpenCV is a widely used open-source library for computer vision and machine learning, developed to provide a common infrastructure for computer vision applications.

Ease of Use: The app is user-friendly. To detect objects:





Open the app.



Point the camera at the desired object, or upload an image containing the object to be detected.

Modules:





Live Object Detection:



Users can view live footage through the app's camera.



Objects within the scene are detected and displayed in real-time.



Object Detection from Still Images:



Users can upload images from local storage.



The app processes these images to detect objects.



View Details:



This module provides detailed information about the application's functionality.`,
    description:
      "Glance is an object detection app designed to run on Windows. Object detection is a branch of computer technology, closely related to computer vision and image processing, that identifies instances of specific semantic objects within digital images or videos.",
    tags: ["Archived", "YOLO algorithm", "Python", "OpenCV", "Kivy"],
    demoUrl: "",
    githubUrl: "https://github.com/vechiotriya/Glance",
  }
];

export const experience: ProjectData[]=[ {
    id:'T3BlcmF0aW9ucw',
    type: "work",
    timeline: "May 2021 - May 2022",
    image:
      "https://vectorseek.com/wp-content/uploads/2023/04/Infosys-Logo-Vector.jpg",
    name: "Operations Executive @ Infosys",
    description:
      "Gained hands-on SDLC and Agile experience with end-to-end testing and Selenium automation, including automated reporting to improve QA efficiency.",
    article:'During my time here, I gained hands-on experience with the Software Development Life Cycle (SDLC), automation testing, and Agile methodologies. I was responsible for testing both frontend and backend using tools like Postman and browser developer tools, creating detailed test cases, and logging bugs in Jira. Additionally, I developed Selenium-based automation test scripts for our web product, generating daily test reports that were automatically shared with product owners and the development team via a bash script. This role strengthened my ability to ensure software quality, streamline testing processes, and collaborate effectively within an Agile environment.',
    tags: [
      "Java",
      "Selenium",
      "Gherkin",
      "Agile Methodologies",
      "Jira",
      "JUnit",
      "Git",
      "Test Automation",
    ],
    demoUrl: "",
    githubUrl: "",
  },
  {
    id:'RW5naW5lZXI',
    type: "work",
    timeline: "Feb 2024 - Aug 2025",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    extraImage:['https://images.prismic.io/riya-vechiot-portfolio/Z9asCTiBA97GihZ3_2.png','https://images.prismic.io/riya-vechiot-portfolio/Z9asDDiBA97GihZ4_3.png','https://images.prismic.io/riya-vechiot-portfolio/Z9asBjiBA97GihZ2_1.png'],
      name: "Software Engineer 1 @ Homeville Group",
    description:
      "I collaborated with product and design teams to deliver scalable solutions, reduced APK size by 50%, improved UX through automation, and implemented custom Firebase analytics to drive performance, quality, and efficient cross-team delivery.",
    article:'As a Mobile App Developer, I was responsible for understanding requirements from the product and design teams, identifying potential challenges, and collaborating to develop effective solutions. Optimized app performance by reducing APK size by 50% and enhancing user experience by making it more automated. Developed custom Firebase analytics, enabling the product team to gain insights into user activity via the Firebase Analytics dashboard. Leveraging my automation testing experience, I guided the QA team in implementing automated testing through an automation demo and Appium training. Additionally, I proactively improved performance, minimized bugs, and maintained seamless communication for a more efficient development process.',
      tags: [
      "React Native",
      "TypeScript",
      "Javascript",
      "Firebase",
      "Appium",
      "Git",
      "Mobile Development",
      "RTK",
    ],
    mobileApp: true,
    demoUrl: "",
    githubUrl: "",
  },
  {
    id:'SnVuaW9yVU5N',
    type: "work",
    timeline: "Sep 2025 - Present",
    image:
      "https://img-cdn.inc.com/image/upload/f_webp,c_fit,w_350,q_auto/inc5000company/The_Unmarketing_Agency_155608.jpg",
    extraImage:['https://images.prismic.io/riya-vechiot-portfolio/4x8ajdEhZ4MCzAzl_Home.png','https://images.prismic.io/riya-vechiot-portfolio/HxDNwy5JRpFKCKtt_Result-AiSearch-.png','https://images.prismic.io/riya-vechiot-portfolio/0h5mL2Qr8Cad3OSs_AiSearch-KeyBoard-.png'],
    name: "Junior React Native Developer @ UNM",
    article:`My Journey Building a Real Estate App for the UAE Market

When I joined this emerging UAE-based real estate company, I knew I'd be building more than just another mobile app. Using Expo as my foundation, I moved fast, shipping features as our direction evolved in those early days.

I built Web3 authentication so users could log in securely via crypto wallets, keeping the experience approachable even for people new to Web3. Since our audience was largely Arabic-speaking, I made right-to-left support a core part of the app, rethinking every screen through an RTL lens rather than just mirroring the layout. Knowing brokers wouldn't always have reliable internet on-site, I paired Redux with offline persistence so the app stayed usable through connectivity drops, syncing back up once the connection returned.

To help buyers feel a property before visiting, I built interactive 3D maps with Mapbox, letting users explore listings spatially instead of just scrolling photos. Trust mattered just as much, so I integrated secure KYC workflows using Sumsub to verify brokers and customers with minimal friction.

As the product grew, I independently designed and built a shared UI component library using Tamagui, cutting down duplicated work between mobile and web. I also worked closely with our web team, picking up Tailwind CSS to help keep our UI/UX consistent everywhere.

Looking back, this project pushed me across security, internationalization, offline architecture, spatial UI, and cross-platform design.`,
    description:
      "Built a cross-platform Expo app for a UAE real estate company with Web3 auth, Arabic RTL support, offline-ready Redux, 3D Mapbox property maps, secure Sumsub KYC, a shared Tamagui UI library, and consistent mobile web UI via Tailwind.",
    tags: [
      "React Native",
      "React",
      "Expo",
      "TypeScript",
      "CSS",
      "Javascript",
      "Tamagui",
      "Tailwind",
      "Github",
    ],
    demoUrl: "",
    mobileApp: true,
    githubUrl: "",
  },]


export const stats: StatProps[] = [
  { title: "Years of Experience", value: "3+" },
  { title: "Projects Completed", value: "15+" },
  { title: "Clients Served", value: "3+" },
  { title: "Late Night Debugs", value: "∞" },
];
