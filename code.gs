/**
 * ===================================================================
 * STANDALONE 1-CLICK FACTORY & UPDATER: 7 SEPARATE GOOGLE SPREADSHEETS
 * Subjects: CCS342, CCS332, CS3691, CCS370, CCS374, CCS356, OEE351
 * Features:
 *   - ALL 7 subjects split into individual, one-by-one selectable topics
 *   - updateExistingSevenSpreadsheets(): Updates your existing 7 sheets
 *     in place WITHOUT deleting Marks, Tests, Violations, QB, or Settings
 *   - createSevenSeparateSpreadsheets(): Creates 7 fresh spreadsheets
 *   - Timer-free proctoring setup (Tab-Switch Auto-Close + Anti-Copy)
 * ===================================================================
 */

function getSevenSubjectsData() {
  return [
    {
      subjectCode: 'CCS342',
      subjectName: 'Dev Ops',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Introduction to DevOps',
          topics: [
            'DevOps Essentials',
            'Introduction to AWS',
            'Introduction to GCP',
            'Introduction to Azure',
            'Version Control Systems: Git',
            'Version Control Systems: GitHub',
            'DevOps Delivery Pipeline',
            'DevOps Ecosystem'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Compile and Build Using Maven & Gradle',
          topics: [
            'Introduction and Installation of Maven',
            'POM Files',
            'Maven Build Lifecycle and Build Phases',
            'Maven Build Profiles',
            'Maven Repositories and Plugins',
            'Introduction to Gradle',
            'Gradle Build Lifecycle'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Continuous Integration Using Jenkins',
          topics: [
            'Install and Configure Jenkins',
            'Jenkins Architecture Overview',
            'Creating and Configuring a Jenkins Job',
            'Introduction to Plugins and Adding Plugins to Jenkins',
            'Commonly Used Jenkins Plugins (Git, Parameter, HTML Publisher, Copy Artifact, Extended Choice Parameters)'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Configuration Management Using Ansible',
          topics: [
            'Ansible Introduction and Installation',
            'Ansible Master/Slave Configuration',
            'YAML Basics',
            'Writing Ansible Playbooks',
            'Ansible Modules',
            'Ansible Roles',
            'Configuration Management'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Building DevOps Pipelines Using Azure',
          topics: [
            'Create GitHub Account and Repository',
            'Create Azure Organization',
            'Create a New Pipeline',
            'Build a Sample Code',
            'Modify YAML File',
            'Automated Deployment'
          ]
        }
      ]
    },
    {
      subjectCode: 'CCS332',
      subjectName: 'App Development',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Fundamentals of Mobile & Web Application Development',
          topics: [
            'Basics of Web and Mobile Application Development',
            'Native App',
            'Hybrid App',
            'Cross-Platform App',
            'Progressive Web App (PWA)',
            'Responsive Web Design'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Native App Development Using Java',
          topics: [
            'Native Web App',
            'Benefits of Native App',
            'Scenarios to Create Native App',
            'Tools for Creating Native App',
            'Cons of Native App',
            'Popular Native App Development Frameworks (Java, Kotlin, Swift, C++)'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Hybrid App Development',
          topics: [
            'Hybrid Web App',
            'Benefits of Hybrid App',
            'Criteria for Creating Hybrid App',
            'Tools for Creating Hybrid App',
            'Cons of Hybrid App',
            'Popular Hybrid App Development Frameworks (Ionic, Apache Cordova)'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Cross-Platform App Development Using React-Native',
          topics: [
            'Cross-Platform App Overview and Benefits',
            'Criteria for Creating Cross-Platform App',
            'Tools and Cons of Cross-Platform App',
            'Cross-Platform Frameworks: Flutter, Xamarin, React-Native',
            'Basics of React Native: Native Components, JSX, State, Props'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Non-Functional Characteristics of App Frameworks',
          topics: [
            'Build Performance and App Performance',
            'Debugging Capabilities',
            'Time to Market',
            'Maintainability and Ease of Development',
            'UI/UX and Reusability'
          ]
        }
      ]
    },
    {
      subjectCode: 'CS3691',
      subjectName: 'Embedded Systems & IOT',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: '8-Bit Embedded Processor',
          topics: [
            '8-Bit Microcontroller Architecture',
            'Instruction Set and Programming',
            'Programming Parallel Ports',
            'Timers',
            'Serial Port',
            'Interrupt Handling'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Embedded C Programming',
          topics: [
            'Memory and I/O Devices Interfacing',
            'Programming Embedded Systems in C',
            'Need for RTOS',
            'Multiple Tasks and Processes',
            'Context Switching',
            'Priority Based Scheduling Policies'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'IoT and Arduino Programming',
          topics: [
            'Introduction to the Concept of IoT Devices',
            'IoT Devices Versus Computers',
            'IoT Configurations and Basic Components',
            'Introduction to Arduino and Types of Arduino',
            'Arduino Toolchain and Programming Structure',
            'Sketches, Pins, and Input/Output From Pins',
            'Arduino Shields',
            'Integration of Sensors and Actuators with Arduino'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'IoT Communication and Open Platforms',
          topics: [
            'IoT Communication Models and APIs',
            'IoT Communication Protocols',
            'Bluetooth, WiFi, ZigBee, GPS, and GSM Modules',
            'Open Platform (Raspberry Pi) Architecture',
            'Raspberry Pi Programming and Interfacing',
            'Accessing GPIO Pins and Sending/Receiving Signals',
            'Connecting to the Cloud'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Applications Development',
          topics: [
            'Complete Design of Embedded Systems',
            'Development of IoT Applications',
            'Home Automation',
            'Smart Agriculture',
            'Smart Cities',
            'Smart Healthcare'
          ]
        }
      ]
    },
    {
      subjectCode: 'CCS370',
      subjectName: 'UI and UX Design',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Foundations of Design',
          topics: [
            'UI vs. UX Design',
            'Core Stages of Design Thinking',
            'Divergent Thinking',
            'Convergent Thinking',
            'Brainstorming and Game Storming',
            'Observational Empathy'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Foundations of UI Design',
          topics: [
            'Visual and UI Principles',
            'UI Elements and Patterns',
            'Interaction Behaviors and Principles',
            'Branding',
            'Style Guides'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Foundations of UX Design',
          topics: [
            'Introduction to User Experience',
            'Why You Should Care about User Experience',
            'Understanding User Experience',
            'Defining the UX Design Process and its Methodology',
            'Research in User Experience Design',
            'Tools and Methods Used for Research',
            'User Needs and Goals',
            'Business Goals'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Wireframing, Prototyping and Testing',
          topics: [
            'Sketching Principles',
            'Sketching Red Routes',
            'Responsive Design',
            'Wireframing',
            'Creating Wireflows',
            'Building a Prototype',
            'Building High-Fidelity Mockups',
            'Designing Efficiently with Tools',
            'Interaction Patterns',
            'Conducting Usability Tests and Evaluative User Research Methods',
            'Synthesizing Test Findings and Prototype Iteration'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Research, Designing, Ideating & Information Architecture',
          topics: [
            'Identifying and Writing Problem Statements',
            'Identifying Appropriate Research Methods',
            'Creating Personas',
            'Solution Ideation',
            'Creating User Stories',
            'Creating Scenarios',
            'Flow Diagrams and Flow Mapping',
            'Information Architecture, Sitemaps, and Card Sorting',
            'Mental Models, Wireframes, and Prototypes'
          ]
        }
      ]
    },
    {
      subjectCode: 'CCS374',
      subjectName: 'Web Application Security',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Fundamentals of Web Application Security',
          topics: [
            'The History of Software Security',
            'Recognizing Web Application Security Threats',
            'Authentication and Authorization',
            'Secure Socket Layer (SSL) and Transport Layer Security (TLS)',
            'Session Management',
            'Input Validation'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Secure Development and Deployment',
          topics: [
            'Web Applications Security and Security Threats',
            'Security Testing',
            'Network Security',
            'Data Security',
            'Cloud Security',
            'Application Security',
            'Corporate Security',
            'Social Engineering'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Secure API Development',
          topics: [
            'API Security',
            'Session Cookies',
            'Token Based Authentication',
            'Securing N-Tier Applications',
            'Web Services Security',
            'SOAP and REST Security',
            'OAuth and OpenID Connect'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Vulnerability Assessment and Penetration Testing',
          topics: [
            'Vulnerability Assessment Checklist',
            'Detailed Vulnerability Assessment',
            'Penetration Testing',
            'Risk Assessment',
            'OWASP Top 10 Vulnerabilities (SQL Injection, XSS, CSRF, SSRF)'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Hacking Techniques and Tools',
          topics: [
            'Social Engineering and Injection',
            'Broken Authentication',
            'Sensitive Data Exposure',
            'XML External Entities (XXE)',
            'Broken Access Control',
            'Security Misconfiguration and Cross-Site Scripting (XSS)',
            'Insecure Deserialization, Vulnerable Components, and Insufficient Logging/Monitoring'
          ]
        }
      ]
    },
    {
      subjectCode: 'CCS356',
      subjectName: 'Object Oriented Software Engineering',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Software Process and Agile Development',
          topics: [
            'Introduction to Software Engineering',
            'Software Process and Perspective Process Models',
            'Specialized Process Models',
            'Introduction to Agility and Agile Process',
            'Extreme Programming (XP Process)',
            'Case Study on Software Process Models'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Requirements Analysis and Specification',
          topics: [
            'Requirement Analysis and Specification',
            'Requirements Gathering and Analysis',
            'Software Requirement Specification (SRS)',
            'Formal System Specification: Finite State Machines and Petrinets',
            'Object Modelling Using UML',
            'Use Case Model and Class Diagrams',
            'Interaction Diagrams, Activity Diagrams, and State Chart Diagrams',
            'Functional Modelling and Data Flow Diagram (DFD)'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Software Design',
          topics: [
            'Software Design and Design Process',
            'Design Concepts: Coupling, Cohesion, and Functional Independence',
            'Design Patterns: Model-View-Controller and Publish-Subscribe',
            'Design Patterns: Adapter, Command, Strategy, Observer, Proxy, Facade',
            'Architectural Styles: Layered, Client-Server, Tiered, Pipe and Filter',
            'User Interface Design and Case Study'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Software Testing and Maintainability',
          topics: [
            'Unit Testing',
            'Black Box Testing',
            'White Box Testing',
            'Integration and System Testing',
            'Regression Testing',
            'Debugging',
            'Program Analysis, Symbolic Execution, and Model Checking',
            'Case Study on Software Testing'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Project Management',
          topics: [
            'Software Project Management',
            'Software Configuration Management',
            'Project Scheduling',
            'DevOps: Motivation and Cloud as a Platform',
            'DevOps: Operations and Deployment Pipeline',
            'Overall Architecture, Building, and Testing',
            'Deployment, Tools, and Case Study'
          ]
        }
      ]
    },
    {
      subjectCode: 'OEE351',
      subjectName: 'Renewable Energy Systems',
      units: [
        {
          unitNumber: 'UNIT I',
          unitTitle: 'Primary Energy Sources',
          topics: [
            'Fossil Fuels and Nuclear Energy',
            'Solar, Wind, and Hydel Energy',
            'Biomass and Geothermal Energy',
            'Tidal, Wave, and Ocean Thermal Energy',
            'Energy Scenario in India and World',
            'Environmental Impact of Conventional Energy Sources',
            'Clean Development Mechanism (CDM)'
          ]
        },
        {
          unitNumber: 'UNIT II',
          unitTitle: 'Solar Energy',
          topics: [
            'Solar Radiation and Measurements',
            'Flat Plate and Concentrating Collectors',
            'Solar Direct Thermal Applications',
            'Solar Thermal Power Generation',
            'Fundamentals of Solar Photo Voltaic Conversion',
            'Solar Cells',
            'Solar PV Power Generation and Applications'
          ]
        },
        {
          unitNumber: 'UNIT III',
          unitTitle: 'Wind Energy',
          topics: [
            'Wind Data and Energy Estimation',
            'Types of Wind Energy Systems',
            'Performance of Wind Energy Systems',
            'Site Selection',
            'Details of Wind Turbine Generator',
            'Safety and Environmental Aspects'
          ]
        },
        {
          unitNumber: 'UNIT IV',
          unitTitle: 'Bio-Energy',
          topics: [
            'Biomass Direct Combustion',
            'Biomass Gasifiers',
            'Biogas Plants and Digesters',
            'Ethanol Production',
            'Bio Diesel',
            'Cogeneration and Biomass Applications'
          ]
        },
        {
          unitNumber: 'UNIT V',
          unitTitle: 'Other Renewable Energy Sources',
          topics: [
            'Tidal Energy and Wave Energy',
            'Open and Closed OTEC Cycles',
            'Small Hydro-Geothermal Energy',
            'Hydrogen and Storage',
            'Fuel Cell Systems and Hybrid Systems'
          ]
        }
      ]
    }
  ];
}

function getStoredApiKey() {
  let key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!key) key = PropertiesService.getUserProperties().getProperty('GEMINI_API_KEY');
  if (!key) {
    const settingsSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Settings');
    if (settingsSheet) {
      key = String(settingsSheet.getRange('B2').getValue() || '').trim();
    }
  }
  return key || '';
}

/**
 * Updates the "Subj - [Code]" tab inside your EXISTING 7 separate spreadsheets
 * (listed in "7_Separate_Sheets_Index") with the individual one-by-one topics,
 * WITHOUT creating duplicate files or deleting Marks/Tests/Violations/Settings.
 */
function updateExistingSevenSpreadsheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const indexSheet = ss.getSheetByName('7_Separate_Sheets_Index');
  if (!indexSheet || indexSheet.getLastRow() < 2) {
    SpreadsheetApp.getUi().alert('Not Found', 'Could not find the "7_Separate_Sheets_Index" tab with your existing sheet URLs.', SpreadsheetApp.getUi().ButtonSet.OK);
    return;
  }

  const courses = getSevenSubjectsData();
  const indexRows = indexSheet.getRange(2, 1, indexSheet.getLastRow() - 1, 3).getValues();
  let updatedCount = 0;

  indexRows.forEach((row, i) => {
    const code = String(row[0] || '').trim().toUpperCase();
    const url = String(row[2] || '').trim();
    const course = courses.find(c => c.subjectCode.toUpperCase() === code);
    if (!course || !url) return;

    try {
      const targetSS = SpreadsheetApp.openByUrl(url);
      const sheetName = `Subj - ${course.subjectCode}`;
      let subjSheet = targetSS.getSheetByName(sheetName);
      if (!subjSheet) {
        subjSheet = targetSS.insertSheet(sheetName);
      } else {
        subjSheet.clear();
      }

      subjSheet.getRange('A1:F1').merge()
        .setValue(`TOPIC-WISE SYLLABUS: ${course.subjectCode} - ${course.subjectName}`)
        .setFontSize(12).setFontWeight('bold').setBackground('#1E3A8A').setFontColor('#FFFFFF').setHorizontalAlignment('center');

      subjSheet.getRange(2, 1, 1, 6).setValues([['Topic #', 'Unit', 'Unit Title', 'Segregated Topic', 'MCQ Status', 'Last Generated']])
        .setFontWeight('bold').setBackground('#DBEAFE').setHorizontalAlignment('center');
      subjSheet.setFrozenRows(2);

      const topicRows = [];
      let counter = 1;
      course.units.forEach(u => {
        u.topics.forEach(t => {
          topicRows.push([counter++, u.unitNumber, u.unitTitle, t, 'Ready', '-']);
        });
      });

      if (topicRows.length > 0) {
        subjSheet.getRange(3, 1, topicRows.length, 6).setValues(topicRows);
        subjSheet.getRange(3, 1, topicRows.length, 2).setHorizontalAlignment('center');
        subjSheet.getRange(3, 5, topicRows.length, 2).setHorizontalAlignment('center');
        subjSheet.getRange(2, 1, topicRows.length + 1, 6).setBorder(true, true, true, true, true, true);
      }

      subjSheet.autoResizeColumns(1, 6);
      subjSheet.setColumnWidth(4, 460);

      indexSheet.getRange(i + 2, 4).setValue(`Updated (${topicRows.length} Topics)`);
      updatedCount++;
    } catch (err) {
      indexSheet.getRange(i + 2, 4).setValue(`Error: ${err.message}`);
    }
  });

  SpreadsheetApp.flush();
  SpreadsheetApp.getUi().alert(
    'Update Complete',
    `Updated ${updatedCount} existing subject spreadsheet(s) in place with individual topics.`,
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/**
 * Creates 7 fresh standalone Google Spreadsheets in Drive
 */
function createSevenSeparateSpreadsheets() {
  const courses = getSevenSubjectsData();
  const savedApiKey = getStoredApiKey();
  const staffEmail = Session.getActiveUser().getEmail();

  const folderName = 'R2021_7_Subjects_MCQ_Portals';
  const folders = DriveApp.getFoldersByName(folderName);
  const targetFolder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let indexSheet = ss.getSheetByName('7_Separate_Sheets_Index');
  if (!indexSheet) {
    indexSheet = ss.insertSheet('7_Separate_Sheets_Index');
  } else {
    indexSheet.clear();
  }

  indexSheet.getRange('A1:D1').setValues([['Subject Code', 'Subject Name', 'Separate Google Sheet URL', 'Status']])
    .setFontWeight('bold').setBackground('#1E3A8A').setFontColor('#FFFFFF');

  const summaryRows = [];

  courses.forEach(course => {
    const fileTitle = `${course.subjectCode} - ${course.subjectName} (MCQ Portal)`;
    const newSS = SpreadsheetApp.create(fileTitle);
    const newFile = DriveApp.getFileById(newSS.getId());
    targetFolder.addFile(newFile);
    DriveApp.getRootFolder().removeFile(newFile);

    // 1. Subject Syllabus Tab ("Subj - [Code]")
    const subjSheet = newSS.getSheets()[0];
    subjSheet.setName(`Subj - ${course.subjectCode}`);
    subjSheet.getRange('A1:F1').merge()
      .setValue(`TOPIC-WISE SYLLABUS: ${course.subjectCode} - ${course.subjectName}`)
      .setFontSize(12).setFontWeight('bold').setBackground('#1E3A8A').setFontColor('#FFFFFF').setHorizontalAlignment('center');

    subjSheet.getRange(2, 1, 1, 6).setValues([['Topic #', 'Unit', 'Unit Title', 'Segregated Topic', 'MCQ Status', 'Last Generated']])
      .setFontWeight('bold').setBackground('#DBEAFE').setHorizontalAlignment('center');
    subjSheet.setFrozenRows(2);

    const topicRows = [];
    let counter = 1;
    course.units.forEach(u => {
      u.topics.forEach(t => {
        topicRows.push([counter++, u.unitNumber, u.unitTitle, t, 'Ready', '-']);
      });
    });

    if (topicRows.length > 0) {
      subjSheet.getRange(3, 1, topicRows.length, 6).setValues(topicRows);
      subjSheet.getRange(3, 1, topicRows.length, 2).setHorizontalAlignment('center');
      subjSheet.getRange(3, 5, topicRows.length, 2).setHorizontalAlignment('center');
      subjSheet.getRange(2, 1, topicRows.length + 1, 6).setBorder(true, true, true, true, true, true);
    }
    subjSheet.autoResizeColumns(1, 6);
    subjSheet.setColumnWidth(4, 460);

    // 2. Question Bank Tab ("QB - [Code]")
    const qbSheet = newSS.insertSheet(`QB - ${course.subjectCode}`);
    qbSheet.appendRow([
      'Q#', 'Subject Code', 'Subject Name', 'Unit', 'Topic',
      'Question Text', 'Option A', 'Option B', 'Option C', 'Option D',
      'Correct Option', 'Explanation', 'Difficulty', 'Pattern'
    ]);
    qbSheet.getRange('A1:N1').setFontWeight('bold').setBackground('#DBEAFE');
    qbSheet.setFrozenRows(1);

    // 3. Marks Tab
    const marksSheet = newSS.insertSheet('Marks');
    marksSheet.appendRow([
      'S.No', 'Register No', 'Name', 'Dept',
      'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10',
      'Total Marks (/40)', 'Percentage', 'Result', 'Student Email', 'Unit', 'Topic'
    ]);
    marksSheet.getRange('A1:T1').setFontWeight('bold').setBackground('#1E3A8A').setFontColor('#FFFFFF').setHorizontalAlignment('center');
    marksSheet.setFrozenRows(1);

    // 4. Tests Tab (Timer removed — Tab-Switch Auto-Close Proctoring)
    const testsSheet = newSS.insertSheet('Tests');
    testsSheet.appendRow(['Date Created', 'Subject Code', 'Unit', 'Topic', 'Form Title', 'Form URL', 'Form ID', 'QR Code', 'Status']);
    testsSheet.getRange('A1:I1').setFontWeight('bold').setBackground('#DCFCE7');
    testsSheet.setFrozenRows(1);

    // 5. Violations Tab
    const violSheet = newSS.insertSheet('Violations');
    violSheet.appendRow(['Timestamp', 'Subject / Test Title', 'Violation Type', 'Device / User Agent']);
    violSheet.getRange('A1:D1').setFontWeight('bold').setBackground('#FEE2E2').setFontColor('#991B1B');
    violSheet.setFrozenRows(1);

    // 6. Settings Tab
    const settingsSheet = newSS.insertSheet('Settings');
    settingsSheet.appendRow(['Parameter', 'Value', 'Description']);
    settingsSheet.appendRow(['GEMINI_API_KEY', savedApiKey, 'Google AI Studio Gemini API Key']);
    settingsSheet.appendRow(['PASS_PERCENTAGE', 50, 'Minimum percentage required to pass (out of 40 marks)']);
    settingsSheet.appendRow(['ACTIVE_FORM_ID', '', 'Current Active Google Form ID']);
    settingsSheet.appendRow(['STAFF_EMAIL', staffEmail, 'Default recipient for assessment reports']);
    settingsSheet.getRange('A1:C1').setFontWeight('bold').setBackground('#E2E8F0');
    settingsSheet.autoResizeColumns(1, 3);

    SpreadsheetApp.flush();
    summaryRows.push([course.subjectCode, course.subjectName, newSS.getUrl(), `${topicRows.length} Topics Loaded`]);
  });

  indexSheet.getRange(2, 1, summaryRows.length, 4).setValues(summaryRows);
  indexSheet.autoResizeColumns(1, 4);
  ss.setActiveSheet(indexSheet);

  SpreadsheetApp.getUi().alert(
    '7 Separate Spreadsheets Created!',
    `All 7 standalone subject Google Sheets (with individual topics for every subject) have been created inside your Drive folder "${folderName}" and listed in the "7_Separate_Sheets_Index" tab.`,
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}
