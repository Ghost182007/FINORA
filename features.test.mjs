import test from 'node:test';import assert from 'node:assert/strict';import {splitRecords,periodSummary,renameWallet,nextMonth} from './features.js';import {calculate,validate} from './engine.js';
const date='2026-12-05T05:00:00.000Z';
test('split exact paise and debt accounting',()=>{const rows=splitRecords(10001,['A','B'],'UPI','Bill',date,'split',1);const s=validate(rows);assert.equal(s.total,-10001);assert.equal(s.expense,3335);assert.equal(s.receivable,6666);assert.equal(s.net,-3335);assert.equal(s.wallets['Bank / UPI'],-10001)});
test('split rejects duplicate people',()=>assert.throws(()=>splitRecords(100,['A','A'],'Cash','',date,'id')));
test('custom wallet rename preserves transfer and net',()=>{const rows=[{id:'1',type:'opening',amount:10000,wallet:'Travel',date,created:1},{id:'2',type:'transfer',amount:1000,wallet:'Cash',to:'Travel',date,created:2}];const next=renameWallet(rows,'Travel','Trip');assert.equal(calculate(next).wallets.Trip,11000);assert.equal(calculate(next).total,calculate(rows).total);assert.throws(()=>renameWallet(rows,'Travel','UPI'))});
test('month end recurrence',()=>{assert.equal(nextMonth('2027-01-31',31),'2027-02-28');assert.equal(nextMonth('2027-02-28',31),'2027-03-31')});
test('date ranges',()=>{const rows=splitRecords(900,['A'],'Cash','',date,'id');assert.equal(periodSummary(rows,'2026-12-01','2026-12-31').expense,450);assert.equal(periodSummary(rows,'2026-11-01','2026-11-30').expense,0)});
test('alias self transfer rejected',()=>assert.throws(()=>validate([{type:'transfer',wallet:'UPI',to:'Bank / UPI',amount:100,date,created:1}])));
