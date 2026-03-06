'''
# Virtual Bundle Creator: Architecture & Workflow

**Author:** Manus AI
**Date:** March 06, 2026
**Status:** Proposed Design

## 1. Overview

This document outlines the proposed architecture and development plan for the **Virtual Bundle Creator**, a new semi-automated module for the SIG Command Center. The primary goal of this module is to streamline the creation of virtual product bundles on Amazon. The user will provide a small set of ASINs, and the tool will guide them through generating bundle combinations, creating marketing assets (images, copy), and deploying initial advertising campaigns.

This new module will be integrated into the existing `sig-command-center` application, leveraging its established design patterns, UI components, and layout structure. While a `ProductBundler.tsx` component exists in the `sig-commerce-os` repository, its function is to analyze the entire existing product catalog to find bundling opportunities. This new Virtual Bundle Creator serves a different purpose: to create new bundles from a specific, user-defined list of ASINs.

## 2. Core User Workflow

The user experience will be designed as a guided, step-by-step process:

1.  **Input ASINs:** The user inputs 2 to 4 parent ASINs into a simple form.
2.  **Generate Combinations:** The system generates all unique pair combinations from the input ASINs (e.g., for ASINs A, B, C, it generates AB, AC, BC).
3.  **Select & Edit:** The user selects a bundle pair to work on. This opens an editor view.
4.  **Fetch & Display Data:** The system calls the SP-API to fetch the title, bullet points, and main image for each of the two ASINs in the selected pair and displays them.
5.  **Create Bundle Image:** An interface allows the user to combine the two main product images into a single, new hero image for the bundle.
6.  **Generate Copy:** The system uses an AI model to automatically generate a compelling title and set of bullet points for the new bundle, which the user can then review and edit.
7.  **Deploy Campaign:** With a single click, the user can deploy a new, pre-configured Sponsored Products campaign (Exact Match, "Boost EX_SKW") for the new bundle SKU via the ADS-API.

## 3. Proposed Technical Architecture

To implement this functionality, we will make additions to the `sig-command-center` project structure. The architecture is designed to be modular and scalable.

### 3.1. Frontend Components (React & TypeScript)

A new page will be created at `/home/ubuntu/sig-command-center/client/src/pages/VirtualBundleCreator.tsx`. This page will serve as the main container for the module and will be added to the main application router in `App.tsx` under the path `/virtual-bundles`.

The page will be composed of the following new components:

| Component                 | Location (`src/components/`) | Description                                                                                                                                      |
| ------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AsinInputForm.tsx`       | `modules/bundler/`           | A form for users to submit 2-4 ASINs. Includes validation to ensure correct ASIN format.                                                          |
| `BundleCombinationList.tsx` | `modules/bundler/`           | Displays the generated bundle pairs in a list. The user can select a pair to load it into the editor.                                            |
| `BundleEditor.tsx`        | `modules/bundler/`           | The main workspace. It will contain the image compositor, the copy editor, and the campaign deployment button for the selected bundle pair.          |
| `ImageCompositor.tsx`     | `modules/bundler/`           | An interactive component that fetches and displays the two source images and provides tools to arrange and merge them into a single bundle image. |
| `CopyEditor.tsx`          | `modules/bundler/`           | A text editing interface for the bundle's title and bullet points, pre-populated with AI-generated content.                                      |

### 3.2. Backend API Endpoints (Express)

To securely interact with Amazon's APIs and third-party services, we will add new endpoints to the existing Express server located at `/home/ubuntu/sig-command-center/server/index.ts`.

| Endpoint                        | Method | Description                                                                                                                                                           |
| ------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/sp-api/product-details`   | `POST` | Accepts a list of ASINs. Securely calls the SP-API to retrieve product data (title, bullets, main image URL). This keeps API credentials off the client.         |
| `/api/ai/generate-copy`         | `POST` | Accepts the titles and bullet points of the two source products. Calls an AI model (e.g., Claude) to generate a new title and bullets for the bundle.             |
| `/api/ads-api/deploy-campaign`  | `POST` | Accepts the new bundle SKU, title, and other campaign parameters. Securely calls the ADS-API to create the "Boost EX_SKW" Sponsored Products campaign.          |

## 4. Development Plan

The project will be executed in the following phases:

1.  **Phase 3: Combination Engine & Data Fetching:** Build the `AsinInputForm` and `BundleCombinationList` components. Implement the `/api/sp-api/product-details` backend endpoint and the logic to fetch and display the data for a selected bundle.
2.  **Phase 4: Image Compositor:** Develop the `ImageCompositor` component. This will involve using the HTML5 Canvas API to allow for the drag-and-drop manipulation and merging of the two source product images.
3.  **Phase 5: AI Copy Generation:** Build the `CopyEditor` component and the `/api/ai/generate-copy` backend endpoint. Integrate an AI model to provide initial drafts for the bundle's marketing copy.
4.  **Phase 6: Campaign Deployment:** Implement the `/api/ads-api/deploy-campaign` endpoint and the corresponding UI button in the `BundleEditor`. This will finalize the core workflow by enabling one-click campaign creation.
5.  **Phase 7: Integration & Refinement:** Wire all components together into a seamless workflow. Add state management, error handling, and loading indicators to ensure a smooth user experience. Conduct thorough testing of the end-to-end process.

By following this plan, we will deliver a powerful and intuitive Virtual Bundle Creator that integrates smoothly into the SIG Command Center and significantly accelerates the user's bundling and advertising workflow.
'''
