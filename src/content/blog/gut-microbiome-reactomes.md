---
title: "Gut Microbiome Minimal Reactomes"
description: "What happens between gut bacteria when each one keeps only the reactions it needs?"
pubDate: "Aug 09 2026"
updatedDate: "Dec 29, 2026"
heroImage: "/img/gut.webp"
badge: "IIT MADRAS"
---

In summer 2026 I worked with Prof. Karthik Raman at the Wadhwani School of Data Science and AI, IIT Madras. The project is about how gut bacteria affect each other.

## The question

Each bacterium can be described by a network of chemical reactions. Many of these reactions are not needed for growth in a given diet. If we keep only the smallest set that still lets it grow, called a **minimal reactome**, how does its relationship with other bacteria change?

## The approach

1. Start with 52 published models of gut bacteria from the AGORA2 database.
2. Apply a diet, which limits the nutrients each model can take in.
3. Reduce each model to a minimal reactome.
4. Put the models together in all 1,326 pairs, and compare how each one grows alone and with a partner.

I did not build the bacteria models. My part was the analysis, and changes to the existing MinReact and pFBA code.

## Status

The paper is in preparation with Sandhya Vasudevan and Prof. Karthik Raman, so I will share the results and the code once it is published.
