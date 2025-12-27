# 🛠️ GearGuard — The Ultimate Maintenance Tracker

GearGuard is a modern **maintenance management system** designed to help organizations efficiently track their **equipment**, manage **maintenance teams**, and handle **repair & preventive maintenance requests** through an intuitive, workflow-driven interface.

Inspired by **Odoo-style enterprise modules**, GearGuard seamlessly connects **what is broken**, **who fixes it**, and **how the work progresses**.

---

## 🚀 Features Overview

### 🔩 Equipment Management
- Centralized registry for all company assets:
  - Machines, Vehicles, IT Equipment, etc.
- Track equipment by:
  - Department
  - Assigned Employee
  - Category
- Maintain critical metadata:
  - Serial number
  - Purchase date
  - Warranty information
  - Physical location
- Assign a **default maintenance team & technician**
- Smart **Maintenance button** on each equipment:
  - View all related requests
  - Badge shows open request count

---

### 👷 Maintenance Teams
- Create multiple specialized teams:
  - Mechanics
  - Electricians
  - IT Support
- Assign technicians to teams
- Workflow enforcement:
  - Only technicians from the assigned team can pick up requests

---

### 🧾 Maintenance Requests
Handle the full lifecycle of maintenance jobs.

**Request Types**
- **Corrective** — Unplanned breakdowns
- **Preventive** — Scheduled routine maintenance

**Key Capabilities**
- Auto-fill logic:
  - Selecting equipment automatically fetches:
    - Equipment category
    - Maintenance team
- Track:
  - Assigned technician
  - Scheduled date
  - Duration / hours spent
  - Priority
  - Status

---

## 🔄 Workflow

### 🔥 Breakdown (Corrective Maintenance)
1. Any user creates a request
2. Equipment selection auto-fills team & category
3. Request starts in **New**
4. Technician or manager assigns the task
5. Status moves to **In Progress**
6. Work completed → technician logs hours
7. Status moves to **Repaired**

---

### 🗓️ Routine Checkup (Preventive Maintenance)
1. Manager creates a Preventive request
2. Scheduled date is selected
3. Request appears in the **Calendar View**
4. Technician can plan work in advance

---

## 🧭 Kanban Board

The primary workspace for technicians.

**Stages**
- New
- In Progress
- Repaired
- Scrap

**UX Enhancements**
- Drag & drop between stages
- Technician avatar displayed on cards
- Overdue requests highlighted visually

---

## 📅 Calendar View
- Displays **Preventive Maintenance requests**
- Click any date to schedule new maintenance
- Improves planning and visibility

---

## 📊 Reports (Optional / Advanced)
- Pivot & graph views:
  - Requests per maintenance team
  - Requests per equipment category

---

## ⚙️ Smart Automation

### 🔘 Smart Buttons
- Equipment form includes a **Maintenance** button
- Shows only requests related to that equipment
- Badge displays number of open requests

### 🧨 Scrap Logic
- Moving a request to **Scrap**:
  - Marks equipment as non-usable
  - Logs the action
  - Removes equipment from active workflows

---

## 🧱 Tech Stack (Example)

- Frontend: React + TypeScript
- Styling: Tailwind CSS
- State Management: React Hooks
- Backend: Pluggable / Future-ready
- Architecture: Modular, Odoo-inspired

---

## 📦 Project Structure

```text
GearGuard/
├── public/
│   ├── favicon.png
│   └── og-image.png
├── src/
│   ├── components/
│   ├── modules/
│   │   ├── equipment/
│   │   ├── maintenance-team/
│   │   └── maintenance-request/
│   ├── views/
│   │   ├── kanban/
│   │   └── calendar/
│   └── main.tsx
├── index.html
└── README.md