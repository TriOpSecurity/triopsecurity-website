# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: founders, CTOs and IT leads at small-to-mid companies and startups, usually without an in-house security team. They come to the site because they need a security assessment (VAPT) of their website, app or API, often for a customer, investor or compliance requirement, and must decide whether TriOpSecurity is credible enough to email.

Secondary: students and working professionals who want to build offensive-security skills through the TriOpSecurity VAPT internship / training module.

## Product Purpose

TriOpSecurity is an early-stage offensive-security company. It delivers authorized security testing services (web application VAPT, API security testing, network assessment, red-team assessments, attack surface assessment, security consulting) and is building its own offensive-security tools. The website is a static information and lead-generation site: success is a qualified visitor sending an enquiry to the contact email.

## Positioning

- **Testers who build their own tools.** The team writes its own VAPT and red-teaming tooling, so engagements are backed by in-house tools rather than resold scanner output.
- **Manual, validated findings.** Websites and apps are tested manually; findings are verified and reproducible, not automated false-positive dumps.

## Operating Context

- Engagements are always authorized and scope-bound: scope and rules of engagement are agreed before testing, followed by recon, manual testing supported by tooling, validation, a report with reproduction steps and remediation guidance, and a debrief.
- Pricing is scope-based and shared on request; there is no self-serve purchase.
- The only conversion path is email (`contact@triopsecurity.com`, configured in `src/data/company.ts`). No contact form, backend, login or scanning runs on the site.

## Capabilities and Constraints

- **Stack (existing):** React 18 + TypeScript, Vite 6, Tailwind CSS 3, Framer Motion / GSAP, Lucide icons, React Router (HashRouter), deployed as a static build to GitHub Pages via GitHub Actions. All company content lives in `src/data/`.
- **Products: all three are in progress, none released.** Confirmed by the user on 2026-12-03:
  - **Bounty Hunter** (`beast`): autonomous AI bug-bounty agent (recon → exploit → verify → report behind a scope gate). Source: `~/bounty-hunter`.
  - **VAPT Tool**: TriOpSecurity's VAPT platform. Source: `~/TriOps-VAPT`.
  - **ASM** (attack surface management) tool.
  The site should show only these three, each clearly marked as in development, with a short description. **This conflicts with the current site**, which lists four placeholder products and calls the ASM tool "available / Version 1 production-ready". That copy is outdated and must not be repeated.
- **Internship / training:** a 3-month VAPT training module for interns (students and working professionals), also still being built and not yet open. Syllabus and daily explainers: `~/INTERNSHIP-COURSE`.
- **Open decisions:** final public names for the VAPT Tool and ASM tool; how to treat Bounty Hunter's "Project Hellhound" credit on the TriOpSecurity site; launch timing for the tools and the internship; production domain (`productionDomain` is still a placeholder).

## Brand Commitments

- Company name is **TriOpSecurity** (short form "TriOp"). The project folder is spelled `TriOpSeurity`, but the name is not.
- Existing tagline: "Discover Risks. Validate Exposure. Strengthen Security."
- Existing logo assets: `src/assets/logo-emblem.png`, `src/assets/logo-wordmark.png`, `public/favicon.png`, `public/og-image.png`.
- Voice: precise, technical, plain-spoken and honest about maturity and limitations. Every mention of offensive work says it is authorized and scope-bound.

## Evidence on Hand

- Service definitions, scope examples, deliverables and approach: `src/data/services.ts`.
- Product source repositories and READMEs (see Capabilities).
- Internship syllabus: `~/INTERNSHIP-COURSE/3_Month_VAPT_Internship_Syllabus_v2.docx` plus explainer pages.
- **None yet:** clients, case studies, testimonials, team bios, certifications, founding year, location, phone, social profiles, published prices. Future work must not invent any of these; fields left `null` stay hidden.

## Product Principles

1. **Honest maturity.** Every product and program shows its true status; nothing in development is presented as available.
2. **Proof over claims.** Lean on concrete method, deliverables and in-house tooling instead of adjectives or invented credibility.
3. **Authorized by default.** Offensive capability is always framed within agreed scope and permission.
4. **Speak to the non-specialist buyer.** A founder without a security team should understand what they get, how an engagement runs, and how to start.
5. **One clear next step.** Every page leads to the email enquiry.
