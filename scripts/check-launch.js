'use strict';
const assert=require('node:assert/strict');
const catalogue=require('../catalogue-2027.json');
const groups=catalogue.groups||[];
const seminars=groups.flatMap(g=>g.seminars||[]);
const unique=new Set();
assert.equal(groups.length,6,'Six seminar paths should remain present');
assert.equal(seminars.length,47,'Expected 47 published 2027 seminar definitions');
let scheduled=0,undated=0;
for(const item of seminars){
 assert.ok(typeof item.id==='string'&&item.id.length>0,'Missing seminar ID');
 assert.ok(!unique.has(item.id),'Duplicate seminar ID: '+item.id);
 unique.add(item.id);
 assert.ok(item.title&&item.learningOutcomes?.length,'Missing title or learning outcomes: '+item.id);
 assert.ok(Number.isInteger(item.trainingHours)&&item.trainingHours>0,'Missing verified duration: '+item.id);
 for(const key of ['priceEuro','anadFundingEuro','netEuro'])assert.ok(Number.isInteger(item[key])&&item[key]>=0,'Missing valid '+key+': '+item.id);
 assert.equal(item.priceEuro-item.anadFundingEuro,item.netEuro,'Pricing inconsistent: '+item.id);
 assert.ok(item.anadFundingEuro<=item.priceEuro,'Funding exceeds full price: '+item.id);
 if(item.date){
  const m=/^2027-(\d{2})-(\d{2})$/.exec(item.date);
  assert.ok(m,'Invalid 2027 date: '+item.id);
  const day=new Date(item.date+'T12:00:00Z');
  assert.equal(day.toISOString().slice(0,10),item.date,'Nonexistent date: '+item.id);
  scheduled++;
 } else undated++;
}
assert.equal(scheduled,40,'Review scheduled seminar count against latest approved calendar');
assert.equal(undated,7,'Review undated seminar count');
for(const [id,hours,fullPrice,grant,net] of [
 ['manager-07',84,2100,1680,420],
 ['performance-17',30,750,600,150],
 ['performance-18',30,750,600,150],
 ['performance-20',14,350,280,70],
]){
 const item=seminars.find(x=>x.id===id);
 assert.ok(item,'Missing special programme: '+id);
 assert.deepEqual([item.trainingHours,item.priceEuro,item.anadFundingEuro,item.netEuro],[hours,fullPrice,grant,net]);
}
console.log('PASS: 47 seminar definitions across 6 paths, 40 dates, 7 pending dates, approved fees and durations.');
