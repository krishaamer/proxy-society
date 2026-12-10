# Estonia’s agendikood: attributing action is not proving permission

**Policy case, checked 10 December 2026.** Estonia’s government introduced [bill 1092 SE](https://www.riigikogu.ee/tegevus/eelnoud/3257efe0-f7c9-42c1-bf63-bb9b4c5188ec/avaliku-teabe-seaduse-taiendamise-seadus-agendikood/) on 16 November 2026. The Riigikogu records it as sent for first reading; the proposal has not been enacted or launched. It would amend the Public Information Act and is separate from Estonia’s implementation of the EU AI Act.

## What the bill actually proposes

[Proposed § 43¹¹, bill text](https://adr-docs.karlerss.com/4ergekqRJJnkjOOAiuNOPWGqQmG1AESB/Eeln%C3%B5u.pdf):

- **Attribution (§ 43¹¹(1)–(2)).** A persistent, unique code is linked to a natural person, not issued as an identity for an independent AI entity. An act carried out using the code would be attributed to the linked person. The draft explicitly says the code is not an identity-verification or authentication mechanism and does **not** prove authorization to act.
- **Security (§ 43¹¹(3)–(4), (6)).** The code–person link must be secured, and the software must be securely authenticated to bind an act to the code. The minister may specify requirements for the state information system; Estonia’s Information System Authority (RIA) would assess safe use in that system.
- **Service access (§ 43¹¹(5)).** The code does not confer access or force service providers to accept it. For the covered software-mediated acts in the state information system, its use would be required. The [government explanatory materials and consultation responses](https://dokumendiregistrid.karlerss.com/dokumendid/1183795/avaliku-teabe-seaduse-taiendamise-seaduse-agendikood-eelnou) distinguish this from defining the scope of authorization or the conditions of individual services.

## The Proxy Society question

If the system attributes an act to a person, **what evidence can that person or the receiving service use to see whether the act was within scope, what actually happened, and who can correct it?** Keep three records distinct:

| Record | What it can answer | What not to infer |
| --- | --- | --- |
| Attribution | Which person a properly bound action is linked to | That the person approved the action |
| Authorization | What the person permitted, for which service and action, under what limits and for how long | That the service carried out the action |
| Outcome | What the receiving service accepted, rejected, or changed, with a reference to the authoritative record | That the action was permitted merely because it succeeded |

**Illustrative test, not an Estonian deployment:** a resident authorizes an assistant to check available council appointments, not reschedule. If the assistant submits a change, attribution alone does not resolve whether that request was authorized. And if the assistant says it succeeded while the council record still shows the old slot, only a service-backed result can settle the discrepancy and route it to a person who can fix it. Evaluate the three records separately and test that the resident can challenge a mismatch without exposing a persistent identifier unnecessarily.

Compare with [Delegating a reschedule](../delegated-rescheduling/README.md) and [Delegated academic correspondence](../delegated-academic-correspondence/README.md). These design comparisons are not provisions of 1092 SE.

**Watch next:** first-reading record, changes to the attribution and authorization clauses, and any published RIA criteria or pilot showing how a resident can inspect, dispute, or correct an attributed act.
