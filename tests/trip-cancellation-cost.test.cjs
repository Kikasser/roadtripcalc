const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const path=require('node:path');const context={module:{exports:{}},console};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../site/trip-cancellation-cost.js'),'utf8'),context);const {calculate}=context.module.exports;
const v={paid:800,refund:350,cancel:50,remain:250,change:600,extra:80,recover:0};assert.equal(calculate(v)[1],380);assert.equal(calculate(v)[4],130);assert.equal(calculate({...v,refund:801}),null);
console.log("trip-cancellation-cost regression passed");
