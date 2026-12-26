const test=require('node:test');const assert=require('node:assert/strict');const{parseJson}=require('../src');
test('repairs AI JSON',()=>{const r=parseJson("Here: ```json\n{name:'Erfan',age:20,}\n```");assert.equal(r.ok,true);assert.equal(r.data.name,'Erfan');});
test('reports invalid JSON',()=>assert.equal(parseJson('{nope').ok,false));
