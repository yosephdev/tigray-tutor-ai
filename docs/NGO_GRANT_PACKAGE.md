# NGO Grant Package: Tigray Tutor AI

> **Organization:** Ternafit  
> **Project Title:** AI-Assisted Learning for Conflict-Affected Students in Tigray  
> **Target Deployment:** tutor.ternafit.org  

---

## Executive Summary

Tigray Tutor AI is an educational technology platform designed to provide personalized, AI-powered tutoring to students in Tigray—a region recovering from conflict where access to qualified teachers and educational resources remains critically limited.

The platform leverages Google's Gemini AI to deliver adaptive, conversational learning support in both English and Tigrinya, accessible via web browsers on low-bandwidth connections.

---

## Problem Statement

### Educational Context in Tigray

1. **Teacher Shortage**: The conflict in Tigray has displaced or lost thousands of teachers, leaving classrooms severely understaffed.

2. **Limited Resources**: Many students lack textbooks, qualified tutors, and access to quality education.

3. **Language Barriers**: Students often learn better in Tigrinya but resources are predominantly in English.

4. **Digital Divide**: While smartphone penetration is growing, reliable internet access remains inconsistent.

### The Gap We Address

Traditional ed-tech solutions fail in this context because they:
- Require high bandwidth (video streaming)
- Don't support Tigrinya
- Assume stable connectivity
- Need paid subscriptions

---

## Our Solution

### Core Platform Features

| Feature | Status | Description |
|---------|--------|-------------|
| AI Chat Tutor | ✅ Live | Conversational learning with Google Gemini |
| Bilingual Support | ✅ Live | English and Tigrinya (ትግርኛ) |
| PWA Offline | ✅ Live | Works without internet |
| Teacher Dashboard | 🔄 MVP | Upload lessons, view students |
| Admin Dashboard | 🔄 MVP | NGO oversight and reporting |
| Progress Tracking | 📋 Planned | Learning analytics |

### Technical Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    tutor.ternafit.org                   │
├─────────────────────────────────────────────────────────┤
│  Next.js 14 (App Router)                                │
│  ├── /chat          Student AI tutor interface          │
│  ├── /teacher/*     Teacher dashboard                   │
│  └── /admin/*       NGO admin panel                     │
├─────────────────────────────────────────────────────────┤
│  Firebase                                               │
│  ├── Authentication (email/password)                    │
│  ├── Firestore      (users, lessons, interactions)      │
│  └── Storage        (PDF lesson materials)              │
├─────────────────────────────────────────────────────────┤
│  Google Gemini AI                                       │
│  └── Gemini 1.5 Flash (cost-effective, fast)            │
└─────────────────────────────────────────────────────────┘
```

---

## Data Model (NGO-Safe Design)

### Privacy-First Approach

Our data model is designed with NGO reporting needs and student privacy in mind:

#### What We Store
- **Participation data**: How many students use the platform
- **Subject interests**: What topics students are learning
- **Interaction counts**: Engagement metrics
- **Teacher content**: Uploaded lesson materials

#### What We Do NOT Store
- ❌ Student grades or scores
- ❌ Assessment results
- ❌ Personal identifying information beyond email
- ❌ Location tracking

#### Soft Delete Policy
Users and content are **never permanently deleted**. Instead, we mark records as `isActive: false`. This preserves:
- Audit trails for grant reporting
- Data integrity for impact metrics
- Compliance with data retention requirements

### Firestore Collections

```typescript
// Users (students, teachers, admins)
users/{userId}
  - email, displayName, role
  - gradeLevel, preferredLanguage
  - isActive, createdAt, lastLoginAt

// Lessons (teacher-uploaded content)
lessons/{lessonId}
  - title, subject, gradeLevel
  - language ("en" | "ti")
  - uploadedBy (teacherId)
  - isActive

// Interactions (AI conversations)
interactions/{interactionId}
  - userId, lessonId
  - userMessage, aiResponse
  - subject, isFlagged
  - createdAt

// Feedback (teacher reviews)
feedback/{feedbackId}
  - interactionId, teacherId
  - rating, comment
  - isFlagged

// Progress (learning tracking)
progress/{progressId}
  - userId, lessonId
  - completionPercentage
  - lastAccessedAt
```

---

## Impact Metrics

### Measurable Outcomes

For grant reporting, we track:

| Metric | Collection Method | Frequency |
|--------|------------------|-----------|
| Total registered students | User count by role | Monthly |
| Active users (weekly/monthly) | Login timestamps | Weekly |
| Total AI tutoring sessions | Interaction count | Real-time |
| Subjects covered | Lesson metadata | Monthly |
| Teacher content uploads | Lesson count | Monthly |
| Languages served | User preferences | Quarterly |

### Sample Grant Report Data

```
Reporting Period: Q1 2025

Students Registered:     1,247
Active Students (MTD):     892
AI Sessions Delivered:  15,634
Lessons Available:         87
Subjects Covered:          10
  - Mathematics:        4,521 sessions
  - Physics:            2,103 sessions
  - Biology:            1,876 sessions
  - Tigrinya:           1,654 sessions
  - ...

Teachers Onboarded:        23
Content Pieces Uploaded:   87
```

---

## Budget Framework

### Technology Costs (Annual)

| Item | Cost | Notes |
|------|------|-------|
| Google Gemini API | $500-2,000 | Usage-based, Flash model |
| Firebase (Firestore + Storage) | $100-500 | Scales with users |
| Domain + Hosting | $50 | Vercel free tier eligible |
| **Total** | **$650-2,550** | Depends on scale |

### Human Resources

| Role | Commitment | Responsibility |
|------|------------|----------------|
| Technical Lead | Part-time | Platform maintenance |
| Content Coordinator | Part-time | Teacher support, QA |
| NGO Liaison | As needed | Grant reporting |

### Cost Per Student

At 1,000 students with moderate usage:
- **~$2-3 per student annually**

This is significantly lower than:
- Physical tutoring centers: $50-100/student
- Commercial ed-tech: $10-20/student/month

---

## Sustainability Plan

### Phase 1: Grant-Funded (Year 1)
- Cover all technology costs
- Develop core features
- Onboard initial teachers and students

### Phase 2: Hybrid Model (Year 2-3)
- NGO partnerships for content
- Government education ministry engagement
- Potential for school district licensing

### Phase 3: Self-Sustaining (Year 4+)
- Minimal ongoing costs (~$650/year)
- Volunteer teacher network
- Community-maintained content

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Internet outages | PWA offline mode caches lessons |
| AI hallucinations | Teacher review system flags errors |
| Low adoption | Tigrinya support reduces barriers |
| Funding gaps | Low-cost architecture ($650/year min) |
| Data privacy concerns | No grades stored, soft-delete only |

---

## Team & Partners

### Ternafit Team
- Experienced in education technology
- Deep understanding of Tigray context
- Technical capability in modern web development

### Technology Partners
- **Google**: Gemini AI API access
- **Firebase**: Backend infrastructure
- **Vercel**: Hosting platform

### Potential NGO Partners
- Education-focused NGOs in Tigray
- Diaspora organizations
- International development agencies

---

## Call to Action

We are seeking:

1. **Funding**: $5,000-10,000 for Year 1 operations
2. **Content Partners**: Teachers willing to contribute materials
3. **NGO Partnerships**: Organizations to help reach students

### Contact

**Organization:** Ternafit  
**Website:** tutor.ternafit.org  
**Email:** [contact@ternafit.org]

---

## Appendix: Technical Documentation

For detailed technical implementation:
- [README.md](../README.md) - Project overview
- [CONTRIBUTING.md](../CONTRIBUTING.md) - Development guide
- [Firestore Models](../lib/firestore/models.ts) - Data structures

---

*Last Updated: January 2026*
