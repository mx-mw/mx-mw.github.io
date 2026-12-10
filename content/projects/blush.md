---
title: Blush
summary: A register-based bytecode language with its own compiler and virtual machine.
year: 2023
status: Paused
stack: [Rust, Compilers]
featured: false
order: 7
links:
  - label: Source
    url: https://github.com/mx-mw/blush
---

I designed Blush to learn how compilers and interpreters work, and to learn Rust. Using [Crafting Interpreters](https://craftinginterpreters.com/) as a reference, I built a scanner, a single-pass compiler with register allocation, and a bytecode virtual machine.

I stopped once I realised a small existing language like Lua would serve my other projects far better. Working out register allocation and single-pass compilation largely on my own was the part worth keeping.
