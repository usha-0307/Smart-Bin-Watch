# Smart Bin Watch

Smart Waste Management Dashboard – Interactive Prototype

Build a single-page interactive web dashboard for our college Design Thinking project.

Project context

We are developing a Smart Dustbin for our college campus.

Primary users

Students

College staff

Visitors

Secondary users

Cleaning/housekeeping staff

Administration

Management

The physical Smart Dustbin is designed to:

Open its lid automatically using a motion sensor

Detect when it is becoming full/full

Compress waste

Provide connectivity for monitoring

Improve hygiene and convenience

Support better waste management on campus

The dashboard is specifically designed for cleaning/housekeeping staff.

The problem we are addressing is that cleaning staff may have to manually check multiple dustbins to determine which ones need attention. The proposed dashboard should help them monitor bin status, identify bins that are nearly full, and prioritize collection.

This is a prototype for a college Design Thinking project, not a production system. Use realistic simulated/sample data. Do not claim that the dashboard is connected to real sensors or real-time campus data.

Main goal

Create a dashboard that answers one question immediately:

"Which bins need my attention now, and which bins are likely to need attention soon?"

The dashboard should demonstrate how smart waste monitoring could help cleaning staff save time and improve collection efficiency.

Page structure

Create ONE polished dashboard page.

1. Header

At the top:

Smart Waste Management Dashboard

Subtitle:

Campus Smart Bin Monitoring & Collection Prioritization

On the right side show:

"Last updated: Just now"

A small green indicator with "System Online"

Do not add login/authentication.

2. Summary cards

Create four prominent summary cards:

Total Smart Bins

12

Subtitle:
"Across campus"

Normal

7

Green status indicator.

Subtitle:
"Operating normally"

Filling Soon

3

Yellow/amber status indicator.

Subtitle:
"Requires monitoring"

Action Required

2

Red status indicator.

Subtitle:
"Collection needed"

These numbers should update automatically if the user changes the simulated bin data.

3. Campus Bin Overview

Create a main section titled:

Campus Bin Overview

Show a simple visual representation of campus locations with smart bins.

Use these sample locations:

Library – Bin 01

Block A – Bin 02

Canteen – Bin 03

Food Court – Bin 04

Auditorium – Bin 05

Block B – Bin 06

Seminar Hall – Bin 07

Cafeteria – Bin 08

Sports Complex – Bin 09

Main Entrance – Bin 10

Block C – Bin 11

Student Lounge – Bin 12

Each bin should have a status:

Green = Normal

Yellow/amber = Filling Soon

Red = Action Required

A simple stylized campus layout/map is enough. It does NOT need to be a real geographical map.

Make each bin marker/card clickable.

4. Bin monitoring table/cards

Create a section titled:

Live Bin Monitoring

Display all 12 bins in a clean table or responsive cards.

Each bin should show:

Bin ID

Location

Current fill level

Crowd level

Usage level

Predicted time to full

Status

Collection priority

Example data:

BinLocationFillCrowdUsagePredicted FullStatusBin 01Library42%LowLow5 hrsNormalBin 02Block A55%MediumMedium3 hrsNormalBin 03Canteen78%HighHigh1 hrFilling SoonBin 04Food Court92%HighHigh20 minAction RequiredBin 05Auditorium48%LowLow4 hrsNormalBin 06Block B63%MediumMedium2 hrsNormalBin 07Seminar Hall81%MediumHigh50 minFilling SoonBin 08Cafeteria87%HighHigh35 minFilling SoonBin 09Sports Complex38%LowLow6 hrsNormalBin 10Main Entrance52%MediumMedium3 hrsNormalBin 11Block C74%MediumMedium1.5 hrsFilling SoonBin 12Student Lounge96%HighHigh10 minAction Required

Use realistic visual progress bars for fill levels.

5. Smart prediction section

Add a section titled:

Smart Fill Prediction

Explain briefly:

Prediction is based on simulated current fill level, historical usage pattern, and crowd level.

Do NOT describe this as a real AI model or real sensor data.

Show a simple visual/chart demonstrating that the system estimates when a bin is likely to become full.

For example:

Bin 04 – Food Court

Current fill:
92%

Crowd:
High

Usage:
High

Estimated time to full:
~20 minutes

Collection priority:
HIGH

Use a visually prominent warning card.

6. Priority Collection section

Create a prominent section titled:

Priority Collection

Show the bins that require attention first.

Order them by urgency:

1. Bin 12 – Student Lounge

96% full
Estimated full: ~10 min
Priority: HIGH

2. Bin 04 – Food Court

92% full
Estimated full: ~20 min
Priority: HIGH

3. Bin 08 – Cafeteria

87% full
Estimated full: ~35 min
Priority: MEDIUM

4. Bin 03 – Canteen

78% full
Estimated full: ~1 hr
Priority: MEDIUM

The purpose of this section is to help cleaning staff decide which bin to collect first.

7. Filters

Add interactive filters above the bin monitoring section:

All | Normal | Filling Soon | Action Required

When a filter is clicked, the displayed bins should update accordingly.

The summary counts should remain consistent with the underlying sample data.

8. Bin detail interaction

When the user clicks any bin, open a modal or expandable detail panel.

For example:

Bin 04 – Food Court

Current fill: 92%

Crowd level: High

Usage level: High

Predicted full: ~20 min

Status: Action Required

Collection priority: HIGH

Also show:

Why is this bin high priority?

"High current fill level combined with high usage and crowd activity indicates that the bin is likely to reach capacity soon."

Add a button:

Mark as Collected

When clicked:

Reset the bin fill level to a low value such as 10%

Change its status to Normal

Update the predicted time to full

Update the summary counts

Remove it from Priority Collection

This is a prototype simulation, so no backend is required.

9. Simulate Update feature

Add a small button near the top:

Simulate Sensor Update

When clicked, simulate a new set of sensor readings.

For example:

Increase the fill level of one or two bins

Update their status

Update predicted time to full

Update summary cards

Update the priority collection list

Update "Last updated"

This will allow us to demonstrate the concept during our Design Thinking presentation.

Do not use actual IoT hardware or external APIs.

10. Design requirements

Make the interface:

Modern

Clean

Professional

Easy to understand

Suitable for a college Smart Campus project

Responsive on laptop/desktop

Not overly futuristic

Not cluttered

Use a light dashboard interface with:

White/light cards

Dark readable text

Green for Normal

Amber/yellow for Filling Soon

Red for Action Required

Subtle borders and shadows

Rounded cards

Clear typography

The red/yellow/green status system should be immediately understandable.

Use icons where appropriate, but do not overload the interface with decorative elements.

Important prototype constraints

This is a Design Thinking prototype, not a production application.

Do NOT add:

Authentication

Login pages

Payment systems

Real IoT integrations

Real GPS

Complex backend

Real-time databases

External APIs

Complicated machine learning

Use local/sample data and client-side state to demonstrate the concept.

The dashboard should feel like a realistic prototype of what the final system could become.

Core concept to communicate

The dashboard should visually communicate this flow:

Smart Dustbin Sensors
↓
Current Fill Level + Usage Pattern + Crowd Level
↓
Smart Fill Prediction
↓
Bin Status
↓
Collection Priority
↓
Cleaning Staff Know Where to Go First

The final result should be a polished, interactive single-page Smart Waste Management Dashboard that we can demonstrate during our Design Thinking project presentation.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/33ce75a4-86f0-4711-bb1c-56a9ec46b522).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
