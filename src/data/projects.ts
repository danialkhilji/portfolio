import type { ImageMetadata } from "astro";
import homeosBanner from "../assets/projects/homeos_social_preview.webp";
import jarvisIcon from "../assets/projects/jarvis_icon.png";

export interface Project {
  title: string;
  date?: string;
  description: string;
  bullets?: string[];
  contributors?: string;
  githubUrl?: string;
  websiteUrl?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  icon?: ImageMetadata;
  /** 2-4 short technology or topic labels shown on the closed card */
  tags?: string[];
  /** Shown as a card on the home page */
  featured?: boolean;
  /** One-sentence description used on the home page card */
  summary?: string;
}

export const projects: Project[] = [
  {
    title: "HomeOS",
    date: "August 2026",
    tags: ["React", "TypeScript", "FastAPI", "Docker"],
    featured: true,
    summary:
      "A self-hosted family dashboard for a kitchen touchscreen, with chores, shopping lists, calendar, prayer times and bin collection days.",
    description:
      "A self-hosted family operating system designed for a kitchen touchscreen. Manages household tasks, shopping lists, notes, prayer times, bin collection days, birthdays, and weather from a single shared display, replacing scattered notes and verbal reminders with one collaborative interface.",
    bullets: [
      "Built with React, TypeScript, Vite, and Tailwind CSS on the frontend; Python 3.12, FastAPI, SQLAlchemy, and SQLite on the backend, fully containerised with Docker Compose.",
      "Features automatic task rotation across family members, recurring tasks (daily/weekly/monthly), reminders with overdue highlighting, and drag-and-drop reorder via dnd-kit.",
      "Integrated prayer times (Aladhan API with Hijri calendar), live weather with animated CSS backgrounds (Open-Meteo API), and a calendar system with birthday tracking.",
      "Store-based shopping lists with quick-add emoji buttons, family notes board, member avatars with server-side image processing, and a warm ivory UI theme.",
      "Deployed as a PWA with remote access via Tailscale VPN, automated database backups, CI/CD via GitHub Actions, pre-push hooks, and 135+ backend tests.",
    ],
    githubUrl: "https://github.com/danialkhilji/HomeOS/tree/main",
    image: homeosBanner,
    imageAlt:
      "HomeOS banner reading 'A self-hosted family dashboard for your kitchen touchscreen', listing chores, shopping lists, calendar, prayer times, bin collection and notes, next to a screenshot of the dashboard",
  },
  {
    title: "Jarvis",
    date: "June 2026",
    tags: ["Tauri", "React", "Python", "LLMs"],
    featured: true,
    summary:
      "A macOS desktop AI assistant with a floating chat window, smart routing across several AI models, an offline Secure Mode, and document and image tools.",
    description:
      "A macOS desktop AI assistant inspired by Iron Man's J.A.R.V.I.S. — an animated floating icon that opens a chat window, with smart model routing, file operations, document editing, image generation and understanding, and web search, backed by a FastAPI cloud proxy for authentication, billing, and rate limiting.",
    bullets: [
      "Built with Tauri and React for the desktop app and a Python sidecar running the Agno agent framework; packaged as a standalone macOS .app with no Python required for end users.",
      "Global hotkey (Option+Space) to open the chat from any app, a draggable floating icon with idle, listening, and thinking states, and streaming markdown responses with syntax-highlighted code.",
      "Multi-model support with in-chat switching (DeepSeek, Gemini, Groq, Claude) and smart auto-routing that picks the best model per query category (code, reasoning, creative, quick).",
      "Secure Mode for fully offline private AI using a local Ollama model, with encrypted SQLite memory and API keys stored in macOS Keychain.",
      "Document skills for Word, Excel, and PowerPoint, PDF reading, AI image generation (FLUX.1) and editing (FLUX.1 Kontext), image understanding (Qwen 3.6 vision), and sandboxed file operations.",
      "FastAPI backend proxy deployed on Railway with JWT auth, email verification, Stripe subscription billing, rate limiting, and GDPR data export and account deletion; 360+ app tests and 120+ backend tests with GitHub Actions CI.",
    ],
    websiteUrl: "https://danialkhilji.github.io/jarvis-website/",
    icon: jarvisIcon,
  },
  {
    title: "Personal Portfolio Website",
    date: "October 2024",
    tags: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    description:
      "Designed and developed a personal portfolio website to showcase skills, career, certifications, and projects.",
    bullets: [
      "Built with Astro framework using TypeScript and Tailwind CSS for a fast, modern dark-themed UI.",
      "Implemented interactive HTML5 Canvas particle network animation with cursor-reactive behavior.",
      "Automated CI/CD pipeline with GitHub Actions for linting, formatting, accessibility checks, link validation, and deployment to GitHub Pages.",
      "Features include collapsible accordion sections, grayscale-to-color icon hover effects, and responsive design across all devices.",
    ],
    githubUrl: "https://github.com/danialkhilji/portfolio",
  },
  {
    title: "Agnoster Custom Terminal Theme",
    date: "October 2024",
    tags: ["Zsh", "Shell", "VS Code"],
    description:
      "Customized the Agnoster Zsh terminal theme for Oh My Zsh with personal enhancements and a matching VS Code terminal color scheme.",
    bullets: [
      "Added a timestamp function displaying current time in [HH:MM:SS] format at the start of the prompt.",
      "Converted to a two-line prompt layout — context info on the first line, command input on the second.",
      "Custom color scheme: cyan for directory path, magenta for clean git branches, and yellow for dirty/uncommitted changes.",
      "Included a VS Code terminal color configuration replicating the macOS Homebrew theme with a pure black background.",
    ],
    githubUrl: "https://github.com/danialkhilji/agnoster_custom_terminal",
  },
  {
    title: "CTGAN for Tabular Data Synthesis",
    date: "July 2022",
    tags: ["Python", "GANs", "Synthetic Data"],
    description:
      "Experimented with Conditional Tabular GAN (CTGAN) for generating synthetic tabular data to address data scarcity and class imbalance in machine learning pipelines.",
    bullets: [
      "Trained a CTGAN model to generate realistic synthetic rows from tabular datasets for data augmentation.",
      "Explored GAN-based approaches to tackle data imbalance and scarcity challenges common in real-world machine learning projects.",
      "Documented the experiments and findings in an accompanying Medium blog post.",
    ],
    githubUrl: "https://github.com/danialkhilji/CTGAN_tabular_data",
  },
  {
    title: "Streamlit Web App with Snowflake",
    date: "June 2022",
    tags: ["Python", "Streamlit", "Snowflake"],
    description:
      "Built an interactive data-driven web application using Streamlit and Snowflake as part of the Snowflake Badge 2 certification course.",
    bullets: [
      "Developed a Python-based web application using Streamlit for building interactive data interfaces.",
      "Integrated with Snowflake's cloud data platform for data access and processing.",
      "Deployed the application on Streamlit Community Cloud for public access.",
    ],
    githubUrl: "https://github.com/danialkhilji/first_streamlit_app",
  },
  {
    title: "Covid-19 Detection Using X-Ray Images",
    date: "April 2022",
    tags: ["Python", "CNN", "Medical Imaging"],
    description:
      "Built a deep learning model using Convolutional Neural Networks to detect Covid-19 from chest X-ray images for diagnostic assistance.",
    bullets: [
      "Designed and trained a CNN model in Python to classify chest X-ray images as Covid-19 positive or healthy.",
      "Implemented the full machine learning pipeline in a Jupyter Notebook including data loading, preprocessing, model training, and evaluation.",
      "Applied deep learning techniques for medical image classification to assist in early Covid-19 diagnosis.",
    ],
    githubUrl: "https://github.com/danialkhilji/Covid-19_detection_using_X-Ray",
  },
  {
    title: "UK Railway Delay Analysis",
    date: "November 2021",
    tags: ["Jupyter", "Data Analysis"],
    description:
      "Analysed monthly railway train delays across United Kingdom regions using passenger performance data to identify patterns and trends.",
    bullets: [
      "Performed data analysis in a Jupyter Notebook on regional passenger performance metrics to examine delay patterns by month.",
      "Worked with UK railway datasets in CSV and ODS formats containing consistent regional measures of passenger performance.",
      "Generated a data report summarising delay trends and regional performance comparisons across the UK railway network.",
    ],
    githubUrl: "https://github.com/danialkhilji/UK-Railway-Analysis",
  },
  {
    title: "Titanic Dataset Exploratory Data Analysis",
    date: "August 2021",
    tags: ["Python", "EDA", "Sweetviz"],
    description:
      "Performed exploratory data analysis on the Titanic passenger dataset to uncover survival patterns, passenger demographics, and statistical trends.",
    bullets: [
      "Conducted EDA in a Jupyter Notebook using Python to analyse survival rates, fare distributions, and demographic patterns.",
      "Used the Sweetviz automatic EDA library to generate a comprehensive HTML report providing an overview of the dataset.",
      "Worked with a simplified version of the Kaggle Titanic dataset with reduced feature columns for focused analysis.",
    ],
    githubUrl: "https://github.com/danialkhilji/titanic_eda",
  },
  {
    title: "IoT Toilet Status Monitor",
    date: "June 2021",
    tags: ["Python", "IoT", "Sensors"],
    description:
      "Built an IoT solution to monitor real-time occupancy of shared restroom stalls, helping users avoid long queues by checking availability remotely on their mobile devices.",
    bullets: [
      "Developed a Python-based IoT system using occupancy sensors to detect whether restroom stalls are vacant or occupied in real time.",
      "Enabled remote mobile monitoring so users can check stall availability before physically walking to the facility.",
      "Designed to reduce waiting times and improve user experience in shared restroom facilities such as offices and public buildings.",
    ],
    githubUrl: "https://github.com/danialkhilji/iot_toilet_status",
  },
  {
    title: "IoT Automatic Pet Feeder",
    date: "June 2021",
    tags: ["ESP32", "MicroPython", "ThingSpeak", "IFTTT"],
    description:
      "Built an IoT-based automatic pet feeder using ESP32 and MicroPython that dispenses food on a schedule and enables remote monitoring.",
    bullets: [
      "Programmed an ESP32 microcontroller in MicroPython to control scheduled food dispensing for pets.",
      "Integrated ThingSpeak cloud platform for real-time feed level monitoring via the ThingView mobile app.",
      "Configured IFTTT notifications to alert the owner when feed levels drop below a threshold.",
      "Enabled remote pet feeding and monitoring, allowing owners to maintain feeding schedules when away from home.",
    ],
    githubUrl: "https://github.com/danialkhilji/iot_pet_feeder",
  },
  {
    title: "Digital Development Initiative",
    date: "June 2021",
    tags: ["R", "ARIMA", "World Bank Data"],
    description:
      "This project aims to use World Bank data and analyse it. The objective is to find the 10 best countries that deserve the World Bank funding for digital development. The countries filtered are based on many different features such as their GDP, Internet Users, etc. The future predictions of each country's growth was also evaluated using Auto Regressive Integrated Moving Average (ARIMA) algorithm.",
    contributors: "Faizan Alvi",
    githubUrl:
      "https://github.com/danialkhilji/Digital-Development-Initiative-World-Bank",
  },
  {
    title: "Deep Neural Network for scene classification",
    date: "June 2021",
    tags: ["Python", "TensorFlow", "Keras", "CNN"],
    description:
      "Used TensorFlow neural network to classify scenes in the images in Python-3. For image data generation, Keras library was used. I created a CNN with five convolutional layers followed by a DNN with one hidden layer containing 512 neurons and output layer containing 15 neurons (each for one category). All neurons use RELU as an activation function. Iterations were stopped when 0.7 accuracy is reached.",
    githubUrl:
      "https://github.com/danialkhilji/Scene-Recognition-Convolutional-Neural-Network",
  },
  {
    title: "Scene Image Recognition via Bag of Words",
    date: "June 2021",
    tags: ["Python", "HOG", "K-Means", "SVM"],
    description:
      "Implemented an algorithm in Python-3 that recognizes different scenes. Specific number of images from 15 different categories are given to the program. It then calculates the feature descriptors using HOG method. K-Means clustering is then performed on the descriptors and then histograms of descriptors are created. These labelled descriptors from histograms are passed to SVM to execute supervised learning. Then the test images are loaded and predicted. Results were generated in the form of confusion matrix. Accuracy achieved was roughly 0.4.",
    githubUrl: "https://github.com/danialkhilji/Scene-Recognition-SVM",
  },
  {
    title:
      "Harris key-points detector and its robustness to rotation and scaling",
    date: "June 2021",
    tags: ["Python", "OpenCV", "Computer Vision"],
    description:
      "Implemented a Harris key-point detector in Python-3 using OpenCV library. It successfully detected corners in the image. Frequency of corners was varied using the thresholding. Original image corners were compared with the rotated and scaled versions of the identical image. In rotation, image was rotated 24 times, each of 15-degree increment and each time its corners were matched with that of the original image. Similarly, eight scaled images, with scaling factor m=1.2, corners were compared with that of the original. All the results were then plotted to visualize better.",
    githubUrl: "https://github.com/danialkhilji/Harris-Corner-Detector",
  },
  {
    title: "Interactive Foreground Segmentation",
    date: "June 2021",
    tags: ["Python", "K-Means", "Image Segmentation"],
    description:
      "Implemented a basic version of the interactive image cut-out/segmentation approach called Lazy Snapping in Python-3. Test image along with corresponding auxiliary image depicting the background and foreground seed pixels are given to the program. Then the program is able to segment only the foreground successfully. Firstly, K-Means clustering on the colour pixels is executed which gives the centroids. Then the program calculates the likelihood of each pixel to belong to each cluster using the method similar to multivariate Gaussian Mixture Model.",
    githubUrl:
      "https://github.com/danialkhilji/Lazy-Snapping-Image-Segmentation",
  },
  {
    title: "NETFLIX Movie Recommendation",
    date: "June 2021",
    tags: ["Jupyter", "Collaborative Filtering", "Recommender Systems"],
    description:
      "Used NETFLIX Competition dataset and cleaned for analysis. Then I used Collaborative Filtering and Pearson's R Correlation as two methods of recommendation to build a model. Evaluated performance at the end.",
    githubUrl: "https://github.com/danialkhilji/NETFLIX-Recommendation-Model",
  },
  {
    title: "Letter Recognition using Machine Learning",
    date: "June 2021",
    tags: ["Python", "XGBoost", "KNN"],
    description:
      "Code is written in Python for recognition of each letter separately. The project was carried out twice using different algorithms each time. XGBoost and KNN algorithms were used.",
    githubUrl: "https://github.com/danialkhilji/Letter-Recognition",
  },
  {
    title: "Bank Marketing data analysis (EDA)",
    date: "June 2021",
    tags: ["R", "EDA"],
    description:
      "This project explores the bank marketing dataset using automatic EDA packages in R. The objective is to figure out the frequency of customers using which type of accounts so that new bank offers are offered to the most loyal customers.",
    githubUrl: "https://github.com/danialkhilji/Bank-Marketing-EDA",
  },
  {
    title: "Human Activity data analysis (EDA)",
    date: "June 2021",
    tags: ["R", "EDA", "Sensor Data"],
    description:
      "This project is a data analysis of human activity throughout the day using automatic EDA packages in R. The data was collected using the smartphone and smartwatch sensors. The results show useful insights into how a human body movement varies at times.",
    githubUrl: "https://github.com/danialkhilji/Human-Activity-EDA",
  },
  {
    title: "House Prices Analysis (EDA)",
    date: "June 2021",
    tags: ["R", "EDA"],
    description:
      "This project aims to do an exploratory data analysis of house prices in America. Another aim of this project is to do the analysis in the shortest time therefore automatic EDA packages are used. The analysis figures out some trends of how prices vary throughout the year and which options in the house increase its value over time.",
    githubUrl: "https://github.com/danialkhilji/House-Prices-EDA",
  },
  {
    title: "Sentiment Analysis of Mall Customers",
    date: "June 2021",
    tags: ["R", "EDA"],
    description:
      "It is an Exploratory Data Analysis (EDA) of mall customers dataset in order to do sentiment analysis. The original dataset was downloaded from Kaggle. The objective of this analysis is to use and explore the Automatic EDA packages in R and analyse dataset. It explores how customers' spending power varies according to their age and other variables.",
    githubUrl: "https://github.com/danialkhilji/Sentiment-EDA",
  },
  {
    title: "Emotional AI: Facial Key-Points Detection",
    date: "August 2020",
    tags: ["TensorFlow", "Keras", "CNN", "ResNet"],
    description:
      "Performed image visualization and augmentation. Then, normalized the data set. Built and trained a Deep Neural Network based on Convolutional Neural Network and Residual blocks. Used TensorFlow and Keras for building neural network.",
  },
  {
    title: "Micro-Inverter with Lithium Ion battery",
    date: "July 2020",
    tags: ["Power Electronics", "Proteus", "Simulink"],
    description:
      "It was a final year project of my bachelor's program. The aim of the project was to design and implement a single phase small sized inverter with fine sinusoidal A.C output of 220V and 150W using 12V Lithium Ion batteries. It is a load optimized inverter for the supply of IT equipment. The primary part of the project includes charging of the lithium-ion batteries using a Buck converter. The output is given using the Boost converter which uses a high frequency transformer. The voltage is then converted into A.C using H-Bridge. To reduce leakage inductance of the high frequency transformer snubber and clamping circuits are used. The secondary part of the inverter includes the filtering of the main supply to reduce voltage surges. The control signals are generated using TL494 PWM modulator which is used in a push-pull mode to keep the sinusoidal wave within the threshold. Commercially available inverters use Lead Acid batteries due to which they are bulky to move around and their charging time is quite long as well. The charging time of Lithium-Ion batteries is roughly one hour, and they are considerably smaller in size. The circuit design was completed in Proteus and the simulation was completed in the Simulink MATLAB.",
  },
  {
    title: "Buck converter with feedback",
    date: "January 2020",
    tags: ["Power Electronics", "TL494", "PWM"],
    description:
      "A buck converter is a form of DC-DC converter which steps down the voltage while increasing the current. The buck converter is attached with the feedback voltage from load so that whenever the load voltage varies the duty cycle accordingly to keep load voltage close to the desired value. In the project, TL494 IC is used to provide PWM signal to the circuit in which Vcc is supplied 12V and DTC is kept at ground. The 2K resistor is attached to the RT and 0.01uF capacitor is attached to the CT pins of the IC. Reference voltage of 5V is sent to the REF pin, using voltage divider, from the 1IN+ pin. The transistor used for switching is IRC530 MOSFET and its PWM is given from C1 pin of TL 494 IC which is the collector pin of the BJT output 1. The load resistor is of 2.5 Ohm and the freewheeling capacitor is a 470uF.",
  },
  {
    title: "Digit recognition from 0-9 using deep neural network",
    date: "January 2020",
    tags: ["Neural Networks", "Jupyter"],
    description:
      "The main objective of this project was to design and implement a deep neural network for the recognition of the digit ranging from 0 to 9. Network is fed with images of the handwritten digits and the network gives the highest output at a particular node according to the digit recognized. There are many available activation functions like sigmoid, Tanh, Relu, Leaky Relu etc. If the problem is a classification problem, the most common choice of activation function is sigmoid. Neural network and libraries were implemented in Jupyter Notebook. The network gave results with 97.22% accuracy.",
  },
  {
    title: "Carrier frequency offset algorithm",
    date: "June 2019",
    tags: ["DSP", "TI C6713", "SDR"],
    description:
      "The main objective of the project is to implement carrier frequency offset algorithm on TI DSP kit C6713. The two-stage algorithm for carrier frequency offset estimation in frequency selective fading channels for burst transmission with DSP implementation on SDR platform. The first stage (coarse estimation stage) provides a coarse estimate of CFO by using Modified Maximum Likelihood Data Aided (MMLDA) correlation-based algorithm. The second stage (fine estimation stage) estimates the residual offset error for each burst on sample by sample basis using blind estimation approach.",
  },
  {
    title: "Dual frequency patch antenna for wave propagation",
    date: "June 2019",
    tags: ["ANSYS HFSS", "Antenna Design"],
    description:
      'A patch antenna (microstrip antenna) is a type of radio antenna with a low profile, which can be mounted on a flat surface. It consists of a flat rectangular sheet or "patch" of metal, mounted over a larger sheet of metal called a ground plane. The objective of the project is to design a dual frequency patch antenna in ANSYS HFSS. The main design includes ground plane and a substrate (Roger 5870) over it and then a microstrip patch over substrate. The Coaxial probe is designed as a transmission line below the antenna. The design of patch antenna is made using DRIVEN MODAL type solution in HFSS. Driven modal gives the solution in terms of power. Whenever feed is given using modal solution, the results of excitation are better.',
  },
  {
    title: "Position control using PID",
    date: "June 2019",
    tags: ["Arduino", "PID Control", "DC Motors"],
    description:
      "The DC motors have been popular in the industry control area for a long time, because they have many good characteristics, for example: high start torque characteristic, high response performance, easier to implement linear control etc. The PID (Proportional Integral Derivative) controller maintains the output such that there is zero error between process variable and set point/ desired output by closed loop operations. PID uses three basic control behaviors that are called the parameters of the PID. The parameters of the PID controller kp, ki and kd (or kp, Ti and Td) can be manipulated to produce various response curves from a given process. The main objective of the experiment is to design a position PID controller and an encoder for a 12V DC motor. PID controllers are widely used in industrial plants because of their simplicity and robustness. The encoder was made using two IR (Infra-red) sensors where one of them is used to count the number of tips crossed and the other one is used to calculate the direction of rotation. The disc for the controller is laser cut from acrylic sheet. The code of PID is run using Arduino UNO and an H-bridge is used to control the rotation of the DC motor.",
  },
  {
    title: "Digital Multimeter",
    date: "May 2019",
    tags: ["Arduino", "Electronics"],
    description:
      "Successfully designed and implemented a DC voltmeter and ammeter using an Arduino UNO as a controller for three ranges of voltmeter and single range of ammeter.",
  },
  {
    title: "Audio Amplifier",
    date: "January 2019",
    tags: ["Analog Electronics", "TDA2030"],
    description:
      "Amplifier IC: TDA 2030. Class AB amplifier to implement stereo amplifier. Using two 5.6W speakers.",
  },
  {
    title: "FM receiver",
    date: "January 2019",
    tags: ["Analog Electronics", "RF"],
    description:
      "Implemented a Super Regenerative receiver which uses a single BJT to demodulate the signal. An audio amplifier is connected in series to amplify the signal.",
  },
  {
    title: "5-Band graphic equalizer",
    date: "May 2018",
    tags: ["MATLAB", "Simulink", "Signal Processing"],
    description:
      "The main objective of the project is to design and simulate the 5-band graphic equalizer within the given parameters. Design is made using MATLAB® GUI and it was simulated using SIMULINK®. Graphic equalizer (EQ) is used commercially to change the frequency response of any given audio file. It can be used to vary bass, treble etc. In the project, the equalizer is implemented on MATLAB® GUI incorporated with the options of selecting any .mp3 audio file from browser, five sliders to vary the frequency, buttons to play, stop and etc and input and output graphs. One octave bandpass filter standards are employed with center frequencies 63 Hz, 250 Hz, 1000Hz, 4000 Hz and 16000 Hz. The filter used is Butterworth both in simulation and GUI.",
  },
  {
    title: "Power supply",
    date: "May 2018",
    tags: ["Power Electronics"],
    description:
      "Designed and implemented a power supply with three different outputs with 220V and 50Hz input. Outputs: 1.2V to 24V with 0.5A, -1.2V to -24V with 0.5A, 5V with 1A.",
  },
  {
    title: "Microwave oven controller",
    date: "May 2018",
    tags: ["PIC Microcontroller", "Embedded Systems"],
    description:
      "Designed and implemented a basic microwave oven controller. The controller consists of predefined recipes to select and one can also set the values manually. The output of the controller is displayed on an LCD display and the buzzer is used to notify the user that the food has been cooked while motor is used for rotation of the bottom plate and temperature sensor is used to take temperature values. PIC18F252 microcontroller is used to control all the sensors.",
  },
  {
    title: "Active band pass filter",
    date: "January 2018",
    tags: ["Analog Electronics", "Op-Amps", "Filters"],
    description:
      "An active band-pass filter allows only a specific range of frequencies to pass through. It is designed by cascading a low-pass filter with a high-pass filter. In active filters we use active elements like here we are using OP-Amps. An active high-pass filter with lower cutoff frequency of 500 Hz is cascaded with an active low-pass filter with a higher cutoff frequency of 10 KHz.",
  },
  {
    title: "Arithmetic Logic Unit",
    date: "January 2018",
    tags: ["Digital Logic"],
    description:
      "Designed an arithmetic logic unit with 16 functions such as addition, subtraction, multiplication etc.",
  },
];
