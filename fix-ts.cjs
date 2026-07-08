const fs = require('fs');

// 1. Fix missing 'certifications: []' in companies.ts dummy data
let companiesData = fs.readFileSync('src/data/companies.ts', 'utf-8');
// Only append if it's a dummy company (it has tags, so we can append right before tags or socialMedia)
// The dummy companies have `socialMedia: {},` but no certifications. Let's replace `socialMedia: {},` with `certifications: [],\n    socialMedia: {},`
companiesData = companiesData.replace(/socialMedia: \{\},/g, 'certifications: [],\n    socialMedia: {},');
fs.writeFileSync('src/data/companies.ts', companiesData);
console.log('Fixed certifications in companies.ts');

// 2. Fix CompanyCard imports
let cc = fs.readFileSync('src/components/CompanyCard.tsx', 'utf-8');
cc = cc.replace(/ArrowUpRight,\s*/g, '');
cc = cc.replace(/,\s*TrendingUp/g, '');
cc = cc.replace(/TrendingUp,\s*/g, '');
cc = cc.replace(/ArrowUpRight/g, '');
fs.writeFileSync('src/components/CompanyCard.tsx', cc);

// 3. Fix Navbar imports
let nav = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');
nav = nav.replace(/Zap,\s*/g, '');
nav = nav.replace(/,\s*ChevronDown/g, '');
nav = nav.replace(/ChevronDown,\s*/g, '');
fs.writeFileSync('src/components/Navbar.tsx', nav);

// 4. Fix ThemeContext imports
let tc = fs.readFileSync('src/context/ThemeContext.tsx', 'utf-8');
tc = tc.replace(/import React, \{/g, 'import {');
tc = tc.replace(/import \{ createContext, useContext, useState, ReactNode \}/, 'import { createContext, useContext, useState } from "react";\nimport type { ReactNode }');
fs.writeFileSync('src/context/ThemeContext.tsx', tc);

// 5. Fix AnalyticsPage imports
let ap = fs.readFileSync('src/pages/AnalyticsPage.tsx', 'utf-8');
ap = ap.replace(/TrendingUp,\s*/g, '');
ap = ap.replace(/,\s*TrendingUp/g, '');
fs.writeFileSync('src/pages/AnalyticsPage.tsx', ap);

// 6. Fix IndustriesPage imports
let ip = fs.readFileSync('src/pages/IndustriesPage.tsx', 'utf-8');
ip = ip.replace(/,\s*ChevronRight/g, '');
ip = ip.replace(/ChevronRight,\s*/g, '');
fs.writeFileSync('src/pages/IndustriesPage.tsx', ip);

// 7. Fix LandingPage imports
let lp = fs.readFileSync('src/pages/LandingPage.tsx', 'utf-8');
lp = lp.replace(/ArrowRight,\s*/g, '');
lp = lp.replace(/TrendingUp,\s*/g, '');
lp = lp.replace(/Globe,\s*/g, '');
lp = lp.replace(/Building2,\s*/g, '');
lp = lp.replace(/Zap,\s*/g, '');
lp = lp.replace(/BarChart3,\s*/g, '');
// Handle trailing commas or single items just in case
lp = lp.replace(/,\s*ArrowRight/g, '');
lp = lp.replace(/,\s*TrendingUp/g, '');
lp = lp.replace(/,\s*Globe/g, '');
lp = lp.replace(/,\s*Building2/g, '');
lp = lp.replace(/,\s*Zap/g, '');
lp = lp.replace(/,\s*BarChart3/g, '');
fs.writeFileSync('src/pages/LandingPage.tsx', lp);

console.log('Fixed unused imports');
