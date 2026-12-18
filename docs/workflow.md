
# Candidate Workflow Design

## 1. Project Overview

This project demonstrates a simulated recruitment portal
with candidate and recruiter workflows, application
state transitions, and role-based permission checks.

## 2. Application States

| State | Description |
|---|---|
| Open | Application is available for submission. |
| Pending | Application is awaiting recruiter review. |
| Closed | Application review is completed. |

## 3. Workflow Diagram

```mermaid
flowchart TD
    A[Open Application] -->|Candidate submits| B[Pending]
    B -->|Authorized recruiter reviews| C[Closed]
    D[Viewer] --> E[Read-only access]
```

## 4. Transition Permissions

| Acting Role | Current State | Next State | Permission |
|---|---|---|---|
| Candidate | Open | Pending | Allowed |
| Recruiter | Pending | Closed | Allowed if assigned |
| Viewer | Any | Any | Denied |
| Candidate | Open | Closed | Denied |
| Any role | Closed | Open | Denied |

All other status transitions are denied.

## 5. Candidate Workflow

1. Enter a valid application ID.
2. Select the Candidate acting role.
3. Select Pending as the new status.
4. Submit the status update.
5. View the updated application record.

## 6. Recruiter Workflow

1. Enter a valid application ID.
2. Select the Recruiter acting role.
3. Verify that the reviewer role is recruiter.
4. Change the application from Pending to Closed.
5. View the updated application record.

## 7. Input-to-Output Workflow

```mermaid
flowchart TD
    A[Original practice-data.csv] --> B[Load CSV]
    B --> C[Create in-memory working copy]
    C --> D[Display application records]
    D --> E[Receive status update request]
    E --> F{Valid input and permission?}
    F -->|Yes| G[Update working copy]
    F -->|No| H[Display error message]
    G --> I[Display updated table]
    G --> J[Display success message]
```

## 8. Assumptions and Design Decisions

- The supplied dataset represents fictional applications.
- Open, Pending, and Closed are the supported states.
- Candidate, Recruiter, and Viewer are simulated acting roles.
- The original role field is retained as supplied metadata.
- Candidate ownership is not verified in this prototype.
- Recruiter updates require reviewer_role to be recruiter.
- Viewer access is read-only.
- Closed is a terminal state.
- Original input files remain unchanged.
- Supplied submission date placeholders are preserved.

## 9. Limitations

- This is a frontend-based simulation.
- Real authentication is not implemented.
- Role selection simulates permissions, not actual security.
- Backend and database integration are not implemented.
- Changes are stored temporarily in browser memory.
- Refreshing the page restores the original dataset.
- Closed does not distinguish selection from rejection.
- Applications assigned to a viewer cannot be closed
  through the current workflow.

## 10. Validation

Seven validation checks were completed, covering
six response-message checks and final table verification.

Evidence is available in the screenshots folder.

Detailed results are recorded in
validation/validation-results.csv.
