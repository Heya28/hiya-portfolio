---
title: "FoolProof"
summary: "Learning demo for FoolProof."
githubUrl: "https://github.com/Heya28/FoolProof"
order: 1
draft: false
---
## Contents

1. [The Problem](#1-the-problem)
2. [Prerequisites](#2-prerequisites)
3. [One Audit, End to End](#3-one-audit-end-to-end)
4. [Architecture](#4-architecture)
5. [Database Design](#5-database-design)
6. [Build Steps](#6-build-steps)
7. [Sandbox Runner](#7-sandbox-runner)
8. [Grading Engine](#8-grading-engine)
9. [Design Decisions](#9-design-decisions)
10. [Security Considerations](#10-security-considerations)
11. [Testing and Results](#11-testing-and-results)
12. [Engineering Learnings](#12-engineering-learnings)
13. [Technical Glossary](#13-technical-glossary)
---

# 1. The Problem
Large Language Models have lowered the barrier to building software. "Anyone can code" is the premise inviting everyone to build applications. As such, there are non-technical founders vibe coding their products, students learning how to code using LLMs, often without being able to understand every implementation detail.
The same tools used for coding now act as the safety and security reviewers. AI tools can hallucinate; make up an incorrect security vulnerability ( false positive) or miss a real flaw ( false negative). 
The problem isn't that 'AI made a mistake', rather it is that the builder has no independent way to establish whether the AI's security assessment is correct. Large organizations can employ dedicated security engineers. A student or an early-stage startup might not have access to that expertise. 

Apart from generating text, AI applications can also interact with external tools and data. One way they can do the same is through Model Context Protocol (MCP) which allows AI applications to discover and interact with tools exposed by MCP servers. 
When these tools are implemented insecurely for example - a file-reading tool might allow access to files outside its intended directory such as access to sensitive passwords or a database tool might execute unsafe queries; that is when a normal tool functionality beecomes a real security threat. Since these tools can access data and perform actions, their implementation matters. 

To address this gap, FoolProof focuses on Python-based MCP servers in its initial version (v1), rather than attempting to audit every kind of software or every API. It aims to independently verify security claims made by AI reviewers by testing them through execution in isolated sandboxes. Instead of letting builders blindly trust AI-generated findings, FoolProof provides execution-backed evidence to help them understand which reported vulnerabilities could be reproduced and which require further investigation.

