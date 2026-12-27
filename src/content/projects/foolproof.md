---
title: "FoolProof"
summary: "FoolProof tests AI-identified security vulnerabilities in MCP servers through sandboxed execution, turning unverified findings into reproducible evidence."
githubUrl: "https://github.com/Heya28/FoolProof"
order: 1
draft: false
---

## 1. The Problem
Large Language Models have lowered the barrier to building software. As such, there are non-technical founders vibe coding their products, students learning how to code using LLMs, often without being able to understand every implementation detail.
The same tools used for coding now act as the safety and security reviewers. AI tools can invent flaws and miss them; make up an incorrect security vulnerability ( false positive) or miss a real flaw ( false negative). 
The problem isn't that 'AI made a mistake', rather it is that the builder has no independent way to establish whether the AI's security assessment is correct. Large organizations can employ dedicated security engineers. A student or an early-stage startup might not have access to that expertise. 

Apart from generating text, AI applications can also interact with external tools and data. One way they can do the same is through Model Context Protocol (MCP) which allows AI applications to discover and interact with tools exposed by MCP servers. 
When these tools are implemented insecurely for example - a file-reading tool might allow access to files outside its intended directory such as access to sensitive passwords or a database tool might execute unsafe queries; that is when a normal tool functionality beecomes a real security threat. Since these tools can access data and perform actions, their implementation matters. 

To address this gap, FoolProof focuses on Python-based MCP servers in its initial version (v1), rather than attempting to audit every kind of software or every API. It aims to independently verify security claims made by AI reviewers by testing them through execution in isolated sandboxes. Instead of letting builders blindly trust AI-generated findings, FoolProof provides execution-backed evidence to help them understand which reported vulnerabilities could be reproduced and which require further investigation.

## 2. Prerequisites
This section is written with an aim to help readers clarify key concepts going forward. Below are a few key concepts with brief explanations and links shared for detailed explanations. If you are aware of these terms, then feel free to skip this section and read ahead :) !

### 2.1 LLMs and AI applications
An LLM is not the same as an AI application. Though these two terms are often used interchangeably, they refer to different parts of a system.

An LLM is the underlying model that is responsible for processing input and, generating output one token at a time. An AI application is the surrouding software that makes the model accessible to users and also manages interactions with it. 

### 2.2 Tool Calling
For AI applications to interact with external services, they need access to external functionality. Let us understand this concept through a simple example : A user asks an AI assistant - "Fetch me the last mail of the day received on 25th december 2026." An LLM understands this request and determines that it needs an email-search tool. It might generate a structured request ( a tool call ) like:
```json
{
    "tool": "search_emails",
    "arguments":{
        "query":"received:2026-12-25"
    }
}
```
The AI application receives this request, identifies the tool, executes it and sends results back to the LLM which then generates a response.

*Read more about [tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)*

### 2.3 Model Context Protocol (MCP)
In the event of an AI application having to interact with multiple services such as Gmail, GitHub, local files etc, if every service exposes its capabilities differently, developers need to build and maintain separate integrations for each one.

MCP addresses this problem. It is an open protocol that standardizes how AI applications connect to these external services aka it allows AI applications to discover and communicate with these externals tools without every service needing a completely different integration mechanism.

*Read more about [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro)*

### 2.4 MCP Architecture
In brief, there are three main components involved in an MCP connection:

1. MCP Host: the application that the user interacts with. Eg: AI assistant like Claude Code, Antigravity, Codex. 

2. MCP Client: a component inside host that communicates with an MCP server. It handles MCP connection and protocol messages. One host can have multiple MCP clients, typically involving one client for each server connection.

3. MCP Server: the program that exposes capabilities to AI application using MCP. Eg: a Python MCP server might expose a search_file() tool.

*Read more about [MCP architecture](https://modelcontextprotocol.io/specification/2026-07-28/architecture)*

### 2.5 MCP Tools, Resources and Prompts
Tools, Resources and Prompts are three main kinds of capabilities exposed by an MCP.

1. Tools: functions that an AI app can ask the MCP server to execute. Eg: search_email(), search_files(), delete_note(), create_note() etc.

2. Resources: data or context provided to AI apps, such as contents of a note/ folder.

3. Prompts: reusable prompt templates exposed by an MCP server. An AI application receiving this prompt can use it as a starting or continualpoint of interaction. 

*Read more about [MCP tools, resources and prompts](https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts)*

### 2.6 Security vulnerabilities
The following vulnerabilities are checked for in FoolProof:

1. Path Traversal (CWE-22): accessing files outside permitted directory. *Read more about [path traversal](https://cwe.mitre.org/data/definitions/22.html)*
2. Command injection (CWE-78) : user input being interpreted as system command. Eg: reading sensitive files, modifying files and exeuctingother unintended programs. *Read more about [command injection](https://cwe.mitre.org/data/definitions/78.html)*
3. SQL injection (CWE-89): user input alters intended purpose of query. *Read more about [SQL injection](https://cwe.mitre.org/data/definitions/89.html)*

4. Hard-coded secrets (CWE-798): API keys, Auth credentials, Database Passwords, Access Tokens are all secrets which shall not be accessed by unathorized entities. (Checked using source-code inspection in discovery stage and not using sandbox exploit test.) *Read more about [hard-coded secrets](https://cwe.mitre.org/data/definitions/798.html)*

### 2.7 Sandboxing
Sandbox is an isolated environment where a program can execute under specific restrictions. Instead of running the submitted MCP server on the user's machine, FoolProof runs it inside a Docker container with security restrictions and instructions. A container is an isolated environment that shares the host operating system's kernel.

Securiy restrictions used in FoolProof:

1. Network isolation : submitted MCP server cannot make normal network connections to external systems. This prevents data leakage and thus,protects the confidentiality of data inside the sandbox.

2. Read-only filesystem : the submitted code cannot freely modify the filesystem. (except /tmp and a throwaway code copy)

3. Non-root user, no extra privileges : submitted server runs as an ordinary, restricted Linux user rather than root.

4. 512 MB memory, 128 processes : limit on how many resources container can consume.

5. Time limit (10 seconds per request) : prevents infinite loops, protects availability and progress of audit process.

6. No real keys, no foolproof.db : submitted code does not receive access to FoolProof's actual credentials or database.

7. Fresh container per test : one attack does not affect the other.

## 3. Architecture
## 4. Database Design
## 5. Build Steps
## 6. Sandbox Engine
## 7. Design Decisions
## 8. Security Considerations
## 9. Testing and Results
## 10. Engineering Learnings
## 11. Technical Glossary
