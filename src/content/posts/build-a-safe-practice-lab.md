---
title: How to build a safe hacking lab
summary: "What a practice lab needs, and how to keep it away from everything else."
topic: Hacking
path: [Getting started]
order: 1
date: 2026-12-27
ownLab: true
draft: true
---

The best place to learn hacking is a network that belongs to you, where breaking things is the point. A practice lab gives you that, and one ordinary computer is enough.

## The one rule

Only test systems you own or have written permission to test. Good intentions do not make unauthorised testing legal.

## What you need

- **Virtualisation software**, which runs several virtual computers inside your real one.
- **An attacking machine**, usually a Linux system with security tools installed.
- **A target**, meaning a machine or web application made to be vulnerable, such as OWASP Juice Shop.

## Keep it isolated

A vulnerable target must never be reachable from the internet.

1. Put both machines on a host-only or internal virtual network.
2. Check that the target cannot reach the internet or your home network.
3. Take a snapshot of each machine while it is clean, so you can go back after you break it.
4. Keep personal files and real passwords out of the lab.

## Start small

Choose one weakness and follow it all the way through: find it, understand why it works, fix it, then check that the fix holds. The last two steps teach the most.

## No lab yet?

Legal practice platforms such as TryHackMe, Hack The Box and PortSwigger's Web Security Academy provide targets you are allowed to attack, within their rules.
