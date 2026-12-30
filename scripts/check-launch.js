'use strict';
const assert=require('node:assert/strict');
const catalogue=require('../catalogue-2027.json');
const groups=catalogue.groups||[];
const seminars=groups.flatMap(g=>g.seminars||[]);
const unique=new Set();
assert.equal(groups.length,6,'Six seminar paths should remain present');
assert.equal(seminars.length,71,'Expected 71 published 2027 seminar definitions');
assert.equal(seminars.filter(x=>x.catalogueNumber>47).length,24);
let scheduled=0,undated=0;
for(const item of seminars){
 assert.ok(typeof item.id==='string'&&item.id.length>0,'Missing seminar ID');
 assert.ok(!unique.has(item.id),'Duplicate seminar ID: '+item.id);
 unique.add(item.id);
 assert.ok(item.title&&item.learningOutcomes?.length,'Missing title or learning outcomes: '+item.id);
 assert.ok(Number.isInteger(item.trainingHours)&&item.trainingHours>0,'Missing verified duration: '+item.id);
 if(item.catalogueNumber>47){
  assert.equal(item.trainingHours,7);if(item.catalogueNumber<=67)assert.equal(item.date,null);
  for(const key of ['priceEuro','anadFundingEuro','netEuro'])assert.equal(item[key],null,'New unconfirmed amount must remain null: '+item.id);
 }else{
  for(const key of ['priceEuro','anadFundingEuro','netEuro'])assert.ok(Number.isInteger(item[key])&&item[key]>=0,'Missing valid '+key+': '+item.id);
  assert.equal(item.priceEuro-item.anadFundingEuro,item.netEuro,'Pricing inconsistent: '+item.id);
  assert.ok(item.anadFundingEuro<=item.priceEuro,'Funding exceeds full price: '+item.id);
 }
 if(item.date){
  const m=/^2027-(\d{2})-(\d{2})$/.exec(item.date);
  assert.ok(m,'Invalid 2027 date: '+item.id);
  const day=new Date(item.date+'T12:00:00Z');
  assert.equal(day.toISOString().slice(0,10),item.date,'Nonexistent date: '+item.id);
  scheduled++;
 } else undated++;
}
assert.equal(scheduled,45,'Review scheduled seminar count against latest approved calendar');
assert.equal(undated,26,'Review undated seminar count');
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
const lifelong=seminars.find(x=>x.id==='manager-07');
assert.deepEqual(lifelong.onlineDates,["2027-02-09","2027-02-11","2027-02-16","2027-02-18","2027-02-23","2027-02-25","2027-03-02","2027-03-04","2027-03-09","2027-03-11","2027-03-16","2027-03-18","2027-03-23","2027-03-26","2027-03-30","2027-04-02","2027-04-06","2027-04-08","2027-04-13","2027-04-15","2027-04-20","2027-04-22","2027-04-27","2027-04-29"]);
assert.equal(lifelong.date,lifelong.onlineDates[0]);
assert.equal(lifelong.onlineTime,'12:00–15:15');
assert.equal(lifelong.inPersonMeetingsPending,2);
for(const [id,date] of [["performance-31","2027-02-10"],["sales-04","2027-03-10"],["performance-32","2027-05-27"],["performance-33","2027-06-17"]]) {
 const item=seminars.find(x=>x.id===id);
 assert.equal(item.date,date);assert.equal(item.instructor,'Πόλυς Ξιναρής');assert.equal(item.durationIndicative,true);
 assert.ok(item.description&&item.audience&&item.courseContent?.length&&item.method);
}
console.log('PASS: 71 seminar definitions across 6 paths, 45 dates, 26 pending dates, 24 unconfirmed fees kept null.');
