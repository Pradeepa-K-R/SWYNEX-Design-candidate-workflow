

**Live demo:** [Open Candidate Workflow](https://pradeepa-kr-project-demos.movingtarragon128.chatgpt.site/candidate-workflow/index.html)

Demo uses the supplied simulated 24-record dataset; changes reset on reload.
# Recruitment Portal – Candidate Workflow Management

## Project Overview

This project was developed as part of Task 1 of the
Full Stack Developer Internship at SWYNEX Technologies.

The project demonstrates a simulated recruitment portal
that manages candidate application workflows, validates
status transitions, and implements simulated role-based
permission checks using the supplied practice dataset.

## Internship Details

- Organization: SWYNEX Technologies
- Domain: Full Stack Development
- Task 1: Design Candidate Workflow
- Project: Recruitment Portal (Simulated)
- Developed by: Pradeepa K R

## Objectives

- Design a structured candidate application workflow.
- Implement application status transitions.
- Simulate role-based access permissions.
- Validate user inputs and application records.
- Demonstrate functionality using supplied data.
- Document design decisions and limitations.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSV
- JSON
- Markdown
- Visual Studio Code
- Live Server

## Key Features

- Responsive user interface
- Candidate workflow visualization
- Dynamic application records table
- CSV dataset integration
- Application ID validation
- Simulated role-based permission checks
- Application status management
- Success and error messages
- Validation evidence and documentation

## Application Workflow

### Application State Transition

```mermaid
graph LR
    A["Open"] -->|Candidate| B["Pending"]
    B -->|Authorized Recruiter| C["Closed"]
    D["Viewer"] --> E["Read-only Access"]
```

### Detailed Workflow

```mermaid
graph TD
    A([Start]) --> B["Load practice dataset"]
    B --> C["Create in-memory working copy"]
    C --> D["Enter Application ID, Role and New Status"]
    D --> E{"Valid Application ID?"}

    E -->|No| X["Display error - No changes"]
    E -->|Yes| F{"Role permission allowed?"}

    F -->|No| X
    F -->|Yes| G{"Valid status transition?"}

    G -->|No| X
    G -->|Yes| H["Update application status"]

    H --> I["Display updated table"]
    I --> J["Display success message"]
    J --> K([End])
    X --> K
```

### Workflow Rules

- Candidate: Open to Pending.
- Recruiter: Pending to Closed.
- Recruiter must have an assigned reviewer role.
- Viewer: Read-only access.
- Closed applications cannot be reopened.
- Invalid transitions are rejected.
- Original input data remains unchanged.
- Updates are stored temporarily in browser memory.

For detailed documentation, see
[Workflow Design](docs/workflow.md).


## Role-Based Permissions

| Role | Permission |
|---|---|
| Candidate | Open to Pending |
| Recruiter | Pending to Closed, if assigned |
| Viewer | Read-only access |

All other status transitions are rejected.

## Project Structure

```text
recruitment-portal/
├── data/
│   ├── data-dictionary.csv
│   ├── mock-input.json
│   └── practice-data.csv
├── docs/
│   ├── learning-guide.pdf
│   ├── submission-checklist.pdf
│   ├── task-brief.pdf
│   ├── workflow.md
│   └── schema.json
├── screenshots/
│   └── Validation evidence (7 screenshots)
├── validation/
│   ├── validation-template.csv
│   └── validation-results.csv
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.
6. View the recruitment portal in the browser.

## How to Use

1. Enter an existing application ID.
2. Select an acting role.
3. Select the new application status.
4. Click Update Status.
5. View the success or error message.
6. Check the application records table.

## Validation Results

| Test ID | Test Scenario | Result |
|---|---|---|
| T01 | Valid candidate submission | PASS |
| T02 | Valid recruiter update | PASS |
| T03 | Missing application ID | PASS |
| T04 | Viewer permission violation | PASS |
| T05 | Invalid state transition | PASS |
| T06 | Application not found | PASS |
| T07 | Final table verification | PASS |

All seven planned checks passed, including six
response-message checks and final table verification.

Detailed results:
[Validation Results](validation/validation-results.csv)

## Screenshots

### Valid Candidate Submission

![Candidate Submission](screenshots/T01-valid-candidate-submission.png)

### Valid Recruiter Update

![Recruiter Update](screenshots/T02-valid-recruiter-update.png)

### Viewer Permission Validation

![Viewer Permission](screenshots/T04-viewer-permission.png)

### Invalid Status Transition

![Invalid Transition](screenshots/T05-invalid-transition.png)

### Final Application Records

![Final Verification](screenshots/T07-final-table-verification.png)

## Assumptions and Design Decisions

- The project uses supplied simulated application data.
- Open, Pending, and Closed are supported states.
- Candidate, Recruiter, and Viewer are simulated roles.
- Original dataset role values are preserved.
- Recruiter updates require an assigned recruiter role.
- Closed applications cannot be reopened.
- Original submission date placeholders are preserved.
- Application updates are performed on an in-memory copy.
- Original input files remain unchanged.

## Limitations

- This is a frontend-based simulation.
- Real authentication is not implemented.
- Role selection does not provide production security.
- Candidate ownership is not verified.
- Backend API and database integration are not implemented.
- Changes are reset when the page is refreshed.
- JSON Schema is provided for documentation purposes.
- Full schema validation and duplicate ID checks are
  not implemented.
- Validation covers the demonstrated test scenarios,
  not exhaustive application or security testing.

## Data Source

The application uses the practice dataset supplied
by SWYNEX Technologies for the internship task.

No external candidate datasets or real candidate
personal information were added.

## Additional Documentation

- [Workflow Design](docs/workflow.md)
- [Application Schema](docs/schema.json)
- [Validation Results](validation/validation-results.csv)

## Future Enhancements

- Backend API development
- Database integration
- Secure authentication and authorization
- Recruiter dashboard
- Persistent application status updates
- Application testing and deployment

## Conclusion

The project demonstrates a working candidate workflow
prototype with application status management, simulated
role permissions, input validation, and documented
validation evidence.

## Acknowledgement

SWYNEX Technologies for providing the internship
opportunity, task guidelines, and practice dataset.
