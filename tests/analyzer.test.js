import test from"node:test";import assert from"node:assert/strict";import{parse,analyze,classify}from"../src/analyzer.js";const text=`2026-01-01 09:00:00  A: hi
2026-01-01 09:00:10  B: hello
2026-01-01 19:00:00  A: there`;
test("解析聊天记录",()=>assert.equal(parse(text).length,3));test("计算沉默比例",()=>{const r=analyze(parse(text),6);assert.equal(r.gaps.length,2);assert.equal(r.silent.length,1);assert.equal(r.ratio,50)});test("间隔分类",()=>{assert.equal(classify(1/120),"秒回");assert.equal(classify(30),"失联地带")});test("空记录安全返回",()=>assert.equal(analyze([],6).ratio,0));