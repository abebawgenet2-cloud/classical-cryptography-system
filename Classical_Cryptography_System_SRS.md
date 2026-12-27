# Classical Cryptography System

## Software Requirements Specification

| Document item | Value |
| --- | --- |
| Document version | 1.0 |
| Status | Baseline specification of the inspected implementation |
| Prepared for | Injibara University, Department of Computer Science, Computer Security Assignment, Group 5 |
| Date | 2026-12-27 |
| Source of truth | `index.html`, `style.css`, `script.js`, and `README.md` |

This document describes the website as implemented in the source files listed above. It is not a proposal for features that are not present.

---

## Table of Contents

1. [Introduction](#1-introduction)
   1. [Purpose](#11-purpose)
   2. [Project scope](#12-project-scope)
   3. [Intended audience](#13-intended-audience)
   4. [Terms and abbreviations](#14-terms-and-abbreviations)
   5. [References](#15-references)
2. [System Overview](#2-system-overview)
   1. [Product perspective](#21-product-perspective)
   2. [User roles](#22-user-roles)
   3. [System features](#23-system-features)
   4. [Operating environment](#24-operating-environment)
3. [Functional Requirements](#3-functional-requirements)
4. [Non-Functional Requirements](#4-non-functional-requirements)
5. [System Interface Requirements](#5-system-interface-requirements)
6. [Software and Hardware Requirements](#6-software-and-hardware-requirements)
7. [Use Cases](#7-use-cases)
8. [System Constraints](#8-system-constraints)
9. [Assumptions and Dependencies](#9-assumptions-and-dependencies)
10. [Acceptance Criteria](#10-acceptance-criteria)
11. [Traceability](#11-traceability)
12. [References](#12-references)
13. [Source Notes](#13-source-notes)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the observable behavior and limits of the Classical Cryptography System website. It gives learners, instructors, maintainers, and testers a shared description of what the current application does and how to verify it.

### 1.2 Project scope

The system is a static, browser-based educational website. It presents information about four classical ciphers, compares their stated methods and security limitations, and lets a visitor encrypt or decrypt text:

- Caesar Multiple Shift, using the repeating shifts 3, 5, and 7.
- ROT13, using a fixed shift of 13.
- Vigenere, using a repeating alphabetic keyword.
- Vernam, using letter-wise modulo-26 addition or subtraction and a key with one letter for each alphabetic message character.

The page also provides cipher-description expand/collapse controls, cipher-selection shortcuts, random key generation, result copying, and clearing of the form.

The scope does not include accounts, a server-side API, a database, persistent message or key storage, network-based encryption, modern cryptography, or guarantees that any cipher is suitable for protecting confidential information.

### 1.3 Intended audience

- Students and other people learning how classical ciphers work.
- Instructors demonstrating or discussing the listed ciphers.
- Developers maintaining the static website.
- Testers checking the behavior described in this document.

### 1.4 Terms and abbreviations

| Term | Meaning |
| --- | --- |
| Plaintext | The readable input message supplied for encryption. |
| Ciphertext | The transformed text produced by encryption; it can also be supplied as input for decryption. |
| Key | A fixed shift or letter sequence used by a cipher. |
| Alphabetic character | An English letter matched by `A-Z` or `a-z` in the current implementation. |
| Non-letter | A character not matched as an English alphabetic letter, such as a space, digit, punctuation mark, or non-English letter. |
| SRS | Software Requirements Specification. |
| FR | Functional Requirement. |
| NFR | Non-Functional Requirement. |
| UC | Use Case. |
| AC | Acceptance Criterion. |

### 1.5 References

The following project files were consulted to describe the implemented system:

- [`index.html`](index.html) - page structure, content, and user-interface controls.
- [`script.js`](script.js) - cipher transformations, input handling, key generation, and result actions.
- [`style.css`](style.css) - presentation and responsive layout.
- [`README.md`](README.md) - project description and run instructions.

The SRS is organized around commonly used requirements-specification sections. It does not claim formal compliance or certification against a specific standard.

## 2. System Overview

### 2.1 Product perspective

The product is a single-page website made from HTML, CSS, and browser JavaScript. `index.html` contains the page sections and controls; `style.css` provides presentation and responsive layout; `script.js` implements the interactions and cipher transformations. The page links to the local CSS and JavaScript files.

Cipher processing takes place in the browser. The inspected implementation contains no server endpoint, database, login, or persistence mechanism. The application does not save messages, keys, or results for later retrieval.

### 2.2 User roles

| Role | Description and available capabilities |
| --- | --- |
| Visitor / Learner | The single implemented user role. A visitor can read the educational content, compare ciphers, enter text and keys, run encryption or decryption, generate keys, copy results, and clear the form. No sign-in is required. |
| Instructor / Observer | A person using the same public page to demonstrate or observe its educational features. The system provides no separate instructor account or privileged controls. |

There are no administrator, authenticated, or role-specific application functions in the inspected website.

### 2.3 System features

1. **Educational content:** Home, objectives, cipher descriptions, comparison table, encryption/decryption form, and project information.
2. **Cipher selection:** A selection list and per-cipher shortcuts to the processing form.
3. **Encryption and decryption:** Four text transformations with visible success or validation feedback.
4. **Key handling:** Fixed shift values for Caesar and ROT13; entered or generated alphabetic keys for Vigenere and Vernam.
5. **Result actions:** Copy the current result or clear the message, key, result, and status.
6. **Responsive presentation:** Flexible grids and a CSS layout adjustment at viewport widths of 768 pixels and below.

### 2.4 Operating environment

The application is intended to be loaded in a modern web browser capable of running JavaScript and rendering standard HTML and CSS. It can be opened as a local page or served as static files. No application server is needed for the cipher transformations themselves.

Random key generation uses the browser Web Crypto API (`crypto.getRandomValues`). Copying first uses the Clipboard API and has a legacy copy-command fallback in the source. Browser security policies may affect these browser APIs.

## 3. Functional Requirements

Each requirement below describes behavior found in the inspected source.

| ID | Requirement |
| --- | --- |
| FR-001 | The system shall display navigation links to the Home, Objectives, Ciphers, Comparison, Encrypt / Decrypt, and About page sections. |
| FR-002 | The system shall display educational descriptions for Caesar Multiple Shift, ROT13, Vigenere, and Vernam, including their keys or methods and stated security limitations. |
| FR-003 | The system shall let a visitor expand and collapse each cipher's additional details using its details button. The button label shall change between “View Details” and “Hide Details” to reflect the state. |
| FR-004 | The system shall display a comparison table with each of the four ciphers and its key, method, and stated security level. |
| FR-005 | The system shall provide a cipher selector with Caesar Multiple Shift, ROT13, Vigenere, and Vernam options. |
| FR-006 | The system shall allow a visitor to enter a message and display the processed result in a read-only result field. |
| FR-007 | When a selected cipher shortcut is used, the system shall select that cipher, update the key field for the selection, and scroll the page to the encryption/decryption section. |
| FR-008 | When Caesar is selected, the key field shall be populated with `3,5,7`. Caesar encryption shall apply shifts 3, 5, and 7 repeatedly to successive English letters; decryption shall apply the inverse shifts in the same sequence. The operation shall preserve letter case and pass non-letters through unchanged. Non-letters shall not advance the shift sequence. |
| FR-009 | ROT13 encryption and decryption shall shift each English letter by 13 positions, preserve case, and pass non-letters through unchanged. The same transformation shall be used for both actions. |
| FR-010 | Vigenere processing shall normalize the entered key by converting it to uppercase and removing characters outside `A-Z`. If no key letters remain, the system shall display a validation message and leave the result empty. Otherwise, it shall repeat the key across English letters in the message, add key values modulo 26 for encryption or subtract them modulo 26 for decryption, preserve message case, and pass non-letters through unchanged without advancing the key position. |
| FR-011 | Vernam processing shall normalize the entered key by converting it to uppercase and removing characters outside `A-Z`. The number of remaining key letters shall equal the number of English letters in the message. If the counts differ, the system shall display a validation message and leave the result empty. Otherwise, it shall add key values modulo 26 for encryption or subtract them modulo 26 for decryption, preserve message case, and pass non-letters through unchanged. |
| FR-012 | Before processing either direction, the system shall reject a message that is empty or contains only whitespace, clear the result, and display a message-entry prompt. |
| FR-013 | After successful processing, the system shall display the output and a success status identifying encryption or decryption. If a cipher validation error occurs, it shall clear the result and display the error text. |
| FR-014 | The “Generate Random Key” action shall use `crypto.getRandomValues` to generate uppercase alphabetic key characters for Vigenere and Vernam. For Vigenere, generated key length shall be between 8 and 32 letters: the message's English-letter count, bounded to that range, or 8 if that count is zero. For Vernam, the generated key length shall equal the message's English-letter count; if that count is zero, the system shall prompt the visitor to enter a message. |
| FR-015 | When random-key generation is requested for Caesar or ROT13, the system shall restore the corresponding fixed key (`3,5,7` or `13`) and display the applicable fixed-key status message instead of generating a random key. |
| FR-016 | The “Clear” action shall empty the message, key, result, and status fields. It shall not change the selected cipher or other page content. |
| FR-017 | The “Copy Result” action shall report that there is no result when the result field is empty. When a result exists, it shall attempt to copy the result through the Clipboard API and report the outcome. If the Clipboard API promise rejects, the source shall attempt its legacy copy-command fallback. |

## 4. Non-Functional Requirements

The following requirements are limited to qualities observable in the current implementation or necessary for the implemented browser behavior. The source does not set numeric response-time, availability, or accessibility-conformance targets.

| ID | Requirement |
| --- | --- |
| NFR-001 | The page shall use a responsive layout. At viewport widths of 768 pixels or less, the stylesheet shall reduce selected heading and section spacing and stack the key input and random-key button vertically. Grid-based card layouts shall adapt to the available width. |
| NFR-002 | Core cipher transformations shall execute in the browser using the page's JavaScript; the implementation shall not require a server-side cipher service or database. |
| NFR-003 | The page shall identify the project as educational and warn that classical ciphers are not suitable for modern confidential communications. The Vernam description shall distinguish the demonstrated implementation from a true one-time pad's key-generation, secrecy, and non-reuse conditions. |
| NFR-004 | Cipher transformations shall preserve the input's letter case and leave non-English-letter characters unchanged, consistent with the implemented `A-Z`/`a-z` matching behavior. |
| NFR-005 | Random-key generation shall depend on browser support for `crypto.getRandomValues`. The implementation maps generated numeric values to letters using remainder modulo 26; it does not establish an unbiased alphabet distribution or a production-grade key-management guarantee. |
| NFR-006 | Result copying shall use the browser Clipboard API; if its returned promise rejects, the source shall attempt its legacy copy fallback. Clipboard behavior remains subject to browser permissions and execution context. |
| NFR-007 | The project shall remain a static set of HTML, CSS, and JavaScript files; no build step, package installation, authentication service, or database is specified by the inspected project. |

## 5. System Interface Requirements

### 5.1 User interface

The user interface shall consist of the page sections and controls implemented in `index.html`:

- Anchor navigation and home-page section links.
- Expand/collapse buttons on cipher cards and “Go to Cipher” shortcuts.
- A comparison table.
- A cipher selection control, message textarea, key input, random-key button, Encrypt, Decrypt, Clear, read-only Result textarea, Copy Result button, and visible status text.
- About and footer content identifying the educational project and Group 5.

The page shall retain the visual styles and responsive rules in `style.css`. This SRS does not claim that the implementation meets a formal accessibility standard.

### 5.2 Software interfaces

| Interface | Use |
| --- | --- |
| Browser Document Object Model (DOM) | Reads and updates form fields, status text, cipher-detail visibility, and navigation behavior. |
| Web Crypto API | Supplies random values for alphabetic keys through `crypto.getRandomValues`. |
| Clipboard API | Attempts to copy a non-empty result through `navigator.clipboard.writeText`. |
| Legacy browser copy command | The source attempts `document.execCommand("copy")` if the Clipboard API promise rejects. |
| Local stylesheet and script | `index.html` references `style.css` and `script.js` as local files. |

The inspected system defines no external REST, GraphQL, or other application network interface.

### 5.3 Hardware interfaces

No dedicated hardware interface is defined. A visitor needs a device capable of running a compatible browser and interacting with the page using its available input controls. No minimum processor, memory, screen size, or peripheral specification is established by the project.

## 6. Software and Hardware Requirements

### 6.1 Software

- A modern web browser with JavaScript enabled and support for standard HTML and CSS features used by the page.
- Browser support for `crypto.getRandomValues` to use random-key generation.
- Clipboard API support for the primary copy path; the browser must permit the operation. The source also attempts a legacy fallback.
- For local development, a text editor such as Visual Studio Code and a browser are sufficient. Live Server is one documented way to serve the page, but it is optional.
- No backend runtime, database, package manager, or installation step is required by the inspected website.

The project does not specify a minimum browser version or an exhaustive browser compatibility matrix.

### 6.2 Hardware

- A general-purpose computer, tablet, or phone capable of running the selected browser.
- A display and an input method suitable for selecting controls and entering text.

No numerical hardware baseline or special-purpose equipment is specified.

## 7. Use Cases

### UC-01: Explore cipher information

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded in a browser. |
| Trigger | The visitor navigates to the Ciphers section. |
| Main flow | 1. The system displays four cipher cards. 2. The visitor selects “View Details” on a card. 3. The system reveals its explanatory text and changes the button label to “Hide Details”. 4. The visitor may hide the details again. |
| Alternate flow | The visitor follows the navigation or home-page link to another section; the browser moves to that page anchor. |
| Postconditions | The visitor can see the selected cipher details; no message or key is processed. |

### UC-02: Encrypt a message

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded. A message is entered. Any required Vigenere or Vernam key is available. |
| Trigger | The visitor selects a cipher and presses “Encrypt”. |
| Main flow | 1. The system reads the selected cipher, message, and key. 2. It validates the message and any cipher-specific key conditions. 3. It transforms English letters according to that cipher while retaining case and passing non-letters through. 4. It displays the result and an encryption-success status. |
| Alternate flow A | If the message is blank or whitespace-only, the system clears the result and prompts for a message. |
| Alternate flow B | If the Vigenere key has no English letters, or the Vernam key-letter count differs from the message-letter count, the system clears the result and displays the corresponding validation error. |
| Postconditions | A successful result is visible in the read-only result field, or a validation message is visible and the result is empty. |

### UC-03: Decrypt a message

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded. Ciphertext is entered. The original Vigenere or Vernam key is supplied when applicable. |
| Trigger | The visitor selects a cipher and presses “Decrypt”. |
| Main flow | 1. The system reads the selected cipher, ciphertext, and key. 2. It validates the input and key. 3. It applies the inverse shifts for Caesar, the ROT13 transformation for ROT13, or key subtraction modulo 26 for Vigenere or Vernam. 4. It displays the output and a decryption-success status. |
| Alternate flow | The same empty-message and cipher-specific key validation behavior as UC-02 applies. |
| Postconditions | The decrypted output is displayed on success; otherwise the result is empty and the validation message is displayed. |

### UC-04: Generate a key

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded. |
| Trigger | The visitor selects “Generate Random Key”. |
| Main flow | 1. For Caesar or ROT13, the system restores the fixed key and reports that it is fixed. 2. For Vigenere, the system generates 8 to 32 uppercase letters based on the message letter count. 3. For Vernam, it generates one uppercase letter per message letter and reports success. |
| Alternate flow | For Vernam with no alphabetic message letters, the system prompts the visitor to enter a message and does not generate a key. |
| Postconditions | The fixed or generated key is visible in the key field, or a relevant prompt is shown. |

### UC-05: Copy a result

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded. A result has been produced. |
| Trigger | The visitor presses “Copy Result”. |
| Main flow | 1. The system checks whether the result is empty. 2. If it is not empty, the system attempts to copy it using the Clipboard API. 3. The system reports the copy outcome. |
| Alternate flow A | If the result is empty, the system reports that there is nothing to copy. |
| Alternate flow B | If the Clipboard API promise rejects, the source attempts a legacy copy command and reports the fallback outcome. |
| Postconditions | The result remains displayed; the visitor receives status feedback. |

### UC-06: Clear the form

| Item | Description |
| --- | --- |
| Primary actor | Visitor / Learner |
| Preconditions | The website is loaded. |
| Trigger | The visitor presses “Clear”. |
| Main flow | The system empties the message, key, result, and status fields. |
| Postconditions | Those fields are empty; the currently selected cipher and educational page content remain unchanged. |

## 8. System Constraints

1. Only four cipher choices are implemented: Caesar Multiple Shift, ROT13, Vigenere, and Vernam.
2. Caesar uses the fixed repeating shift sequence 3, 5, 7; ROT13 uses the fixed shift 13. These values are not user-configurable cipher parameters.
3. Only English letters in the ranges `A-Z` and `a-z` are transformed. Other characters pass through unchanged.
4. Vigenere and Vernam keys are reduced to uppercase English letters by removing all other characters.
5. Vernam requires the key to have exactly as many English letters as the message. The application does not establish secure key distribution, secrecy, storage, or non-reuse.
6. The system is educational and must not be represented as modern secure encryption or as an implementation of a fully secure one-time pad.
7. The application has no account system, server-side processing, persistent storage, or administrative interface.
8. Clipboard and random-key functions depend on browser APIs and browser security behavior.
9. The source does not define numeric performance, reliability, supported-browser-version, accessibility-conformance, or minimum-hardware targets.

## 9. Assumptions and Dependencies

### Assumptions

- A visitor has a browser with JavaScript enabled and loads the page successfully.
- The HTML, CSS, and JavaScript files remain together at the relative paths referenced by the page.
- The visitor understands that these algorithms are demonstrations, not a way to protect sensitive information.
- For Vernam operations, the visitor can provide the same suitable key for decryption that was used for encryption.

### Dependencies

- `index.html` depends on `style.css` for presentation and `script.js` for interactive behavior.
- Random key generation depends on the browser's Web Crypto API.
- Result copying depends on the Clipboard API or the legacy fallback attempted by the source.
- No external network service, database, application server, or third-party library is identified in the inspected source.

## 10. Acceptance Criteria

The current implementation is accepted against this SRS when the following checks pass in a compatible browser:

| ID | Acceptance check |
| --- | --- |
| AC-001 | All six navigation links move to their corresponding page sections. |
| AC-002 | Each cipher card's details button reveals and hides its details and updates its label accordingly. |
| AC-003 | The comparison table lists all four ciphers with key, method, and security columns. |
| AC-004 | Caesar encrypts `HELLO` to `KJSOT` and decrypts `KJSOT` to `HELLO`; punctuation and spaces remain in their original positions. |
| AC-005 | ROT13 encrypts `HELLO` to `URYYB` and applying ROT13 again returns `HELLO`. Letter case and non-letters are preserved. |
| AC-006 | Vigenere encrypts `HELLO` with key `KEY` to `RIJVS` and decrypts `RIJVS` with `KEY` to `HELLO`. A key that contains no English letters causes an error and an empty result. |
| AC-007 | Vernam encrypts `HELLO` with key `XMCKL` to `EQNVZ` and decrypts `EQNVZ` with `XMCKL` to `HELLO`. A key with a different number of English letters causes an error and an empty result. |
| AC-008 | An empty or whitespace-only message produces a prompt and an empty result for either processing action. |
| AC-009 | Selecting each cipher shortcut sets the corresponding option, updates the key field, and scrolls to the encryption/decryption form. |
| AC-010 | Generating a Caesar key shows `3,5,7`; generating a ROT13 key shows `13`. The status explains that the key is fixed. |
| AC-011 | With Web Crypto available, Vigenere generates an uppercase key with length 8–32 as specified; Vernam generates a key whose length equals the message's English-letter count. Vernam with no message letters displays its prompt. |
| AC-012 | Clear empties message, key, result, and status while preserving the selected cipher. |
| AC-013 | Copy Result reports an empty-result prompt when there is no result; when a result exists, it attempts to copy the value and reports the outcome. |
| AC-014 | At viewport widths of 768 pixels or less, the key input and key-generation button stack vertically and the page layout adapts without relying on a fixed desktop-width layout. |
| AC-015 | The page's educational content identifies the security limitations of the ciphers and does not claim that the application protects confidential data. |

## 11. Traceability

| Functional requirements | Use cases | Acceptance checks |
| --- | --- | --- |
| FR-001–FR-004 | UC-01 | AC-001–AC-003 |
| FR-005–FR-013 | UC-02, UC-03 | AC-004–AC-009 |
| FR-014–FR-015 | UC-04 | AC-010–AC-011 |
| FR-016 | UC-06 | AC-012 |
| FR-017 | UC-05 | AC-013 |
| NFR-001 | All page interactions | AC-014 |
| NFR-003 | UC-01, UC-02, UC-03 | AC-015 |

## 12. References

- Project source files: [`index.html`](index.html), [`script.js`](script.js), and [`style.css`](style.css).
- Project overview and run instructions: [`README.md`](README.md).

## 13. Source Notes

This specification was prepared from the current project files `index.html`, `style.css`, `script.js`, and `README.md`. Where the README describes a feature, the implementation in `script.js` and the controls in `index.html` determine the detailed behavior documented here.

The installed SRS Writer extension (version 0.9.4) documents Markdown SRS output, structured YAML requirements, and HTML prototypes. Its published workflow does not document direct Word/DOCX generation or a DOCX export command. This project therefore provides the extension-aligned Markdown SRS as the available document deliverable; no DOCX file is claimed or linked.
