// Core portfolio project database containing technical details for case studies.
export const personalInfo = {
  logo: "KA/",
  name: "Kavy",
  nameAccent: "Amrutiya",
  tag: "🚀 Available for Internships",
  title: "Software Engineer / Systems Builder",
  subTitle: "Specializing in Business Applications, AI Tools, and Enterprise Dashboards",
  desc: "B.Tech Computer Engineering student at CSPIT, CHARUSAT. Completed a Software Engineering internship at Clozion, contributing to production POS and Admin Portal systems.",
  stats: [
    { num: "5", label: "Enterprise Projects" },
    { num: "3", label: "IBM Professional Certs" },
    { num: "8+", label: "Known Languages" },
    { num: "1", label: "Enterprise Internship" }
  ],
  email: "kavy.amrutiya@gmail.com",
  phone: "+91 9173791888",
  github: "https://github.com/kavyamrutiya",
  linkedin: "https://linkedin.com/in/kavy-amrutiya-773493317",
  resumeUrl: "https://drive.google.com/file/d/19SYo_WIlE1OI5lz9A4DMM3WmszXeKf4I/view?usp=drive_link"
};

export const projectsData = [
  {
    id: "quikcart-pos",
    num: "01",
    title: "QuikCart POS & Backoffice",
    subtitle: "Enterprise POS & Analytical Admin Portal",
    desc: "Production-grade Point of Sale (POS) and Backoffice Reporting System developed during my internship at Clozion. Built stock forecasting algorithms, ASP.NET APIs, and optimized SQL procedures.",
    category: "Internship Project @ Clozion",
    link: "#", // Proprietary enterprise system
    demo: "#",
    stack: ["ASP.NET Core", "Angular", "SQL Server", "REST APIs", "C#", "TypeScript", "Azure DevOps"],
    metrics: ["Stock forecasting module", "Optimized stored procedures", "Loyalty metrics dashboards"],
    theme: {
      accent: "#4F46E5", // Slate Indigo
      bgLight: "#EEF2FF",
      bgDark: "#1E1B4B",
      border: "rgba(79, 70, 229, 0.2)"
    },
    details: {
      isInternship: true,
      company: "Clozion",
      overview: "QuikCart POS & Backoffice is an enterprise-grade retail suite. The system consists of two primary applications: a high-throughput Point of Sale (POS) client used by check-out staff, and a Backoffice Admin Portal used by management for store operations, product stock auditing, customer loyalty campaigns, and sales reports.",
      problem: "The previous retail system suffered from severe performance lags during high-traffic checkout times. Running sales or customer demographic reports locked tables in SQL Server, causing POS terminals to freeze. Additionally, store managers lacked automated stock predictions, relying on manual counts that resulted in high waste rates and frequent stockouts.",
      existingSystemLimitations: [
        "1. Blocked POS Terminals: Large reporting queries locked the transaction tables, halting sales operations.",
        "2. Manual Stock Planning: Ordering daily stock was based on employee intuition rather than quantitative patterns.",
        "3. Missing Customer Insights: Staff had no central interface to search customer buying histories or track loyalty loyalty levels."
      ],
      requirements: [
        "Develop an automated Stock Forecasting algorithm predicting daily item requirements.",
        "Build secure ASP.NET Core REST API endpoints mapping to backoffice reports.",
        "Write locked-loop SQL Server stored procedures resolving in under 500ms.",
        "Enhance checkout modules (discounts, transaction lookups, stock pre-scans) for faster checkouts."
      ],
      solutionDesign: "We designed a multi-tier service architecture. The database runs SQL Server with Read-Committed Snapshot Isolation (RCSI) enabled to prevent lockups. The backend runs ASP.NET Core APIs using repository patterns, and the frontend applications are built with Angular, separating admin configurations from POS checkout views.",
      architecture: [
        "1. Presentation Layer: Angular Single Page Applications (SPA) for both POS and Backoffice.",
        "2. API Gateway: Secure ASP.NET Core REST controllers executing role-based authorization.",
        "3. Business Logic: Service layers handling forecast models and loyalty tier changes.",
        "4. Persistent Layer: SQL Server instance executing stored procedures and indexing mappings."
      ],
      databaseDesign: {
        engine: "Microsoft SQL Server",
        schema: `
-- Table: Customers
CREATE TABLE Customers (
    CustomerID INT IDENTITY(1,1) PRIMARY KEY,
    CustomerCode VARCHAR(50) UNIQUE NOT NULL,
    Name VARCHAR(100) NOT NULL,
    Mobile VARCHAR(20) NOT NULL,
    TotalSpend DECIMAL(18,2) DEFAULT 0.00,
    LoyaltyPoints INT DEFAULT 0,
    CreatedDate DATETIME DEFAULT GETDATE()
);

-- Table: StockForecasts
CREATE TABLE StockForecasts (
    ForecastID INT IDENTITY(1,1) PRIMARY KEY,
    ProductID INT NOT NULL,
    PredictedDemand INT NOT NULL,
    SafetyStock INT NOT NULL,
    ForecastDate DATE NOT NULL,
    CreatedBy INT,
    FOREIGN KEY(ProductID) REFERENCES Products(ProductID)
);`
      },
      apiDesign: {
        protocol: "ASP.NET Core REST Web APIs (C# / Entity Framework)",
        endpoints: [
          {
            route: "GET /api/reports/loyalty-ranking",
            desc: "Fetch the Top-50 ranked loyal customers based on total spend, with filtering support.",
            request: "Query params: top=50&startDate=2026-01-01",
            response: `[
  {
    "customerID": 89,
    "code": "CUST-902",
    "name": "Kavy Amrutiya",
    "mobile": "9173791888",
    "totalSpend": 14250.50,
    "rank": 1
  }
]`
          },
          {
            route: "POST /api/forecast/generate-daily",
            desc: "Trigger the forecasting pipeline for a target date and return product requirements.",
            request: `{
  "forecastDate": "2026-07-12",
  "branchID": 4
}`,
            response: `{
  "forecastID": 105,
  "status": "Completed",
  "itemsForecasted": 142,
  "timeElapsedMs": 280
}`
          }
        ]
      },
      forecastingAlgorithm: "The Stock Forecasting module predicts daily production requirements using a seasonal-weighted moving average: F_t = (S_historical * W_day) * M_promo, where S_historical is the average sales of the target product on the matching day of the week over the past 6 weeks, W_day is a seasonal scaling weight, and M_promo is an active discount multiplier.",
      storedProcedureDesign: `
CREATE PROCEDURE GetCustomerLoyaltyRanking
    @TopCount INT,
    @MinSpend DECIMAL(18,2)
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT TOP (@TopCount)
        CustomerID,
        CustomerCode,
        Name,
        Mobile,
        TotalSpend,
        LoyaltyPoints,
        DENSE_RANK() OVER (ORDER BY TotalSpend DESC) as RankOrder
    FROM Customers WITH (NOLOCK)
    WHERE TotalSpend >= @MinSpend
    ORDER BY TotalSpend DESC;
END;`,
      adminPortalModules: [
        "1. Stock Forecasting: Graphical view showing predicted requirements vs safety stock targets.",
        "2. Customer Registration Report: Data grid with filtering, date range scopes, and Excel exports.",
        "3. Customer Loyalty Ranking: Displays Top-50 customers with filters to identify top promoters."
      ],
      posModules: [
        "1. Today's Stock (Preview): Displays active inventory counts before opening to help staff verify items.",
        "2. Transaction Module: Re-engineered search layouts to scan previous transaction logs by invoice or phone number.",
        "3. Discount Module: Adds validation layers checking active dates to prevent discount abuse."
      ],
      uiuxImprovements: "Streamlined search fields in POS and Backoffice grids, reducing input requirements and adding clear keyboard shortcut mappings to speed up operations.",
      challenges: "Running analytical reports locked tables in SQL Server, slowing down cashiers. We resolved this by optimizing stored procedures using Nolock hints, adding database indexes, and configuring Read-Committed Snapshot Isolation (RCSI).",
      performance: "Stored procedure runtimes decreased from 8.2 seconds to under 380ms. POS transaction lookups were cut to under 200ms.",
      testingValidation: "We used Azure DevOps pipelines to run test suites validating endpoint calculations under mock sales files.",
      screenshots: [
        "Customer Information Module",
        "Stock Forecasting Module",
        "Customer Registration Report",
        "Customer Loyalty Ranking Report",
        "Today's Stock (Preview)",
        "Transaction Module",
        "Discount Module"
      ],
      lessonsLearned: "Learned the importance of database tuning (indexes, locking levels) in enterprise systems. Developed skills working with team APIs, Git branches, and Agile deployment methods.",
      futureImprovements: "Migrate static forecasting to Python-trained ONNX models and introduce WebSocket triggers for instant cache updates."
    }
  },
  {
    id: "ai-excel-query",
    num: "02",
    title: "AI Excel Query System",
    subtitle: "Natural Language Analytics Engine",
    desc: "An AI-powered desktop and terminal agent that translates natural English questions into sandboxed, AST-validated Pandas queries using local LLMs.",
    category: "AI & Data Engineering",
    link: "https://github.com/kavyamrutiya/AI_Excel_Query_System",
    demo: "#",
    stack: ["Python", "Pandas", "Ollama", "Llama 3", "AST Parsing", "Subprocess Sandboxing"],
    metrics: ["~85% query success", "70% faster reports", "100% unsafe operations blocked"],
    theme: {
      accent: "#10B981", // Emerald
      bgLight: "#ECFDF5",
      bgDark: "#064E3B",
      border: "rgba(16, 185, 129, 0.2)"
    },
    details: {
      overview: "The AI Excel Query System is a developer tool and data utility that allows users to query Excel, CSV, and tabular data using standard spoken English. It utilizes a locally hosted Llama 3 model (via Ollama) to translate text queries into Python/Pandas data-wrangling code, executing it within a secure, custom-built validation sandbox.",
      problem: "Business analysts waste significant time waiting for developers to write SQL queries or custom Pandas scripts for basic data requests. Running LLM-generated code directly on local servers creates a major security threat—specifically Remote Code Execution (RCE) and filesystem breaches.",
      requirements: [
        "Translate arbitrary conversational English queries into correct Pandas syntax.",
        "Perform deep verification on generated Python code to reject unsafe calls before execution.",
        "Handle malformed/vague instructions and self-correct errors.",
        "Render final outputs as clean markdown tables and terminal graphs."
      ],
      research: "We analyzed common LLM code execution vulnerabilities. Traditional sandboxing (like dockerizing) adds container start overhead (1-2 seconds per query). Instead, we opted for local code execution guarded by Abstract Syntax Tree (AST) validation, parsing Python statements into abstract nodes and checking them against a strict safelist.",
      planning: "We designed a multi-step pipeline: Input Prompt ➔ Prompt Engineer Context (injecting DataFrame columns & types) ➔ Ollama Llama-3 Inference ➔ AST Validation ➔ Subprocess Runner ➔ JSON formatter ➔ UI console.",
      architecture: [
        "1. Prompt Builder: Reads Excel headers and schema metadata to construct an context-aware instruction.",
        "2. Inference Layer: Interacts with the Ollama local runner to receive clean Python code.",
        "3. AST Validator: Scans code nodes for import statements, file IO functions, sys calls, and custom built-ins, immediately aborting if unsafe nodes are present.",
        "4. Subprocess Sandboxing: Executes code in isolated contexts using restricted builtins, returning stdout and dataframe slices."
      ],
      uiuxDecisions: "We designed a clean terminal/dashboard visualization: tables are rendered in standard grid format with proper alignment. Input logs display the step-by-step pipeline execution, giving developers visibility into what code was generated, whether it passed AST validation, and execution latency.",
      databaseDesign: {
        engine: "SQLite (Query Logging & Metrics)",
        schema: `
-- Table: datasets
CREATE TABLE datasets (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    file_path TEXT NOT NULL,
    columns_json TEXT NOT NULL,
    row_count INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: query_logs
CREATE TABLE query_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dataset_id TEXT NOT NULL,
    user_prompt TEXT NOT NULL,
    generated_code TEXT NOT NULL,
    ast_status TEXT CHECK(ast_status IN ('PASSED', 'BLOCKED')) NOT NULL,
    execution_status TEXT CHECK(execution_status IN ('SUCCESS', 'ERROR')) NOT NULL,
    error_message TEXT,
    latency_ms INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(dataset_id) REFERENCES datasets(id)
);`
      },
      apiDesign: {
        protocol: "HTTP REST API (Python/Flask backend service)",
        endpoints: [
          {
            route: "POST /api/datasets/upload",
            desc: "Upload CSV/Excel file, parse schema, return dataset metadata.",
            request: "Multipart Form File",
            response: `{
  "dataset_id": "ds_89f0a2",
  "filename": "q2_sales.csv",
  "columns": ["Date", "Region", "Revenue", "UnitsSold"],
  "rows": 1250
}`
          },
          {
            route: "POST /api/query/execute",
            desc: "Translate and execute natural language query on a dataset.",
            request: `{
  "dataset_id": "ds_89f0a2",
  "prompt": "What was the total revenue in the North region?"
}`,
            response: `{
  "status": "success",
  "code": "df[df['Region'] == 'North']['Revenue'].sum()",
  "result_preview": "Total Revenue (North): $245,600",
  "execution_time_ms": 320
}`
          }
        ]
      },
      implementation: "Built using Python 3.10 and the native `ast` library. The engine wraps execution inside an isolated scope using `eval()` and `exec()`, replacing the global `__builtins__` namespace with a restricted set of arithmetic and dataframe operations. We integrated standard logging streams to output audit checks.",
      challenges: "Vague prompts (e.g., 'show best sales') caused Llama 3 to write syntax-invalid code. We implemented a self-healing error traceback handler: if execution throws an exception, the script intercepts it and submits the error stack back to Llama 3 with a request to self-correct. The system automatically heals up to 3 times before returning an error.",
      tradeOffs: "We traded off Docker isolation for AST parsing. Docker containers provide 100% isolation but take ~1.2s to start. AST parsing executes in <2ms and allows high throughput, but relies entirely on the accuracy of our syntax validator safelist.",
      performance: "Optimized Ollama context sizes to 2048 tokens to keep response latency below 500ms. AST verification executes in under 1ms.",
      results: "Achieved ~85% success on natural language queries, reduced analytics pipeline turnaround by 70% during testing, and blocked 100% of tested code injection attempts.",
      lessonsLearned: "System stability is heavily dependent on LLM output formatting. Adding strict system instruction templates and schema declarations reduces code output variance by 90%.",
      futureImprovements: "Migrate to a browser-based React UI featuring automated visual chart selections (using Chart.js) and vector embeddings for semantic data dictionary search."
    }
  },
  {
    id: "unicollab",
    num: "03",
    title: "UniCollab",
    subtitle: "University Collaboration Hub",
    desc: "A full-stack collaborative platform linking university students and professors through skills-based matchmaking and project pipelines.",
    category: "Full-Stack Web App",
    link: "https://github.com/kavy-amrutiya/UniTeam",
    demo: "#",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT Auth", "Tailwind CSS"],
    metrics: ["15+ REST APIs", "5 search filters", "200+ profiles matched"],
    theme: {
      accent: "#2563EB", // Cobalt Blue
      bgLight: "#EFF6FF",
      bgDark: "#1E3A8A",
      border: "rgba(37, 99, 235, 0.2)"
    },
    details: {
      overview: "UniCollab is a web application designed to connect university students with peers for projects, and with professors for research assistant vacancies. It features robust user authentication, dashboard pipelines, dynamic project indexing, and automated matchmaking filters.",
      problem: "University project groups are typically formed via close friendship groups, causing isolation for talented students. Professors lack an organized way to recruit assistants, resulting in mismatched student qualifications and slow hiring.",
      requirements: [
        "Secure registration and JWT-based session authorization for multiple roles (Student, Faculty, Admin).",
        "Comprehensive user profile tracking including skill tags, CGPA, and project history.",
        "Dynamic search engine allowing users to filter by tags, roles, and project status.",
        "Application workflow enabling students to request entry, and faculty to review and accept them."
      ],
      research: "We analyzed team formation behaviors in charusat university. Feedback showed students wanted skill-based matching rather than random selection, and professors wanted validation metrics like CGPA and previous project histories before approving candidates.",
      planning: "We mapped out a standard relational database structure in PostgreSQL to ensure integrity (cascading deletes, foreign key indexing), and built the React frontend using modular, structured components.",
      architecture: [
        "1. Frontend Client: React SPA styling elements using Tailwind CSS.",
        "2. Auth: HTTP header JWT token distribution with client-side context hooks.",
        "3. Backend: Express.js REST APIs with structured controllers and routers.",
        "4. Database Layer: PostgreSQL instance handling user, project, and application records."
      ],
      uiuxDecisions: "We designed a dashboard layout with left-hand vertical tabs, a responsive content grid, and clear color cues for application statuses: 'Pending' is amber, 'Approved' is green, 'Rejected' is gray.",
      databaseDesign: {
        engine: "PostgreSQL",
        schema: `
-- Table: users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('Student', 'Faculty', 'Admin')) NOT NULL,
    cgpa NUMERIC(4,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: projects
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    creator_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    required_skills TEXT[] NOT NULL,
    status VARCHAR(20) DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: applications
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
    applicant_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
      },
      apiDesign: {
        protocol: "JSON-based HTTP REST endpoints",
        endpoints: [
          {
            route: "POST /api/auth/login",
            desc: "Authenticate user and return JWT access token.",
            request: `{
  "email": "student@charusat.edu.in",
  "password": "hashed_password"
}`,
            response: `{
  "token": "eyJhbGciOiJIUzI1Ni...",
  "user": { "id": 12, "name": "Kavy", "role": "Student" }
}`
          },
          {
            route: "GET /api/projects/match",
            desc: "Fetch projects whose required skills overlap with the user's skills.",
            request: "Headers: Authorization Bearer <token>",
            response: `[
  {
    "id": 4,
    "title": "LLM Security Evaluator",
    "required_skills": ["Python", "Ollama"],
    "creator_name": "Dr. Patel"
  }
]`
          }
        ]
      },
      implementation: "Written in ES6 Node.js. Database connections are managed via a node-postgres (pg) pool. Authentication is verified through middleware that parses the JWT token, extracts user roles, and checks resource authorization limits.",
      challenges: "Performing skill-matching queries was highly resource-intensive when database sizes grew. We replaced generic table scanning with PostgreSQL array indexes (`gin(required_skills)`) to achieve faster query lookup times.",
      tradeOffs: "We chose JWT session authorization over server-side sessions. JWTs are stateless and allow our API server to remain lightweight, but they prevent instant token revocation unless we implement complex blocklist tracking.",
      performance: "DB queries load in under 30ms. Core bundle sizes are kept small through lazy-loading React routes.",
      results: "Delivered 15 REST endpoints, supported over 200 matchmaking profiles in testing, and achieved minimal response delays.",
      lessonsLearned: "Configuring strong SQL foreign keys and cascade rules on the database layer prevents orphaned applications when users or projects are deleted.",
      futureImprovements: "Set up WebSockets (socket.io) to support instant messaging among matched group members."
    }
  },
  {
    id: "smshub",
    num: "04",
    title: "SMSHub",
    subtitle: "Campaign Management Dashboard",
    desc: "An enterprise notification panel supporting bulk Excel uploads, queuing, and parallel Twilio API routing.",
    category: "Enterprise Systems",
    link: "https://github.com/kavyamrutiya/SMS_Hub",
    demo: "#",
    stack: ["React.js", "Node.js", "Express.js", "MSSQL", "Twilio API", "Tailwind CSS"],
    metrics: ["5 branches supported", "Live refresh monitoring", "15k+ daily messages"],
    theme: {
      accent: "#E11D48", // Crimson Rose
      bgLight: "#FFE4E6",
      bgDark: "#881337",
      border: "rgba(225, 29, 72, 0.2)"
    },
    details: {
      overview: "SMSHub is a multi-branch communications dashboard that distributes bulk text notifications. Users upload an Excel file containing recipient phone lists and template parameters, which are dispatched asynchronously.",
      problem: "Sending bulk messages directly via APIs causes network timeouts, API rate-limiting blocks, and high delivery failure rates due to lack of queue scheduling.",
      requirements: [
        "Support bulk Excel uploads containing customer contacts.",
        "Implement a task worker queue to distribute outgoing SMS loads without rate-limiting blocks.",
        "Provide live status dashboards showing campaign dispatch progress.",
        "Secure credential configuration for multiple branch endpoints."
      ],
      research: "We analyzed Twilio rate limits. A single standard phone line handles 1 message per second. To dispatch 15,000 daily messages, we built a worker pool that cycles across multiple Twilio credentials in parallel.",
      planning: "We designed a persistent queue system in MSSQL, allowing failed message attempts to automatically retry without breaking execution flows.",
      architecture: [
        "1. Admin Dashboard: Upload panel and real-time status grids.",
        "2. Scheduler Daemon: Scans database queue and allocates worker processes.",
        "3. Twilio Handler: Formats messages and manages API connections.",
        "4. Client Polling: React frontend fetches progress levels."
      ],
      uiuxDecisions: "We built dynamic progress bars and status displays showing: Queued, Processing, Sent, Failed, and retry metrics in real time.",
      databaseDesign: {
        engine: "Microsoft SQL Server",
        schema: `
-- Table: branches
CREATE TABLE branches (
    branch_id INT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    twilio_sid VARCHAR(255) NOT NULL,
    twilio_token VARCHAR(255) NOT NULL,
    sending_phone VARCHAR(20) NOT NULL
);

-- Table: sms_campaigns
CREATE TABLE sms_campaigns (
    campaign_id INT IDENTITY(1,1) PRIMARY KEY,
    branch_id INT FOREIGN KEY REFERENCES branches(branch_id),
    title VARCHAR(150) NOT NULL,
    total_records INT NOT NULL,
    status VARCHAR(50) DEFAULT 'Queued',
    created_at DATETIME DEFAULT GETDATE()
);

-- Table: sms_queue
CREATE TABLE sms_queue (
    message_id INT IDENTITY(1,1) PRIMARY KEY,
    campaign_id INT FOREIGN KEY REFERENCES sms_campaigns(campaign_id),
    recipient_phone VARCHAR(20) NOT NULL,
    message_body TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Sending', 'Sent', 'Failed')),
    retry_count INT DEFAULT 0,
    error_log VARCHAR(500)
);`
      },
      apiDesign: {
        protocol: "HTTP API with JSON outputs",
        endpoints: [
          {
            route: "POST /api/sms/upload-campaign",
            desc: "Accept campaign detail and Excel workbook containing target contacts.",
            request: "Multipart Form: file, branch_id, title",
            response: `{
  "campaign_id": 42,
  "records_queued": 1450,
  "status": "Queued"
}`
          },
          {
            route: "GET /api/sms/campaign/:id/progress",
            desc: "Fetch live dispatch progress indicators.",
            request: "Query params: id=42",
            response: `{
  "campaign_id": 42,
  "total": 1450,
  "sent": 920,
  "failed": 12,
  "pending": 518,
  "progress_percentage": 63.4
}`
          }
        ]
      },
      implementation: "Written in Node.js with the `mssql` client. Campaigns are chunked into smaller transaction batches of 100 rows, avoiding lock conflicts on database tables.",
      challenges: "Real-time UI status updates locked the SQL transaction logs under high volumes. We solved this by buffering status updates in memory and writing updates to the database in batches every 5 seconds.",
      tradeOffs: "We chose HTTP long-polling every 10 seconds for UI progress instead of WebSockets. Polling was simpler to configure with the retail branch VPN constraints, although it adds minor network traffic.",
      performance: "Successfully queues 10,000 numbers in 1.8 seconds. Pushes messages at maximum Twilio pipeline speeds.",
      results: "Maintained daily bulk shipments of over 15,000 text messages with detailed status tracking.",
      lessonsLearned: "Splitting bulk inserts into smaller transactions prevents database lockups and keeps endpoints responsive.",
      futureImprovements: "Move to WebSockets for real-time delivery callbacks and incorporate MMS media distributions."
    }
  }
];

export const educationData = [
  {
    year: "2024 – 2026",
    role: "B.Tech in Computer Engineering",
    org: "CSPIT, CHARUSAT · Changa, Gujarat",
    detail: "Current SGPA: <strong>7.75</strong>. Focused on AI/ML applications, full-stack development, DBMS, Operating Systems, DSA, and OOP. Actively building production-grade projects alongside academics.",
    badge: "Currently Enrolled",
  },
  {
    year: "2024",
    role: "12th Standard — Science Stream",
    org: "Ultra Vision Academy · GSHSEB",
    detail: "Scored <strong>75%</strong>. Strong foundation in Physics, Chemistry, and Mathematics.",
  },
  {
    year: "2022",
    role: "10th Standard",
    org: "Ultra Vision Academy · GSEB",
    detail: "Scored <strong>91.62%</strong> — demonstrating academic excellence from an early stage.",
  },
];

export const certificationsData = [
  {
    icon: "📊",
    name: "Data Analysis with Python",
    issuer: "IBM / Coursera",
    date: "Mar 2026 · U8BWHQCLG03S",
    link: "https://coursera.org/verify/U8BWHQCLG03S",
  },
  {
    icon: "⚙️",
    name: "Back-End Apps with Node.js & Express",
    issuer: "IBM / Coursera",
    date: "Mar 2026 · PZ8YG5F9148Y",
    link: "https://coursera.org/verify/PZ8YG5F9148Y",
  },
  {
    icon: "🟨",
    name: "JavaScript Programming Essentials",
    issuer: "IBM / Coursera",
    date: "Mar 2026 · PNA0FGQ8QFK8",
    link: "https://coursera.org/verify/PNA0FGQ8QFK8",
  },
];

export const skillsData = [
  {
    category: "AI & Data Engineering",
    items: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib", "Ollama", "Llama 3", "AST Safety Validation"]
  },
  {
    category: "Languages & Computer Science",
    items: ["C++", "Java", "C#", "Data Structures & Algorithms", "Object-Oriented Programming (OOP)", "Operating Systems (OS)", "Database Management Systems (DBMS)"]
  },
  {
    category: "Full Stack & Web UI",
    items: ["React.js", "Node.js", "Express.js", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5 & CSS3"]
  },
  {
    category: "Databases & Operations",
    items: ["PostgreSQL", "MySQL", "MSSQL", "MongoDB", "Oracle SQL", "Git / GitHub", "Linux / Ubuntu Server", "Twilio Messaging API"]
  }
];
