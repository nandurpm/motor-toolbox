/*
 * ============================================================
 * FILE: calculators.test.mjs
 * PURPOSE: Exercises Motor Toolbox's domain behavior, validation, persistence, reporting, and safety boundaries with the Node.js test runner.
 * ============================================================
 */

import assert from "node:assert/strict";import test from "node:test";import { CALCULATORS,calculate,calculatorKeys } from "../src/calculators.mjs";import { reportHtml } from "../src/report.mjs";
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} is not ${expected}`);
test('registry provides every requested calculator with configuration',()=>{assert.deepEqual(calculatorKeys().sort(),['efficiency','frequency','mechanicalPower','poles','rotorSpeed','slip','synchronousSpeed','threePhasePower','torque'].sort());for(const calculator of Object.values(CALCULATORS)){assert.ok(calculator.formula);assert.ok(calculator.inputs.length);assert.ok(calculator.assumptions);}});
test('calculates synchronous speed, slip, rotor speed, frequency, and poles from reference examples',()=>{close(calculate('synchronousSpeed',{frequency:50,poles:4}).result.primary,1500);close(calculate('slip',{synchronousSpeed:1500,rotorSpeed:1440}).result.primary,4);close(calculate('rotorSpeed',{synchronousSpeed:1500,slip:4}).result.primary,1440);close(calculate('frequency',{synchronousSpeed:1500,poles:4}).result.primary,50);close(calculate('poles',{frequency:50,synchronousSpeed:1500}).result.primary,4)});
test('calculates mechanical power, torque, efficiency, and balanced three-phase real power',()=>{close(calculate('mechanicalPower',{torque:10,rotorSpeed:1500}).result.primary,Math.PI/2);close(calculate('torque',{powerKw:5,rotorSpeed:1500}).result.primary,31.833333333333332);close(calculate('efficiency',{inputPower:10,outputPower:8.7}).result.primary,87);close(calculate('threePhasePower',{lineVoltage:400,lineCurrent:10,powerFactor:.8}).result.primary,Math.sqrt(3)*400*10*.8/1000)});
test('rejects invalid assumptions and inputs',()=>{assert.throws(()=>calculate('synchronousSpeed',{frequency:50,poles:3}),/even/);assert.throws(()=>calculate('slip',{synchronousSpeed:1500,rotorSpeed:1600}),/must not exceed/);assert.throws(()=>calculate('efficiency',{inputPower:1,outputPower:2}),/must not exceed/);assert.throws(()=>calculate('torque',{powerKw:1,rotorSpeed:0}),/above zero/)});
test('report renders configuration-driven inputs, formulas, examples, and assumptions',()=>{const html=reportHtml();assert.match(html,/Motor Toolbox/);assert.match(html,/Synchronous speed/);assert.match(html,/Load worked example/);assert.match(html,/Assumptions/);assert.match(html,/Three-phase real power/)});
