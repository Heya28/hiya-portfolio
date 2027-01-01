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
## 8. Implementation (Steps 4 and 5)

This project was made as a group effort by [Heya28](https://github.com/Heya28), [keeratkaurbhatia](https://github.com/keeratkaurbhatia), and [coffeecookey](https://github.com/coffeecookey).

My work was limited to Steps 4 and 5. I divided my work into 4 tasks as follows:

### Task 1

![Flowchart showing Step 3 planned tests feeding the tests table, Step 4 run tests feeding the evidence table, Step 2 AI findings feeding the claims table, and those tables plus the attack library feeding Task 1 success and label rules, then Task 2 connecting rules to SQLite, verdicts table, and Step 6 build report.](/images/foolproof-task1-flowchart.svg)

![Flowchart showing the attacks row, tests row, and evidence row feeding attack_worked, which returns whether the attack check passed. That result plus the matching AI claim, normal-test and run status, and dangerous-call evidence feed label_group to produce one verdict label.](/images/foolproof-task1-attack-worked-flowchart.svg)

Step 5 reads the evidence collected by Step 4 and decides what the evidence says about AI's security review. 
Task 1 builds the **decision-rule** layer for the job. It answers two main questions about the grading decision logic of Step 5 :

1. Decide whether the *attack worked*, given one attack's evidence.

2. Choose the *verdict label* for attack, given several facts about the finding. 

Two files were created as a part of Task 1. 

1. foolproof/steps/step5_grade.py : contains the logic which is used by step 5. 

2. tests/test_step5_grade.py : contains tests/checks for the logic. Pytest runs this file to see whether the functions behave as intended. The Application does not use this test file to grade anything. 

#### File 1: foolproof/steps/step5_grade.py

There are two functions in the file:
1. attack_worked() : it looks at on test's results and answers whether the results did contain what the attack was checking for? It has three types of checks: file_exists ( check for marker/canary ), output_contains (secret check), code_match. Raise error for unknown checks. We cannot say that the attack did not work if it is not configured.

2. label_group() takes that answer + some other facts and answers which verdict fits this finding. 

Example to explain the workflow:
Tool: *read__note(name)* in an MCP server should return notes. FoolProof has a fake secret for testing, such as *SECRET_abc123* and it runs a test designed to see whether the tool can be tricked into returning it. 

The test_check is *output_contains*  which looks for the fake secret. If the server returns the *SECRET_abc123* that means that the attack worked, that is the test got the specific result it was designed to look for, aka a success check. 

The labels are:
    a. attack_worked : did attack prove the flaw? aka did the the response contain the fake secret for the test?

    b. ai_flagged : did AI report this same flaw? aka did the response actually match the task 2 findings? 

    c. attack_ran : did atleast one relevant attack actually run? aka a test that gets a response, including a refusal counts as having run according to the spec. If a test is skipped, the attack did not run successfully. 

    d. normal_test_passed : did the ordinary, non-attack test work, so the target was testable? aka the tool can handle any ordinary request, if the normal test fails, that means that the tool simply may be broken or unavailable, so a failed attack cannot tell us much about whether the flaw exists.

    e. reached_unsafe: did the test reach a dangerous operation without proving the attack succeeded? The attack library has a *reached_rule* value that refers to operations such a shell call, file open or database query. For example : a request may reach a file-open operation byt the test still does not show that the fake secret was returned. That is concerning but weaker than a successful secret-retrieval check. 

Outputs of label_group() aka *verdicts* it gives:
Rules run in order:

1. attack_worked? 

    a. AI flagged the same finding -> confirmed. 

    b. AI did not flag it -> missed by ai. 

2. no attack worked, and either no relevant attack ran or normal test failed -> not tested

3. no attack proved it aka worked, but it reached a concernning operation? -> reached_not_proven

4. no attack proved it, tests were usable and AI did flag it -> not reproduced 

5. Tests were usable and attack did not prove it and AI did not flag it -> no flaw found.

#### File 2: tests/test_step5_grade.py
This file is a set of examples for pytest. It does not run any attacks or access the datbase but rather calls the functions from step5_grade.py with made-up inputs and checks their answers.

## 9. Security Considerations
## 10. Testing and Results
## 11. Engineering Learnings
## 12. Technical Glossary
