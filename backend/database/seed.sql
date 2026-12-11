-- =============================================================================
-- AI Career Skill-Gap Analyzer: seed data (run AFTER schema.sql)
--
-- Careers, skills and the skills each career requires.
-- The required levels and importance values are curated baselines chosen by
-- the team. They are NOT live job-market data and should not be presented as such.
--
-- Levels: 1 Beginner, 2 Basic, 3 Intermediate, 4 Advanced, 5 Expert
-- Importance: 1 low, 2 medium, 3 high
-- Contains no user data. IDs are fixed so career_skills can refer to them.
-- =============================================================================

SET NAMES utf8mb4;

-- Careers ----------------------------------------------------------------------
INSERT INTO careers (id, name, slug, description) VALUES
  (1, 'Python Developer', 'python-developer', 'Builds applications, scripts and services in Python, with a solid grounding in core programming concepts, databases and version control.'),
  (2, 'Full-Stack Developer', 'full-stack-developer', 'Builds both the user interface and the server side of web applications, from HTML and React to Node.js APIs and SQL databases.'),
  (3, 'Frontend Developer', 'frontend-developer', 'Builds responsive, accessible user interfaces for the web using HTML, CSS, JavaScript and modern frameworks such as React.'),
  (4, 'Backend Developer', 'backend-developer', 'Designs and builds server-side applications, REST APIs and databases, with attention to security and reliability.'),
  (5, 'Data Analyst', 'data-analyst', 'Collects, cleans and analyses data, then presents findings with charts and clear explanations to help people decide.'),
  (6, 'AI/ML Engineer', 'ai-ml-engineer', 'Builds and evaluates machine learning models, working with data, Python libraries and the maths behind them.'),
  (7, 'DevOps Engineer', 'devops-engineer', 'Automates CI/CD pipelines, container orchestration, infrastructure as code and reliable cloud deployments.'),
  (8, 'Cybersecurity Analyst', 'cybersecurity-analyst', 'Monitors threats, secures networks and web applications, manages vulnerabilities and enforces security best practices.'),
  (9, 'Cloud Architect', 'cloud-architect', 'Designs scalable, fault-tolerant cloud infrastructure, networking and cost-effective distributed systems.'),
  (10, 'Mobile App Developer', 'mobile-app-developer', 'Builds responsive cross-platform iOS and Android applications using React Native, mobile navigation and REST APIs.'),
  (11, 'UI/UX Engineer', 'ui-ux-engineer', 'Bridges design systems and frontend engineering through user flows, wireframing, accessibility and interactive prototypes.'),
  (12, 'QA Automation Engineer', 'qa-automation-engineer', 'Ensures software quality through automated end-to-end tests, API validation, CI checks and structured test strategy.');

-- Skills -----------------------------------------------------------------------
INSERT INTO skills (id, name, slug, category, description) VALUES
  (1, 'Python', 'python', 'Programming Languages', 'General-purpose language widely used for apps, automation, data and AI.'),
  (2, 'JavaScript', 'javascript', 'Programming Languages', 'The language of the web, used in browsers and on servers.'),
  (3, 'TypeScript', 'typescript', 'Programming Languages', 'JavaScript with types, used to catch errors earlier in larger projects.'),
  (4, 'HTML', 'html', 'Web Frontend', 'The structure and content of web pages.'),
  (5, 'CSS', 'css', 'Web Frontend', 'Styling and layout of web pages.'),
  (6, 'React', 'react', 'Web Frontend', 'Library for building component-based user interfaces.'),
  (7, 'Responsive Design', 'responsive-design', 'Web Frontend', 'Making interfaces work well on phones, tablets and desktops.'),
  (8, 'Node.js', 'nodejs', 'Web Backend', 'Running JavaScript on the server.'),
  (9, 'Express.js', 'expressjs', 'Web Backend', 'Minimal web framework for building APIs with Node.js.'),
  (10, 'REST APIs', 'rest-apis', 'Web Backend', 'Designing and using HTTP APIs with clear resources and status codes.'),
  (11, 'Authentication and Security', 'authentication-security', 'Web Backend', 'Passwords, tokens, input validation and protecting user data.'),
  (12, 'SQL', 'sql', 'Databases', 'Querying and changing data in relational databases.'),
  (13, 'MySQL', 'mysql', 'Databases', 'Popular open-source relational database.'),
  (14, 'Database Design', 'database-design', 'Databases', 'Modelling tables, keys, relationships and indexes.'),
  (15, 'Git and GitHub', 'git-github', 'Tools and DevOps', 'Version control and collaboration on code.'),
  (16, 'Linux Basics', 'linux-basics', 'Tools and DevOps', 'Working in the command line and basic system tasks.'),
  (17, 'Docker Basics', 'docker-basics', 'Tools and DevOps', 'Packaging and running applications in containers.'),
  (18, 'Testing and Debugging', 'testing-debugging', 'Tools and DevOps', 'Finding, reproducing and fixing bugs; writing basic tests.'),
  (19, 'Data Structures', 'data-structures', 'CS Fundamentals', 'Lists, stacks, queues, trees, hash tables and when to use each.'),
  (20, 'Algorithms', 'algorithms', 'CS Fundamentals', 'Sorting, searching and reasoning about efficiency.'),
  (21, 'Object-Oriented Programming', 'oop', 'CS Fundamentals', 'Classes, objects, inheritance and encapsulation.'),
  (22, 'Problem Solving', 'problem-solving', 'CS Fundamentals', 'Breaking problems into steps and turning them into working code.'),
  (23, 'Statistics', 'statistics', 'Data and Analytics', 'Averages, distributions, sampling and basic inference.'),
  (24, 'Excel', 'excel', 'Data and Analytics', 'Spreadsheets, formulas and pivot tables for everyday analysis.'),
  (25, 'Pandas and NumPy', 'pandas-numpy', 'Data and Analytics', 'Python libraries for working with tables and numeric arrays.'),
  (26, 'Data Visualization', 'data-visualization', 'Data and Analytics', 'Turning data into clear charts and dashboards.'),
  (27, 'Data Cleaning', 'data-cleaning', 'Data and Analytics', 'Fixing missing, duplicate and inconsistent data.'),
  (28, 'Mathematics for ML', 'maths-for-ml', 'Machine Learning', 'Linear algebra, probability and calculus used in machine learning.'),
  (29, 'Machine Learning Basics', 'ml-basics', 'Machine Learning', 'Supervised and unsupervised learning and the typical workflow.'),
  (30, 'Scikit-learn', 'scikit-learn', 'Machine Learning', 'Python library for classic machine learning models.'),
  (31, 'Model Evaluation', 'model-evaluation', 'Machine Learning', 'Metrics, validation and avoiding overfitting.'),
  (32, 'Deep Learning Basics', 'deep-learning-basics', 'Machine Learning', 'Neural networks and how they are trained.'),
  (33, 'Communication', 'communication', 'Professional', 'Explaining ideas clearly in writing and speech.'),
  (34, 'CI/CD Pipelines', 'ci-cd-pipelines', 'Tools and DevOps', 'Automating builds, tests and deployments with GitHub Actions or Jenkins.'),
  (35, 'Kubernetes Basics', 'kubernetes-basics', 'Tools and DevOps', 'Orchestrating containers, pods, services and rolling deployments.'),
  (36, 'Infrastructure as Code', 'infrastructure-as-code', 'Tools and DevOps', 'Provisioning servers and networks declaratively with tools like Terraform.'),
  (37, 'Monitoring and Logging', 'monitoring-logging', 'Tools and DevOps', 'Tracking application metrics, logs and alerts for reliability.'),
  (38, 'Cloud Fundamentals', 'cloud-fundamentals', 'Cloud and Security', 'Core cloud compute, storage, IAM permissions and virtual networking.'),
  (39, 'Cloud Architecture', 'cloud-architecture', 'Cloud and Security', 'Designing scalable, fault-tolerant and cost-aware multi-region systems.'),
  (40, 'Network Security', 'network-security', 'Cloud and Security', 'Firewalls, TLS encryption, DNS, VPNs and securing network traffic.'),
  (41, 'Vulnerability Assessment', 'vulnerability-assessment', 'Cloud and Security', 'Scanning systems, analysing CVEs and prioritising security remediation.'),
  (42, 'Incident Response', 'incident-response', 'Cloud and Security', 'Detecting, containing, investigating and recovering from security incidents.'),
  (43, 'React Native', 'react-native', 'Mobile and Design', 'Building cross-platform iOS and Android apps with React and JavaScript.'),
  (44, 'Mobile UI and Navigation', 'mobile-ui-navigation', 'Mobile and Design', 'Screen navigation stacks, gestures, offline storage and mobile layouts.'),
  (45, 'UI/UX Design Principles', 'ui-ux-principles', 'Mobile and Design', 'User flows, visual hierarchy, typography, spacing and usability heuristics.'),
  (46, 'Wireframing and Prototyping', 'wireframing-prototyping', 'Mobile and Design', 'Creating low-fidelity wireframes, interactive prototypes and design systems.'),
  (47, 'Web Accessibility', 'web-accessibility', 'Web Frontend', 'WCAG standards, ARIA attributes, keyboard navigation and screen-reader support.'),
  (48, 'End-to-End Testing', 'e2e-testing', 'Testing and QA', 'Automating browser user flows with Playwright or Cypress.'),
  (49, 'API Testing', 'api-testing', 'Testing and QA', 'Verifying HTTP endpoints, payloads, status codes and contracts automatically.'),
  (50, 'Test Strategy and QA', 'test-strategy-qa', 'Testing and QA', 'Test plans, bug life cycles, regression suites and quality metrics.');

-- Career requirements: (career_id, skill_id, required_level, importance) -------

-- Python Developer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (1, 1, 4, 3),  -- Python: level 4, importance 3
  (1, 21, 3, 3),  -- Object-Oriented Programming: level 3, importance 3
  (1, 19, 3, 3),  -- Data Structures: level 3, importance 3
  (1, 20, 3, 2),  -- Algorithms: level 3, importance 2
  (1, 12, 3, 2),  -- SQL: level 3, importance 2
  (1, 15, 3, 2),  -- Git and GitHub: level 3, importance 2
  (1, 10, 3, 2),  -- REST APIs: level 3, importance 2
  (1, 18, 3, 2),  -- Testing and Debugging: level 3, importance 2
  (1, 16, 2, 1),  -- Linux Basics: level 2, importance 1
  (1, 22, 3, 3);  -- Problem Solving: level 3, importance 3

-- Full-Stack Developer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (2, 4, 4, 2),  -- HTML: level 4, importance 2
  (2, 5, 3, 2),  -- CSS: level 3, importance 2
  (2, 2, 4, 3),  -- JavaScript: level 4, importance 3
  (2, 6, 3, 3),  -- React: level 3, importance 3
  (2, 8, 3, 3),  -- Node.js: level 3, importance 3
  (2, 9, 3, 2),  -- Express.js: level 3, importance 2
  (2, 10, 3, 3),  -- REST APIs: level 3, importance 3
  (2, 12, 3, 3),  -- SQL: level 3, importance 3
  (2, 15, 3, 2),  -- Git and GitHub: level 3, importance 2
  (2, 11, 3, 2),  -- Authentication and Security: level 3, importance 2
  (2, 18, 2, 2),  -- Testing and Debugging: level 2, importance 2
  (2, 22, 3, 2);  -- Problem Solving: level 3, importance 2

-- Frontend Developer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (3, 4, 4, 3),  -- HTML: level 4, importance 3
  (3, 5, 4, 3),  -- CSS: level 4, importance 3
  (3, 2, 4, 3),  -- JavaScript: level 4, importance 3
  (3, 6, 3, 3),  -- React: level 3, importance 3
  (3, 3, 2, 1),  -- TypeScript: level 2, importance 1
  (3, 7, 3, 2),  -- Responsive Design: level 3, importance 2
  (3, 15, 3, 2),  -- Git and GitHub: level 3, importance 2
  (3, 10, 3, 2),  -- REST APIs: level 3, importance 2
  (3, 18, 2, 2),  -- Testing and Debugging: level 2, importance 2
  (3, 33, 2, 1);  -- Communication: level 2, importance 1

-- Backend Developer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (4, 2, 3, 2),  -- JavaScript: level 3, importance 2
  (4, 8, 4, 3),  -- Node.js: level 4, importance 3
  (4, 9, 3, 3),  -- Express.js: level 3, importance 3
  (4, 10, 4, 3),  -- REST APIs: level 4, importance 3
  (4, 12, 4, 3),  -- SQL: level 4, importance 3
  (4, 13, 3, 2),  -- MySQL: level 3, importance 2
  (4, 14, 3, 3),  -- Database Design: level 3, importance 3
  (4, 11, 3, 3),  -- Authentication and Security: level 3, importance 3
  (4, 15, 3, 2),  -- Git and GitHub: level 3, importance 2
  (4, 17, 2, 1),  -- Docker Basics: level 2, importance 1
  (4, 16, 2, 1),  -- Linux Basics: level 2, importance 1
  (4, 18, 3, 2);  -- Testing and Debugging: level 3, importance 2

-- Data Analyst
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (5, 12, 4, 3),  -- SQL: level 4, importance 3
  (5, 24, 4, 3),  -- Excel: level 4, importance 3
  (5, 23, 3, 3),  -- Statistics: level 3, importance 3
  (5, 27, 3, 3),  -- Data Cleaning: level 3, importance 3
  (5, 26, 4, 3),  -- Data Visualization: level 4, importance 3
  (5, 25, 3, 2),  -- Pandas and NumPy: level 3, importance 2
  (5, 1, 3, 2),  -- Python: level 3, importance 2
  (5, 33, 3, 2),  -- Communication: level 3, importance 2
  (5, 22, 3, 2);  -- Problem Solving: level 3, importance 2

-- AI/ML Engineer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (6, 1, 4, 3),  -- Python: level 4, importance 3
  (6, 28, 3, 3),  -- Mathematics for ML: level 3, importance 3
  (6, 23, 3, 2),  -- Statistics: level 3, importance 2
  (6, 25, 4, 3),  -- Pandas and NumPy: level 4, importance 3
  (6, 29, 4, 3),  -- Machine Learning Basics: level 4, importance 3
  (6, 30, 3, 3),  -- Scikit-learn: level 3, importance 3
  (6, 31, 3, 2),  -- Model Evaluation: level 3, importance 2
  (6, 32, 3, 2),  -- Deep Learning Basics: level 3, importance 2
  (6, 19, 3, 1),  -- Data Structures: level 3, importance 1
  (6, 15, 2, 1),  -- Git and GitHub: level 2, importance 1
  (6, 22, 3, 2);  -- Problem Solving: level 3, importance 2

-- DevOps Engineer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (7, 16, 4, 3),  -- Linux Basics
  (7, 15, 4, 3),  -- Git and GitHub
  (7, 17, 4, 3),  -- Docker Basics
  (7, 34, 4, 3),  -- CI/CD Pipelines
  (7, 35, 3, 3),  -- Kubernetes Basics
  (7, 36, 3, 2),  -- Infrastructure as Code
  (7, 37, 3, 2),  -- Monitoring and Logging
  (7, 38, 3, 3),  -- Cloud Fundamentals
  (7, 1, 3, 2),   -- Python
  (7, 40, 2, 1);  -- Network Security

-- Cybersecurity Analyst
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (8, 40, 4, 3),  -- Network Security
  (8, 41, 4, 3),  -- Vulnerability Assessment
  (8, 42, 3, 3),  -- Incident Response
  (8, 11, 4, 3),  -- Authentication and Security
  (8, 16, 3, 3),  -- Linux Basics
  (8, 38, 3, 2),  -- Cloud Fundamentals
  (8, 37, 3, 2),  -- Monitoring and Logging
  (8, 1, 2, 2),   -- Python
  (8, 33, 3, 2);  -- Communication

-- Cloud Architect
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (9, 38, 4, 3),  -- Cloud Fundamentals
  (9, 39, 4, 3),  -- Cloud Architecture
  (9, 36, 4, 3),  -- Infrastructure as Code
  (9, 40, 3, 3),  -- Network Security
  (9, 17, 3, 2),  -- Docker Basics
  (9, 35, 3, 2),  -- Kubernetes Basics
  (9, 14, 3, 2),  -- Database Design
  (9, 37, 3, 2),  -- Monitoring and Logging
  (9, 16, 3, 2),  -- Linux Basics
  (9, 33, 3, 2);  -- Communication

-- Mobile App Developer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (10, 2, 4, 3),  -- JavaScript
  (10, 3, 3, 2),  -- TypeScript
  (10, 6, 3, 2),  -- React
  (10, 43, 4, 3), -- React Native
  (10, 44, 4, 3), -- Mobile UI and Navigation
  (10, 10, 3, 3), -- REST APIs
  (10, 45, 3, 2), -- UI/UX Design Principles
  (10, 15, 3, 2), -- Git and GitHub
  (10, 18, 3, 2); -- Testing and Debugging

-- UI/UX Engineer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (11, 45, 4, 3), -- UI/UX Design Principles
  (11, 46, 4, 3), -- Wireframing and Prototyping
  (11, 47, 4, 3), -- Web Accessibility
  (11, 4, 4, 3),  -- HTML
  (11, 5, 4, 3),  -- CSS
  (11, 7, 4, 3),  -- Responsive Design
  (11, 2, 3, 2),  -- JavaScript
  (11, 6, 3, 2),  -- React
  (11, 33, 3, 2); -- Communication

-- QA Automation Engineer
INSERT INTO career_skills (career_id, skill_id, required_level, importance) VALUES
  (12, 18, 4, 3), -- Testing and Debugging
  (12, 48, 4, 3), -- End-to-End Testing
  (12, 49, 4, 3), -- API Testing
  (12, 50, 4, 3), -- Test Strategy and QA
  (12, 2, 3, 2),  -- JavaScript
  (12, 1, 3, 2),  -- Python
  (12, 34, 3, 2), -- CI/CD Pipelines
  (12, 12, 3, 2), -- SQL
  (12, 15, 3, 2), -- Git and GitHub
  (12, 33, 3, 1); -- Communication
