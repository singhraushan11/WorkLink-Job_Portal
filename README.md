# 💼 WorkLink - Professional Job Portal

WorkLink is a modern, fast, and fully responsive **Job Portal Web Application** designed to seamlessly connect job seekers with employers and recruiters. Built with a clean user interface, it features category-based filtering, live location/skill searches, and a dual authentication workflow for candidates and employers.


## Key Features -

###  For Job Seekers
* **Smart Search Bar:** Search active jobs by title, key skills, or desired work location.
* **Category Filtering:** Browse listings across specialized domains including IT & Software, Marketing, Finance, Engineering, Healthcare, and Design.
* **Flexible Work Types:** Filter jobs by Fresher, Experienced, Remote / Work-From-Home, and Part-Time / Internships.
* **Interactive Job Cards:** Clean card UI displaying key job attributes such as Salary, Experience required, Company Logo, and Location with interactive hover effects.

###  For Employers / Recruiters
* **Post a Requirement Dashboard:** Recruiter-focused dashboard with a structured form to publish new job openings (Title, Company, Salary Range, Experience, Location, and Detailed Description).

###  Authentication System
* **Dual Login Workflow:** Supports Email (Password-based) and Mobile Number (OTP-based) login tabs.
* **Role-Based Registration:** Customized signup interface for both Candidates and Employers.
* **OAuth Interface:** Integrated Google Sign-In interface mock.


## 📁 Project Directory Structure

```text
WorkLink/
├── index.html              # Main Landing / Home Page
├── css/
│   ├── style.css           # Global layout, variables & component styles
│   └── auth.css            # Dedicated styles for Login and Register pages
├── js/
│   ├── data.js             # Mock database array containing job listings
│   └── script.js           # Search event handlers and dynamic DOM handling
├── auth/
│   ├── login.html          # Dual-tab Sign-in Page
│   └── register.html       # Candidate & Recruiter Signup Page
└── pages/
    ├── jobs.html           # Dynamic Jobs Listing & Filtering Page
    ├── post_job.html       # Recruiter Dashboard for posting new jobs
    ├── services.html       # Interview Prep & Career Guidance modules
    ├── contact.html        # Help desk & Customer Support query form
    ├── privacy.html        # Platform Privacy Policy
    └── terms.html          # Platform Terms & Conditions