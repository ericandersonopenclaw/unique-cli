#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const lines = input.split('\n').filter(l => l.trim());
console.log([...new Set(lines)].join('\n'));
