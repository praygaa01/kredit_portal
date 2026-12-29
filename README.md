# Vehicle Credit Application Portal

A React prototype that turns a paper-based vehicle credit process into one digital workflow, from the customer's application to the release of funds. The interface is in Indonesian.

![Portal overview](images/overview.png)

## Workflow

```mermaid
flowchart LR
    A[Marketing submits application] --> B{Supervisor review}
    B -- Rejected --> C[Closed with a note]
    B -- Approved --> D[Back office creates contract and PO]
    D --> E[Digital signature]
    E --> F[Funds released]
```

## Views by role

| View | What the user can do |
|---|---|
| **Ringkasan** (Overview) | See application counts by status and the full list |
| **Marketing** | Enter customer, vehicle and loan data, and confirm required documents |
| **Atasan Marketing** (Supervisor) | Approve or reject an application, with a note |
| **Admin Backoffice** | Move approved applications through documents, signature and payment |

The form blocks submission until the main fields are filled in and all four documents are confirmed.

## Scope

This is a front-end prototype. It uses sample data held in memory, so changes reset when the page reloads. Login, file upload, document creation and digital signatures are simulated or not included.

## Run it

```bash
git clone https://github.com/praygaa01/kredit_portal.git
cd kredit_portal
npm install
npm run dev
```

**Tools:** React 18, Vite, Lucide icons
