// Verified daily solar equipment price benchmarks in Pakistan
// Automatically updated every 12:00 at night (Midnight PKT)
// Sourced from Hall Road Lahore, Saddar Karachi, College Road Rawalpindi, and authorized distributors.
// NOTE: CUSTOMER & DEALER ADS ARE 100% PROTECTED AND NEVER ALTERED BY THIS BENCHMARK UPDATE.
import { getPakistanDateDetails } from '../lib/dateUtils.js';
import { AUTO_FETCHED_RATES } from './autoFetchedRates.js';

const _currentPkt = getPakistanDateDetails();

export const TODAY_DATE_STR = _currentPkt.todayStr;
export const LAST_MIDNIGHT_UPDATE = _currentPkt.lastMidnightStr;
export const LAST_UPDATE_ISO = _currentPkt.iso;

// Islamabad Ready Stock Daily Sheets Comparison (16-Sep vs 15-Sep/14-Sep 2026)
export const ISLAMABAD_DAILY_SHEETS = {
  "05-Oct-2026": {
      "date": "05-October-2026",
      "label": "05-Oct-2026 (Ready Stock)",
      "rates": [
            {
                  "brand": "LONGi",
                  "model": "645W x10 BF",
                  "rate": 43.25,
                  "prevRate": 43.5,
                  "change": -0.25,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Canadian Solar",
                  "model": "590W",
                  "rate": 40.5,
                  "prevRate": 41.4,
                  "change": -0.9,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Canadian Solar",
                  "model": "625W",
                  "rate": 41.0,
                  "prevRate": 41.25,
                  "change": -0.25,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Jinko Solar",
                  "model": "585W",
                  "rate": 39.25,
                  "prevRate": 39.75,
                  "change": -0.5,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Jinko Solar",
                  "model": "645W BF",
                  "rate": 40.15,
                  "prevRate": 41.0,
                  "change": -0.85,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "JA Solar",
                  "model": "625W",
                  "rate": 38.0,
                  "prevRate": 38.5,
                  "change": -0.5,
                  "status": "down",
                  "badge": "Ready Stock",
                  "note": "Ready Stock"
            },
            {
                  "brand": "JA Solar",
                  "model": "585W",
                  "rate": 38.5,
                  "prevRate": 38.75,
                  "change": -0.25,
                  "status": "down",
                  "badge": "Ready Stock",
                  "note": "Ready Stock"
            },
            {
                  "brand": "Astronergy",
                  "model": "590W",
                  "rate": 38.0,
                  "prevRate": 38.25,
                  "change": -0.25,
                  "status": "down",
                  "badge": "Delivery from G-13",
                  "delivery": "G-13 Islamabad",
                  "note": "Delivery from G-13"
            },
            {
                  "brand": "Astronergy",
                  "model": "625W",
                  "rate": 38.5,
                  "prevRate": 38.5,
                  "change": 0,
                  "status": "stable",
                  "badge": "Booking available",
                  "note": "Booking available"
            },
            {
                  "brand": "Astronergy",
                  "model": "720W",
                  "rate": 39.0,
                  "prevRate": 39.0,
                  "change": 0,
                  "status": "stable",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Aiko",
                  "model": "665W",
                  "rate": 42.5,
                  "prevRate": 43.5,
                  "change": -1.0,
                  "status": "down",
                  "badge": "Delivery from T-Chowk, Rawat",
                  "delivery": "T-Chowk, Rawat",
                  "note": "Delivery from T-Chowk, Rawat"
            },
            {
                  "brand": "Inverex",
                  "model": "620W",
                  "rate": 42.5,
                  "prevRate": 42.5,
                  "change": 0,
                  "status": "stable",
                  "badge": "With Warranty Card",
                  "warranty": "Official Warranty Card Included"
            },
            {
                  "brand": "Korean",
                  "model": "585W",
                  "rate": 37.0,
                  "prevRate": 37.0,
                  "change": 0,
                  "status": "stable",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Korean",
                  "model": "645W ABC",
                  "rate": 39.0,
                  "prevRate": 39.0,
                  "change": 0,
                  "status": "stable",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "Korean",
                  "model": "715W",
                  "rate": 37.25,
                  "prevRate": 37.25,
                  "change": 0,
                  "status": "stable",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "TCL",
                  "model": "720W",
                  "rate": 38.0,
                  "prevRate": 38.0,
                  "change": 0,
                  "status": "stable",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "OSDA",
                  "model": "585W",
                  "rate": 35.65,
                  "prevRate": 35.75,
                  "change": -0.1,
                  "status": "down",
                  "badge": "Ready Stock"
            },
            {
                  "brand": "LEFN",
                  "model": "640W",
                  "rate": 33.5,
                  "prevRate": 33.5,
                  "change": 0,
                  "status": "stable",
                  "badge": "Lowest Rate in PK"
            }
      ],
      "inverterRates": [
            {
                  "brand": "LCD Series",
                  "model": "6KW LCD Hybrid Inverter",
                  "capacity": "6.0 kW",
                  "type": "Hybrid Single Phase LCD Series",
                  "rate": 195000,
                  "prevRate": 195000,
                  "change": 0,
                  "status": "new",
                  "badge": "6KW LCD Series",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "8KW LCD Hybrid Inverter",
                  "capacity": "8.0 kW",
                  "type": "Dual MPPT Hybrid LCD Series",
                  "rate": 297000,
                  "prevRate": 297000,
                  "change": 0,
                  "status": "new",
                  "badge": "8KW LCD Series",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "10KW LCD Hybrid Inverter",
                  "capacity": "10.0 kW",
                  "type": "High Power Hybrid LCD Series",
                  "rate": 372000,
                  "prevRate": 372000,
                  "change": 0,
                  "status": "new",
                  "badge": "10KW LCD Series",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "12KW LCD SP Hybrid Inverter",
                  "capacity": "12.0 kW Single Phase",
                  "type": "Single Phase (SP) High Capacity Hybrid",
                  "rate": 410000,
                  "prevRate": 410000,
                  "change": 0,
                  "status": "new",
                  "badge": "12KW Single Phase SP",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "12KW 3-PHASE LCD Solar Inverter",
                  "capacity": "12.0 kW (3-Phase)",
                  "type": "Three Phase Hybrid Commercial LCD",
                  "rate": 475000,
                  "prevRate": 475000,
                  "change": 0,
                  "status": "new",
                  "badge": "12KW 3-Phase LCD",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "15KW 3-PHASE LCD Solar Inverter",
                  "capacity": "15.0 kW (3-Phase)",
                  "type": "Three Phase Commercial LCD Inverter",
                  "rate": 575000,
                  "prevRate": 575000,
                  "change": 0,
                  "status": "new",
                  "badge": "15KW 3-Phase LCD",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "LCD Series",
                  "model": "20KW 3-PHASE LCD Solar Inverter",
                  "capacity": "20.0 kW (3-Phase)",
                  "type": "Commercial Heavy 3-Phase LCD Inverter",
                  "rate": 745000,
                  "prevRate": 745000,
                  "change": 0,
                  "status": "new",
                  "badge": "20KW 3-Phase LCD",
                  "warranty": "Official Warranty",
                  "popular": true
            },
            {
                  "brand": "Solis",
                  "model": "SOLIS 06KW PLUS Hybrid Inverter",
                  "capacity": "6.0 kW Plus",
                  "type": "Single Phase Dual MPPT Hybrid (Plus)",
                  "rate": 207000,
                  "prevRate": 207000,
                  "change": 0,
                  "status": "new",
                  "badge": "Solis 6KW Plus ⭕️",
                  "warranty": "5 Years Official Warranty",
                  "popular": true
            },
            {
                  "brand": "Solis",
                  "model": "SOLIS 08KW PLUS Hybrid Inverter",
                  "capacity": "8.0 kW Plus",
                  "type": "Dual MPPT High Yield Hybrid (Plus)",
                  "rate": 308000,
                  "prevRate": 308000,
                  "change": 0,
                  "status": "new",
                  "badge": "Solis 8KW Plus ⭕️",
                  "warranty": "5 Years Official Warranty",
                  "popular": true
            },
            {
                  "brand": "Solis",
                  "model": "SOLIS 10KW PLUS Hybrid Inverter",
                  "capacity": "10.0 kW Plus",
                  "type": "High Surge Hybrid Inverter (Plus)",
                  "rate": 364000,
                  "prevRate": 364000,
                  "change": 0,
                  "status": "new",
                  "badge": "Solis 10KW Plus ⭕️",
                  "warranty": "5 Years Official Warranty",
                  "popular": true
            },
            {
                  "brand": "GoodWe",
                  "model": "GOODWE 15 KW HV INVERTER - ET MODEL",
                  "capacity": "15.0 kW High Voltage",
                  "type": "High Voltage (HV) 3-Phase Hybrid",
                  "rate": 625000,
                  "prevRate": 625000,
                  "change": 0,
                  "status": "new",
                  "badge": "ET Model HV 15kW",
                  "warranty": "5 Years Official Warranty"
            },
            {
                  "brand": "GoodWe",
                  "model": "GOODWE 30 KW HV INVERTER - ET MODEL",
                  "capacity": "30.0 kW High Voltage",
                  "type": "High Voltage (HV) 3-Phase Hybrid",
                  "rate": 1020000,
                  "prevRate": 1020000,
                  "change": 0,
                  "status": "new",
                  "badge": "ET Model HV 30kW",
                  "warranty": "5 Years Official Warranty"
            },
            {
                  "brand": "GoodWe",
                  "model": "GOODWE 50 KW HV INVERTER",
                  "capacity": "50.0 kW High Voltage",
                  "type": "Commercial High Voltage Hybrid",
                  "rate": 1335000,
                  "prevRate": 1335000,
                  "change": 0,
                  "status": "new",
                  "badge": "Commercial 50kW HV",
                  "warranty": "5 Years Official Warranty"
            },
            {
                  "brand": "GoodWe",
                  "model": "GOODWE 100 KW HV INVERTER",
                  "capacity": "100.0 kW High Voltage",
                  "type": "Heavy Industrial HV Inverter",
                  "rate": null,
                  "prevRate": null,
                  "change": 0,
                  "status": "new",
                  "badge": "Call for Rate",
                  "warranty": "5 Years Official Warranty",
                  "note": "Market Inquire / Booking"
            },
            {
                  "brand": "GoodWe",
                  "model": "GoodWe 15KW Hybrid 3-Phase Low Voltage",
                  "capacity": "15.0 kW Low Voltage",
                  "type": "3-Phase LV Hybrid (48V)",
                  "rate": 595000,
                  "prevRate": 595000,
                  "change": 0,
                  "status": "new",
                  "badge": "15kW LV 3-Phase",
                  "warranty": "5 Years Official Warranty"
            },
            {
                  "brand": "Xenon",
                  "model": "Xenon 6KW Hybrid IP65/66",
                  "capacity": "6.0 kW",
                  "type": "Hybrid IP65/66 Single Phase",
                  "rate": 202000,
                  "prevRate": 205000,
                  "change": -3000,
                  "status": "down",
                  "badge": "IP65/66 Protected",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Xynex",
                  "model": "Xynex 8KW Hybrid IP65/66",
                  "capacity": "8.0 kW",
                  "type": "Hybrid IP65/66 Dual MPPT",
                  "rate": 318000,
                  "prevRate": 318000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP65/66 High Yield",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Xynex",
                  "model": "Xynex 10KW Hybrid IP65/66",
                  "capacity": "10.0 kW",
                  "type": "Hybrid IP65/66 3-Phase/Dual",
                  "rate": 355000,
                  "prevRate": 355000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP65/66 Heavy Duty",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 6.6KW IP66 Hybrid",
                  "capacity": "6.6 kW",
                  "type": "Single Phase Hybrid IP66",
                  "rate": 192000,
                  "prevRate": 195000,
                  "change": -3000,
                  "status": "down",
                  "badge": "IP66 Heavy Weather",
                  "warranty": "5 Years Replacement"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 9.2KW IP66 Hybrid",
                  "capacity": "9.2 kW",
                  "type": "Single Phase High Output IP66",
                  "rate": 295000,
                  "prevRate": 295000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP66 Dual AC",
                  "warranty": "5 Years Replacement"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 11.2KW IP66 Hybrid",
                  "capacity": "11.2 kW",
                  "type": "Single Phase High PV IP66",
                  "rate": 333000,
                  "prevRate": 333000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP66 11.2kW Monster",
                  "warranty": "5 Years Replacement"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 12KW 3P IP66 Hybrid",
                  "capacity": "12.0 kW (3-Phase)",
                  "type": "Three Phase Hybrid IP66",
                  "rate": 485000,
                  "prevRate": 485000,
                  "change": 0,
                  "status": "new",
                  "badge": "12kW 3-Phase IP66",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 15KW 3P IP66 Hybrid",
                  "capacity": "15.0 kW (3-Phase)",
                  "type": "Three Phase Hybrid IP66",
                  "rate": 585000,
                  "prevRate": 585000,
                  "change": 0,
                  "status": "new",
                  "badge": "15kW 3-Phase IP66",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 20KW 3P IP66 Hybrid",
                  "capacity": "20.0 kW (3-Phase)",
                  "type": "Commercial Hybrid IP66",
                  "rate": 750000,
                  "prevRate": 750000,
                  "change": 0,
                  "status": "new",
                  "badge": "20kW 3-Phase Commercial",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 30KW 3P IP66 Hybrid",
                  "capacity": "30.0 kW (3-Phase)",
                  "type": "Commercial Hybrid IP66",
                  "rate": 965000,
                  "prevRate": 965000,
                  "change": 0,
                  "status": "new",
                  "badge": "30kW 3-Phase IP66",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Zapher",
                  "model": "Zapher 50KW 3P IP66 Hybrid",
                  "capacity": "50.0 kW (3-Phase)",
                  "type": "Industrial Hybrid IP66",
                  "rate": 1295000,
                  "prevRate": 1295000,
                  "change": 0,
                  "status": "new",
                  "badge": "50kW IP-66 Flagship",
                  "warranty": "5 Years Warranty"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton Eco 4.5KW IP20",
                  "capacity": "4.5 kW",
                  "type": "Solar Hybrid IP20",
                  "rate": 112000,
                  "prevRate": 112000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Budget 4.5kW Eco",
                  "warranty": "2 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton Eco 6.2KW IP20",
                  "capacity": "6.2 kW",
                  "type": "Solar Hybrid IP20",
                  "rate": 101000,
                  "prevRate": 105000,
                  "change": -4000,
                  "status": "down",
                  "badge": "Best Value 6.2kW",
                  "warranty": "2 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 6.2KW IP20",
                  "capacity": "6.2 kW",
                  "type": "Solar Hybrid IP20 Pure Sine",
                  "rate": 136000,
                  "prevRate": 136000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Standard 6.2kW",
                  "warranty": "2 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 6.5KW IP20",
                  "capacity": "6.5 kW",
                  "type": "Solar Hybrid IP20 High Surge",
                  "rate": 155000,
                  "prevRate": 155000,
                  "change": 0,
                  "status": "new",
                  "badge": "6.5kW High Surge",
                  "warranty": "2 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 8.0KW IP20",
                  "capacity": "8.0 kW",
                  "type": "Solar Hybrid IP20 Dual MPPT",
                  "rate": 175000,
                  "prevRate": 175000,
                  "change": 0,
                  "status": "stable",
                  "badge": "8kW Dual MPPT",
                  "warranty": "2 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 8.5KW IP20",
                  "capacity": "8.5 kW",
                  "type": "Solar Hybrid IP20",
                  "rate": 245000,
                  "prevRate": 245000,
                  "change": 0,
                  "status": "new",
                  "badge": "8.5kW Heavy Inverter",
                  "warranty": "3 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 10KW IP20",
                  "capacity": "10.0 kW",
                  "type": "Solar Hybrid IP20 48V",
                  "rate": 252000,
                  "prevRate": 255000,
                  "change": -3000,
                  "status": "down",
                  "badge": "10kW High Capacity",
                  "warranty": "3 Years Standard"
            },
            {
                  "brand": "Krypton",
                  "model": "Krypton 11.5KW IP20",
                  "capacity": "11.5 kW",
                  "type": "Solar Hybrid IP20 Heavy Duty",
                  "rate": 262000,
                  "prevRate": 262000,
                  "change": 0,
                  "status": "new",
                  "badge": "11.5kW Flagship IP20",
                  "warranty": "3 Years Standard"
            },
            {
                  "brand": "Itel",
                  "model": "1.6kw PV-3200 Hybrid IP54",
                  "capacity": "1.6 kW (PV 3200)",
                  "type": "Hybrid IP54 (Single Source)",
                  "rate": 44000,
                  "prevRate": 44000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Single Source Ready",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Works on single source as well"
            },
            {
                  "brand": "Itel",
                  "model": "3KW Pro PV-4500 Hybrid IP54",
                  "capacity": "3.0 kW (PV 4500)",
                  "type": "Hybrid IP54 Pro",
                  "rate": 78000,
                  "prevRate": 78000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Best Value 3kW",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Works on single source as well"
            },
            {
                  "brand": "Itel",
                  "model": "4KW Pro PV-6000 Hybrid IP54",
                  "capacity": "4.0 kW (PV 6000)",
                  "type": "Hybrid IP54 Pro",
                  "rate": 112000,
                  "prevRate": 113000,
                  "change": -1000,
                  "status": "down",
                  "badge": "Works Single Source",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Works on single source as well"
            },
            {
                  "brand": "Itel",
                  "model": "6KW Pro PV-8000 Hybrid IP54",
                  "capacity": "6.0 kW (PV 8000)",
                  "type": "Hybrid IP54 Pro",
                  "rate": 137000,
                  "prevRate": 138000,
                  "change": -1000,
                  "status": "down",
                  "badge": "Works Single Source",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Works on single source as well"
            },
            {
                  "brand": "Itel",
                  "model": "8KW PV-16000 Hybrid IP54",
                  "capacity": "8.0 kW (PV 16000)",
                  "type": "Hybrid IP54 High PV",
                  "rate": 194000,
                  "prevRate": 194000,
                  "change": 0,
                  "status": "new",
                  "badge": "Booking 26-09-2026",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Booking delivery 26-09-2026. Works on single source"
            },
            {
                  "brand": "Itel",
                  "model": "12KW PV-16000 Hybrid IP54",
                  "capacity": "12.0 kW (PV 16000)",
                  "type": "Hybrid IP54 High PV Commercial",
                  "rate": 264000,
                  "prevRate": 264000,
                  "change": 0,
                  "status": "new",
                  "badge": "Booking 26-09-2026",
                  "warranty": "3-Year Replacement Warranty",
                  "note": "Booking delivery 26-09-2026. Works on single source"
            },
            {
                  "brand": "Itel",
                  "model": "6.6KW PV-13000 Single Phase IP66",
                  "capacity": "6.6 kW (PV 13000)",
                  "type": "Hybrid IP66 Single Phase",
                  "rate": 194000,
                  "prevRate": 194000,
                  "change": 0,
                  "status": "stable",
                  "badge": "IP66 All-Weather",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "8KW PV-16000 3-Phase IP66",
                  "capacity": "8.0 kW (PV 16000)",
                  "type": "Hybrid IP66 3-Phase",
                  "rate": 380000,
                  "prevRate": 380000,
                  "change": 0,
                  "status": "stable",
                  "badge": "IP66 3-Phase Heavy",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Inverex",
                  "model": "Nitrox 6kW Single Phase 48V",
                  "capacity": "6.0 kW",
                  "type": "Hybrid On/Off-Grid",
                  "rate": 266000,
                  "prevRate": 266000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Pakistan #1 Hybrid",
                  "warranty": "5 Yrs Replacement"
            },
            {
                  "brand": "Inverex",
                  "model": "Nitrox 10kW Three Phase",
                  "capacity": "10.0 kW",
                  "type": "Hybrid 3-Phase",
                  "rate": 465000,
                  "prevRate": 460000,
                  "change": 5000,
                  "status": "up",
                  "badge": "Heavy Residential",
                  "warranty": "5 Yrs Replacement"
            },
            {
                  "brand": "Inverex",
                  "model": "Nitrox 12kW Commercial",
                  "capacity": "12.0 kW",
                  "type": "Hybrid 3-Phase Commercial",
                  "rate": 549000,
                  "prevRate": 549000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Commercial Grade",
                  "warranty": "5 Yrs Warranty"
            },
            {
                  "brand": "Huawei",
                  "model": "SUN2000-10KTL-M1 (10kW 3-Phase)",
                  "capacity": "10.0 kW",
                  "type": "Smart String On-Grid",
                  "rate": 323000,
                  "prevRate": 318000,
                  "change": 5000,
                  "status": "up",
                  "badge": "AI Smart AFCI",
                  "warranty": "5 / 10 Yrs Warranty"
            }
      ],
      "batteryRates": [
            {
                  "brand": "Daewoo",
                  "model": "Daewoo 25.6V 100Ah Wall Mounted LiFePO4",
                  "distributor": "Authorized Distributor N-Tech",
                  "capacity": "2.56 kWh (25.6V 100Ah)",
                  "type": "Wall Mounted LiFePO4 (6000+ Cycles, 1C Discharge)",
                  "rate": 120000,
                  "prevRate": 120000,
                  "change": 0,
                  "status": "new",
                  "badge": "N-Tech Official",
                  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
                  "serviceSupport": "Authorized Service Center, 26-Number, Islamabad",
                  "note": "6000+ Life Cycle | 1C Discharge | Wall Mounted | Authorized Service Center, 26-Number Islamabad",
                  "popular": true
            },
            {
                  "brand": "Daewoo",
                  "model": "Daewoo 51.2V 100Ah Wall Mounted LiFePO4",
                  "distributor": "Authorized Distributor N-Tech",
                  "capacity": "5.12 kWh (51.2V 100Ah)",
                  "type": "Wall Mounted LiFePO4 (6000+ Cycles, 1C Discharge)",
                  "rate": 213000,
                  "prevRate": 213000,
                  "change": 0,
                  "status": "new",
                  "badge": "N-Tech Official",
                  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
                  "serviceSupport": "Authorized Service Center, 26-Number, Islamabad",
                  "note": "6000+ Life Cycle | 1C Discharge | Wall Mounted | Authorized Service Center, 26-Number Islamabad",
                  "popular": true
            },
            {
                  "brand": "Daewoo",
                  "model": "Daewoo 51.2V 200Ah Trolley Type LiFePO4",
                  "distributor": "Authorized Distributor N-Tech",
                  "capacity": "10.24 kWh (51.2V 200Ah)",
                  "type": "Trolley Type LiFePO4 (6000+ Cycles, 1C Discharge)",
                  "rate": 420000,
                  "prevRate": 420000,
                  "change": 0,
                  "status": "new",
                  "badge": "Trolley Type 10.24kWh",
                  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
                  "serviceSupport": "Authorized Service Center, 26-Number, Islamabad",
                  "note": "6000+ Life Cycle | 1C Discharge | Trolley Type | Authorized Service Center, 26-Number Islamabad",
                  "popular": true
            },
            {
                  "brand": "Daewoo",
                  "model": "Daewoo 51.2V 314Ah LiFePO4",
                  "distributor": "Authorized Distributor N-Tech",
                  "capacity": "16.08 kWh (51.2V 314Ah)",
                  "type": "High Capacity LiFePO4 (6000+ Cycles, 1C Discharge)",
                  "rate": null,
                  "priceDisplay": "Coming Soon",
                  "prevRate": null,
                  "change": 0,
                  "status": "new",
                  "badge": "Coming Soon",
                  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
                  "serviceSupport": "Authorized Service Center, 26-Number, Islamabad",
                  "note": "6000+ Life Cycle | 1C Discharge | Authorized Service Center, 26-Number Islamabad",
                  "popular": false
            },
            {
                  "brand": "Lithium Storage",
                  "model": "5KW LITHIUM IP-20 Battery",
                  "capacity": "5.0 kW / 5.12 kWh (48V 100Ah)",
                  "type": "LiFePO4 Lithium IP-20 Modular",
                  "rate": 257000,
                  "prevRate": 257000,
                  "change": 0,
                  "status": "new",
                  "badge": "5KW Lithium IP-20",
                  "warranty": "5 Years Official Replacement",
                  "popular": true
            },
            {
                  "brand": "Lithium Storage",
                  "model": "16KW LITHIUM IP-65 Battery",
                  "capacity": "16.0 kW High Capacity Outdoor",
                  "type": "Heavy Duty Outdoor IP-65 LiFePO4",
                  "rate": 720000,
                  "prevRate": 720000,
                  "change": 0,
                  "status": "new",
                  "badge": "16KW Lithium IP-65",
                  "warranty": "5 Years Official Replacement",
                  "popular": true
            },
            {
                  "brand": "Zilo Energy",
                  "model": "Zilo Nexa 2.5kW LiFePO4 Battery",
                  "capacity": "2.5 kW / 2560Wh",
                  "type": "Nexa Series LiFePO4 Battery",
                  "rate": 135000,
                  "prevRate": 135000,
                  "change": 0,
                  "status": "new",
                  "badge": "Made in Pakistan 🇵🇰",
                  "warranty": "Zilo Official Warranty",
                  "note": "Reliable Backup Power Solutions | Made in Pakistan"
            },
            {
                  "brand": "Zilo Energy",
                  "model": "Zilo 5kW Nexa Smart LiFePO4 Battery",
                  "capacity": "5.0 kW / 5120Wh (Smart BMS)",
                  "type": "Nexa Series Smart LiFePO4",
                  "rate": 225000,
                  "prevRate": 225000,
                  "change": 0,
                  "status": "new",
                  "badge": "5kW Nexa Smart 🇵🇰",
                  "warranty": "Zilo Official Warranty",
                  "note": "Reliable Backup Power Solutions | Made in Pakistan",
                  "popular": true
            },
            {
                  "brand": "Zilo Energy",
                  "model": "Zilo 16kW Nexa Smart LiFePO4 Battery",
                  "capacity": "16.0 kW High Capacity Smart BMS",
                  "type": "Nexa Series Commercial Smart LiFePO4",
                  "rate": 580000,
                  "prevRate": 580000,
                  "change": 0,
                  "status": "new",
                  "badge": "16kW Nexa Smart 🇵🇰",
                  "warranty": "Zilo Official Warranty",
                  "note": "Reliable Backup Power Solutions | Made in Pakistan",
                  "popular": true
            },
            {
                  "brand": "Zilo Energy",
                  "model": "Zilo 12V Nexa Cube (12.8V | 100Ah | 1280Wh)",
                  "capacity": "12.8V | 100Ah | 1280Wh",
                  "type": "Nexa Cube Series LiFePO4",
                  "rate": 65000,
                  "prevRate": 65000,
                  "change": 0,
                  "status": "new",
                  "badge": "12V 100Ah Cube 🇵🇰",
                  "warranty": "Zilo Official Warranty",
                  "note": "Nexa Cube Series 1280Wh | Made in Pakistan",
                  "popular": true
            },
            {
                  "brand": "Zilo Energy",
                  "model": "Zilo 24V Nexa Cube (25.6V | 100Ah | 2560Wh)",
                  "capacity": "25.6V | 100Ah | 2560Wh",
                  "type": "Nexa Cube Series LiFePO4",
                  "rate": 108000,
                  "prevRate": 108000,
                  "change": 0,
                  "status": "new",
                  "badge": "24V 100Ah Cube 🇵🇰",
                  "warranty": "Zilo Official Warranty",
                  "note": "Nexa Cube Series 2560Wh | Made in Pakistan",
                  "popular": true
            },
            {
                  "brand": "GoodWe",
                  "model": "GoodWe 05-Kwh HV Lithium Battery",
                  "capacity": "5.0 kWh High Voltage",
                  "type": "High Voltage (HV) LiFePO4",
                  "rate": 255000,
                  "prevRate": 255000,
                  "change": 0,
                  "status": "new",
                  "badge": "05-kWh HV Module",
                  "warranty": "10 Years Official Warranty",
                  "note": "Modular High Voltage Stack"
            },
            {
                  "brand": "GoodWe",
                  "model": "GoodWe BDU (Battery Disconnect Unit)",
                  "capacity": "Master BMS & Safety Disconnect",
                  "type": "High Voltage Master Control BDU",
                  "rate": 305000,
                  "prevRate": 305000,
                  "change": 0,
                  "status": "new",
                  "badge": "HV Master Control BDU",
                  "warranty": "10 Years Official Warranty",
                  "note": "BDU for GoodWe HV Stacks"
            },
            {
                  "brand": "GoodWe",
                  "model": "GoodWe 16KWh IP65 Battery (Low Voltage)",
                  "capacity": "16.0 kWh (48V Low Voltage)",
                  "type": "Outdoor IP65 Low Voltage LiFePO4",
                  "rate": 580000,
                  "prevRate": 580000,
                  "change": 0,
                  "status": "new",
                  "badge": "16kWh IP65 Outdoor",
                  "warranty": "10 Years Official Warranty",
                  "note": "Low Voltage 48V High Capacity"
            },
            {
                  "brand": "Lithium",
                  "model": "25.6V 100Ah 3.0 IP20",
                  "capacity": "25.6V 100Ah (2.56 kWh)",
                  "type": "Lithium LiFePO4 IP20",
                  "rate": 127000,
                  "prevRate": 127000,
                  "change": 0,
                  "status": "new",
                  "badge": "5-Yr Repl + 10-Yr Serv",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "25.6V 100Ah 3.1 IP20",
                  "capacity": "25.6V 100Ah (2.56 kWh)",
                  "type": "Lithium LiFePO4 IP20 v3.1",
                  "rate": 130000,
                  "prevRate": 130000,
                  "change": 0,
                  "status": "new",
                  "badge": "5-Yr Repl + 10-Yr Serv",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 100Ah 6.0 IP20",
                  "capacity": "51.2V 100Ah (5.12 kWh)",
                  "type": "Lithium LiFePO4 IP20 v6.0",
                  "rate": 218000,
                  "prevRate": 218000,
                  "change": 0,
                  "status": "new",
                  "badge": "5.12kWh Best Value",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 100Ah 6.11 IP20",
                  "capacity": "51.2V 100Ah (5.12 kWh)",
                  "type": "Lithium LiFePO4 IP20 v6.11",
                  "rate": 227000,
                  "prevRate": 227000,
                  "change": 0,
                  "status": "new",
                  "badge": "Smart BMS v6.11",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 200Ah IP20",
                  "capacity": "51.2V 200Ah (10.24 kWh)",
                  "type": "Lithium LiFePO4 IP20",
                  "rate": 435000,
                  "prevRate": 435000,
                  "change": 0,
                  "status": "new",
                  "badge": "10.24kWh Mega Bank",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 314Ah IP20",
                  "capacity": "51.2V 314Ah (16.0 kWh)",
                  "type": "Lithium LiFePO4 IP20 Heavy",
                  "rate": 575000,
                  "prevRate": 575000,
                  "change": 0,
                  "status": "new",
                  "badge": "16kWh Commercial Bank",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 628Ah IP20",
                  "capacity": "51.2V 628Ah (32.15 kWh)",
                  "type": "Lithium LiFePO4 IP20 Industrial",
                  "rate": 1100000,
                  "prevRate": 1100000,
                  "change": 0,
                  "status": "new",
                  "badge": "32kWh Heavy Industrial",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "25.6V 100Ah IP54",
                  "capacity": "25.6V 100Ah (2.56 kWh)",
                  "type": "Lithium LiFePO4 IP54 Weatherproof",
                  "rate": 135000,
                  "prevRate": 135000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP54 Weatherproof",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Lithium",
                  "model": "51.2V 100Ah IP54",
                  "capacity": "51.2V 100Ah (5.12 kWh)",
                  "type": "Lithium LiFePO4 IP54 Weatherproof",
                  "rate": 230000,
                  "prevRate": 230000,
                  "change": 0,
                  "status": "new",
                  "badge": "IP54 Weatherproof",
                  "warranty": "5-Year Replacement + 10-Year Service"
            },
            {
                  "brand": "Itel",
                  "model": "Itel IP-20 Lithium 12V 100Ah",
                  "capacity": "12V 100Ah (1.28 kWh)",
                  "type": "Lithium LiFePO4 (IP20)",
                  "rate": 56500,
                  "prevRate": 58000,
                  "change": -1500,
                  "status": "down",
                  "badge": "12V Lithium 100Ah",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "Itel IP-20 Lithium 25V 100Ah",
                  "capacity": "25V 100Ah (2.56 kWh)",
                  "type": "Lithium LiFePO4 (IP20)",
                  "rate": 123000,
                  "prevRate": 124000,
                  "change": -1000,
                  "status": "down",
                  "badge": "25V 100Ah Lithium",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "Itel IP-20 Lithium 51V 100Ah",
                  "capacity": "51V 100Ah (5.12 kWh)",
                  "type": "Lithium LiFePO4 (IP20)",
                  "rate": 218000,
                  "prevRate": 220000,
                  "change": -2000,
                  "status": "down",
                  "badge": "5.12kWh Best Seller",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "Itel IP-20 Lithium 51V 200Ah",
                  "capacity": "51V 200Ah (10.24 kWh)",
                  "type": "Lithium LiFePO4 (IP20)",
                  "rate": 445000,
                  "prevRate": 450000,
                  "change": -5000,
                  "status": "down",
                  "badge": "10.24kWh High Bank",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "Itel IP-20 Lithium 51V 314Ah",
                  "capacity": "51V 314Ah (16.0 kWh)",
                  "type": "Lithium LiFePO4 (IP20)",
                  "rate": 585000,
                  "prevRate": 590000,
                  "change": -5000,
                  "status": "down",
                  "badge": "16kWh Commercial Bank",
                  "warranty": "5-Year Replacement Warranty"
            },
            {
                  "brand": "Phoenix",
                  "model": "TX 2500 Tubular (230Ah)",
                  "capacity": "12V 230Ah (27 Plates)",
                  "type": "Tall Tubular Deep Cycle",
                  "rate": 51500,
                  "prevRate": 50000,
                  "change": 1500,
                  "status": "up",
                  "badge": "Top Tubular 27-Plates",
                  "warranty": "1 Year Replacement"
            },
            {
                  "brand": "Phoenix",
                  "model": "TX 1800 Tubular (185Ah)",
                  "capacity": "12V 185Ah (21 Plates)",
                  "type": "Tall Tubular Deep Cycle",
                  "rate": 41500,
                  "prevRate": 41500,
                  "change": 0,
                  "status": "stable",
                  "badge": "Best Value Tubular",
                  "warranty": "1 Year Replacement"
            }
      ],
      "essRates": [
            {
                  "brand": "Itel",
                  "model": "Power Tank 500W / 1KWh",
                  "capacity": "500W Output / 1kWh LiFePO4",
                  "type": "Portable ESS / Solar Generator",
                  "rate": 66000,
                  "prevRate": 65000,
                  "change": 1000,
                  "status": "up",
                  "badge": "Portable Power Tank",
                  "warranty": "3-Year Replacement Warranty"
            },
            {
                  "brand": "Itel",
                  "model": "3.6KW + 8KWh ESS All-in-One",
                  "capacity": "3.6kW Inverter + 8kWh Storage",
                  "type": "All-in-One Energy Storage Cabinet",
                  "rate": null,
                  "prevRate": null,
                  "change": 0,
                  "status": "new",
                  "badge": "Call for Rate",
                  "warranty": "5-Year Replacement Warranty",
                  "note": "Integrated All-in-One Cabinet"
            },
            {
                  "brand": "Itel",
                  "model": "Battery Management Unit - BMU",
                  "capacity": "High Voltage Master Control",
                  "type": "BMU Master Control Unit",
                  "rate": 230000,
                  "prevRate": 230000,
                  "change": 0,
                  "status": "new",
                  "badge": "HV Master BMU",
                  "warranty": "5-Year Replacement Warranty"
            }
      ],
      "cableRates": [
            {
                  "brand": "Fast Cables",
                  "model": "4mm\u00b2 Pure Copper DC Solar Cable",
                  "capacity": "1500V DC Tinned Pure Copper",
                  "type": "TUV Certified XLPO Double Insulated",
                  "rate": 225,
                  "prevRate": 225,
                  "change": 0,
                  "status": "stable",
                  "badge": "TUV Certified",
                  "warranty": "25 Yrs UV Rating"
            },
            {
                  "brand": "Fast Cables",
                  "model": "6mm\u00b2 Pure Copper DC Solar Cable",
                  "capacity": "1500V DC Tinned Pure Copper",
                  "type": "TUV Certified XLPO Double Insulated",
                  "rate": 310,
                  "prevRate": 310,
                  "change": 0,
                  "status": "stable",
                  "badge": "Low Resistance",
                  "warranty": "25 Yrs UV Rating"
            },
            {
                  "brand": "Pakistan Cables",
                  "model": "4mm\u00b2 DC Double Insulated XLPO",
                  "capacity": "1500V DC Tinned Copper",
                  "type": "TUV Certified Double Insulated",
                  "rate": 235,
                  "prevRate": 235,
                  "change": 0,
                  "status": "stable",
                  "badge": "Pure Copper 99.9%",
                  "warranty": "25 Yrs UV Life"
            },
            {
                  "brand": "Pakistan Cables",
                  "model": "6mm\u00b2 DC Double Insulated XLPO",
                  "capacity": "1500V DC Tinned Copper",
                  "type": "TUV Certified Double Insulated",
                  "rate": 325,
                  "prevRate": 325,
                  "change": 0,
                  "status": "stable",
                  "badge": "Low Loss Heavy Gauge",
                  "warranty": "25 Yrs UV Life"
            },
            {
                  "brand": "MCI Cables",
                  "model": "4mm\u00b2 / 6mm\u00b2 Tinned Copper Solar Wire",
                  "capacity": "1500V DC Rating",
                  "type": "Flame Retardant DC Cable",
                  "rate": 215,
                  "prevRate": 215,
                  "change": 0,
                  "status": "stable",
                  "badge": "MCI Quality Copper",
                  "warranty": "25 Yrs UV Life"
            },
            {
                  "brand": "JUKAI",
                  "model": "4mm\u00b2 / 6mm\u00b2 Solar Photovoltaic Cable",
                  "capacity": "1500V DC TUV Standard",
                  "type": "Cross-Linked Polyolefin Insulated",
                  "rate": 195,
                  "prevRate": 195,
                  "change": 0,
                  "status": "new",
                  "badge": "Cost Effective",
                  "warranty": "20 Yrs Outdoor Life"
            }
      ],
      "accessoriesRates": [
            {
                  "brand": "Chint",
                  "model": "Chint 2P 1000V DC Circuit Breaker (16A / 32A / 63A)",
                  "capacity": "1000V DC, 20kA Breaking",
                  "type": "DC Photovoltaic MCB",
                  "rate": 2600,
                  "prevRate": 2600,
                  "change": 0,
                  "status": "stable",
                  "badge": "Genuine Chint",
                  "warranty": "2 Years Replacement"
            },
            {
                  "brand": "Chint",
                  "model": "Chint 4P 400V AC Circuit Breaker (32A / 63A)",
                  "capacity": "400V AC 3-Phase Protection",
                  "type": "AC Grid Isolation MCB",
                  "rate": 3850,
                  "prevRate": 3850,
                  "change": 0,
                  "status": "stable",
                  "badge": "3-Phase Ready",
                  "warranty": "2 Years Replacement"
            },
            {
                  "brand": "Chint",
                  "model": "Chint DC Surge Protective Device (SPD 1000V 40kA)",
                  "capacity": "1000V DC 40kA Class II",
                  "type": "DC Lightning Surge Arrester",
                  "rate": 3950,
                  "prevRate": 3950,
                  "change": 0,
                  "status": "stable",
                  "badge": "Lightning Protection",
                  "warranty": "2 Years Replacement"
            },
            {
                  "brand": "CNC",
                  "model": "CNC 2P DC Breaker (550V / 1000V 32A/63A)",
                  "capacity": "1000V DC Double Pole",
                  "type": "Solar DC Disconnect MCB",
                  "rate": 2100,
                  "prevRate": 2100,
                  "change": 0,
                  "status": "stable",
                  "badge": "Economical DC Gear",
                  "warranty": "2 Years Warranty"
            },
            {
                  "brand": "CNC",
                  "model": "CNC DC SPD 1000V 40kA Surge Arrester",
                  "capacity": "1000V DC 40kA Protection",
                  "type": "Plug-in Module Surge Device",
                  "rate": 3200,
                  "prevRate": 3200,
                  "change": 0,
                  "status": "stable",
                  "badge": "Surge Protection",
                  "warranty": "2 Years Warranty"
            },
            {
                  "brand": "Tomzen",
                  "model": "Tomzen 2P DC Breaker & Disconnect (32A / 63A)",
                  "capacity": "1000V DC Double Pole",
                  "type": "PV String Disconnect MCB",
                  "rate": 2350,
                  "prevRate": 2350,
                  "change": 0,
                  "status": "stable",
                  "badge": "Tomzn Original",
                  "warranty": "2 Years Warranty"
            },
            {
                  "brand": "Tomzen",
                  "model": "Tomzen DC SPD 1000V 40kA Surge Protector",
                  "capacity": "1000V DC Lightning Surge",
                  "type": "Class C Surge Protector",
                  "rate": 3400,
                  "prevRate": 3400,
                  "change": 0,
                  "status": "stable",
                  "badge": "Tomzn Original",
                  "warranty": "2 Years Warranty"
            },
            {
                  "brand": "Tomzen",
                  "model": "Tomzen Digital Voltage & Current Protector (Auto Reset 63A)",
                  "capacity": "230V AC 63A Adjustable",
                  "type": "Over/Under Voltage & Amp Guard",
                  "rate": 3800,
                  "prevRate": 3800,
                  "change": 0,
                  "status": "stable",
                  "badge": "Digital Protection",
                  "warranty": "2 Years Warranty"
            },
            {
                  "brand": "Protection DB",
                  "model": "IP65 Waterproof Distribution Box (8 / 12 / 18 Way)",
                  "capacity": "Holds 8 to 18 Poles",
                  "type": "UV Resistant Transparent Door DB",
                  "rate": 4500,
                  "prevRate": 4500,
                  "change": 0,
                  "status": "stable",
                  "badge": "IP65 Waterproof",
                  "warranty": "5 Years Anti-UV"
            },
            {
                  "brand": "Earthing",
                  "model": "Pure Copper Earthing Rod 10ft + Bentonite Chemical Kit",
                  "capacity": "10-Feet Solid Copper Rod",
                  "type": "Grounding Earth Pit Kit",
                  "rate": 18500,
                  "prevRate": 18500,
                  "change": 0,
                  "status": "stable",
                  "badge": "Below 2-Ohm Guarantee",
                  "warranty": "10 Years Life"
            },
            {
                  "brand": "Connectors",
                  "model": "Genuine MC4 Solar Connectors (Pair IP68 Waterproof)",
                  "capacity": "1500V DC 30A Flame Retardant",
                  "type": "Male/Female Tool-lock Connectors",
                  "rate": 250,
                  "prevRate": 250,
                  "change": 0,
                  "status": "stable",
                  "badge": "IP68 Waterproof",
                  "warranty": "25 Yrs Outdoor"
            }
      ],
      "systemRates": [
            {
                  "brand": "Turnkey Packages",
                  "model": "3.2kW Hybrid Residential System",
                  "capacity": "3.2 kW (5-7 Units/Day)",
                  "type": "Hybrid System (Panels + Inverter + Battery)",
                  "rate": 395000,
                  "prevRate": 395000,
                  "change": 0,
                  "status": "stable",
                  "badge": "3-5 Marla Home",
                  "warranty": "5 Yrs Inverter / 12 Yrs Panels"
            },
            {
                  "brand": "Turnkey Packages",
                  "model": "5kW / 6kW Hybrid Home System",
                  "capacity": "6.0 kW (22-26 Units/Day)",
                  "type": "Net-Metering + Battery Backup",
                  "rate": 790000,
                  "prevRate": 790000,
                  "change": 0,
                  "status": "stable",
                  "badge": "5-10 Marla Home",
                  "warranty": "5 Yrs Inverter / 25 Yrs Panels"
            },
            {
                  "brand": "Turnkey Packages",
                  "model": "10kW Three-Phase Net Metering",
                  "capacity": "10.0 kW (40-45 Units/Day)",
                  "type": "Grid-Tied Net Metering",
                  "rate": 1280000,
                  "prevRate": 1290000,
                  "change": -10000,
                  "status": "down",
                  "badge": "1 Kanal Home",
                  "warranty": "5 Yrs Inverter / 25 Yrs Panels"
            },
            {
                  "brand": "Turnkey Packages",
                  "model": "15kW Commercial Net-Metering",
                  "capacity": "15.0 kW (60-70 Units/Day)",
                  "type": "Three Phase Commercial",
                  "rate": 1920000,
                  "prevRate": 1920000,
                  "change": 0,
                  "status": "stable",
                  "badge": "Commercial Plaza",
                  "warranty": "5 Yrs Inverter / 25 Yrs Panels"
            },
            {
                  "brand": "Turnkey Packages",
                  "model": "20kW Industrial Net-Metering",
                  "capacity": "20.0 kW (80-95 Units/Day)",
                  "type": "Heavy Duty On-Grid",
                  "rate": 2480000,
                  "prevRate": 2500000,
                  "change": -20000,
                  "status": "down",
                  "badge": "Factory / Farmhouse",
                  "warranty": "5 Yrs Inverter / 25 Yrs Panels"
            }
      ],
      "structureRates": [
            {
                  "brand": "GI Elevated",
                  "model": "L2 Galvanized Elevated Frame (Custom)",
                  "capacity": "Fits 2-4 Panels (14-Gauge)",
                  "type": "Elevated Roof Structure",
                  "rate": 7200,
                  "prevRate": 7200,
                  "change": 0,
                  "status": "stable",
                  "badge": "High Wind Tested",
                  "warranty": "10 Yrs Anti-Rust"
            },
            {
                  "brand": "GI Elevated",
                  "model": "L3 Galvanized Heavy Elevated P1/P2",
                  "capacity": "Fits 3-6 Panels (12-Gauge)",
                  "type": "Heavy Duty Walkway GI",
                  "rate": 8500,
                  "prevRate": 8500,
                  "change": 0,
                  "status": "stable",
                  "badge": "Walkway Frame",
                  "warranty": "15 Yrs Anti-Rust"
            }
      ]
  }
};

// 10-Nov-2026 rates
ISLAMABAD_DAILY_SHEETS["10-Nov-2026"] = {
  "date": "10-November-2026",
  "label": "10-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "645W BF", "rate": 41.25, "prevRate": 41.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "625W BF", "rate": 36.90, "prevRate": 36.90, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "720W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "590W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "625W", "rate": 37.25, "prevRate": 37.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "630W", "rate": 36.90, "prevRate": 36.90, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "585W", "rate": 40.25, "prevRate": 40.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "585W", "rate": 38.75, "prevRate": 38.75, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "645W BF", "rate": 39.75, "prevRate": 39.75, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "585W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "TCL", "model": "720W", "rate": 37.50, "prevRate": 37.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "590W / 615W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": [
    {"brand": "SAJ", "model": "06 kW Single Phase", "capacity": "6.0 kW", "rate": 168000, "prevRate": 168000, "change": 0, "status": "new", "badge": "Single Phase"},
    {"brand": "SAJ", "model": "08 kW Single Phase", "capacity": "8.0 kW", "rate": 255000, "prevRate": 255000, "change": 0, "status": "new", "badge": "Single Phase"},
    {"brand": "SAJ", "model": "10 kW Single Phase", "capacity": "10.0 kW", "rate": 310000, "prevRate": 310000, "change": 0, "status": "new", "badge": "Single Phase"},
    {"brand": "SAJ", "model": "12 kW Single Phase", "capacity": "12.0 kW", "rate": 340000, "prevRate": 340000, "change": 0, "status": "new", "badge": "Single Phase"},
    {"brand": "SAJ", "model": "12 kW Three Phase", "capacity": "12.0 kW", "rate": 410000, "prevRate": 410000, "change": 0, "status": "new", "badge": "Three Phase"},
    {"brand": "SAJ", "model": "16 kW Three Phase", "capacity": "16.0 kW", "rate": 530000, "prevRate": 530000, "change": 0, "status": "new", "badge": "Three Phase"},
    {"brand": "SAJ", "model": "20 kW Three Phase", "capacity": "20.0 kW", "rate": 650000, "prevRate": 650000, "change": 0, "status": "new", "badge": "Three Phase"},
    {"brand": "Itel", "model": "1.6kw PV-3200", "capacity": "1.6 kW", "rate": 42500, "prevRate": 44000, "change": -1500, "status": "down", "badge": "IP-54"},
    {"brand": "Itel", "model": "3KW Pro PV-4500", "capacity": "3.0 kW", "rate": 71000, "prevRate": 78000, "change": -7000, "status": "down", "badge": "IP-54"},
    {"brand": "Itel", "model": "4KW Pro PV-6000", "capacity": "4.0 kW", "rate": 111000, "prevRate": 112000, "change": -1000, "status": "down", "badge": "IP-54"},
    {"brand": "Itel", "model": "6KW Pro PV-8000", "capacity": "6.0 kW", "rate": 135000, "prevRate": 137000, "change": -2000, "status": "down", "badge": "IP-54"},
    {"brand": "Itel", "model": "8KW PV-16000", "capacity": "8.0 kW", "rate": 190000, "prevRate": 194000, "change": -4000, "status": "down", "badge": "IP-54"},
    {"brand": "Itel", "model": "12KW PV-16000", "capacity": "12.0 kW", "rate": 265000, "prevRate": 264000, "change": 1000, "status": "up", "badge": "IP-54"},
    {"brand": "Itel", "model": "6.6KW PV-13000 SP", "capacity": "6.6 kW", "rate": 190000, "prevRate": 194000, "change": -4000, "status": "down", "badge": "IP-66"},
    {"brand": "Itel", "model": "8KW PV-16000 3P", "capacity": "8.0 kW", "rate": 380000, "prevRate": 380000, "change": 0, "status": "stable", "badge": "IP-66"}
  ],
  "batteryRates": [
    {"brand": "Daewoo", "model": "25V 100Ah LiFePO4", "capacity": "2.56 kWh", "rate": 120000, "prevRate": 120000, "change": 0, "status": "stable"},
    {"brand": "Daewoo", "model": "51.2V 100Ah LiFePO4", "capacity": "5.12 kWh", "rate": 213000, "prevRate": 213000, "change": 0, "status": "stable"},
    {"brand": "Daewoo", "model": "51V 200Ah LiFePO4", "capacity": "10.24 kWh", "rate": 418000, "prevRate": 420000, "change": -2000, "status": "down"},
    {"brand": "Daewoo", "model": "51V 314Ah LiFePO4", "capacity": "16.08 kWh", "rate": 660000, "prevRate": null, "change": 0, "status": "new", "badge": "CATL"},
    {"brand": "Lithium", "model": "51V 314Ah IP-20", "capacity": "16.0 kWh", "rate": 545000, "prevRate": 575000, "change": -30000, "status": "down"},
    {"brand": "Lithium", "model": "51V 314Ah IP-65", "capacity": "16.0 kWh", "rate": 565000, "prevRate": null, "change": 0, "status": "new"},
    {"brand": "Itel", "model": "12V 100Ah", "capacity": "1.28 kWh", "rate": 54000, "prevRate": 56500, "change": -2500, "status": "down"},
    {"brand": "Itel", "model": "25V 100Ah", "capacity": "2.56 kWh", "rate": 116000, "prevRate": 123000, "change": -7000, "status": "down"},
    {"brand": "Itel", "model": "25V 200Ah", "capacity": "5.12 kWh", "rate": 215000, "prevRate": null, "change": 0, "status": "new"},
    {"brand": "Itel", "model": "51V 100Ah", "capacity": "5.12 kWh", "rate": 210000, "prevRate": null, "change": 0, "status": "new"},
    {"brand": "Itel", "model": "51V 200Ah", "capacity": "10.24 kWh", "rate": 422000, "prevRate": null, "change": 0, "status": "new"},
    {"brand": "Itel", "model": "51V 314Ah", "capacity": "16.08 kWh", "rate": 559000, "prevRate": null, "change": 0, "status": "new"}
  ],
  "essRates": [
    {"brand": "Itel", "model": "Power Tank 500W/1KWh", "rate": 66000, "prevRate": 65000, "change": 1000, "status": "up"},
    {"brand": "Itel", "model": "3.6KW + 8KWh ESS", "rate": 325000, "prevRate": 325000, "change": 0, "status": "new"}
  ],
  "cableRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].structureRates
};

// 17-Nov-2026 rates (Latest On-Grid Inverters: ASW & XEROX G4/G4 Pro + Smart Meter Accessories + Latest Panels, Batteries & Hybrids)
ISLAMABAD_DAILY_SHEETS["17-Nov-2026"] = {
  "date": "17-November-2026",
  "label": "17-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "Inverex", "model": "620W Mustang (N-Type Bifacial)", "rate": 42.00, "prevRate": 42.50, "change": -0.50, "status": "down", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "625W Jollywood (N-Type Bifacial)", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "new", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "720W Mustang (N-Type Bifacial)", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "new", "badge": "A-Grade w/ Docs"},
    ...ISLAMABAD_DAILY_SHEETS["10-Nov-2026"].rates
  ],
  "inverterRates": [
    {"brand": "Knox", "model": "Krypton ECO 6600 WiFi 6.2kW", "capacity": "6.2 kW", "type": "Hybrid Solar Inverter (IP20 WiFi)", "rate": 97000, "prevRate": 101000, "change": -4000, "status": "down", "badge": "Krypton Eco 6.2kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 6500 4.5kW", "capacity": "4.5 kW", "type": "Hybrid Solar Inverter (IP20)", "rate": 112000, "prevRate": 112000, "change": 0, "status": "stable", "badge": "Krypton 4.5kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 9000 6.2kW", "capacity": "6.2 kW", "type": "Hybrid Solar Inverter (IP20)", "rate": 126125, "prevRate": 136000, "change": -9875, "status": "down", "badge": "Krypton 6.2kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 9055 6.5kW Dual MPPT", "capacity": "6.5 kW", "type": "Hybrid Dual MPPT Inverter (IP20)", "rate": 153500, "prevRate": 155000, "change": -1500, "status": "down", "badge": "Dual MPPT 6.5kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 11008 8kW Dual MPPT", "capacity": "8.0 kW", "type": "Hybrid Dual MPPT Inverter (IP20)", "rate": 170000, "prevRate": 175000, "change": -5000, "status": "down", "badge": "Dual MPPT 8kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 12002 8.5kW 7\" HMI", "capacity": "8.5 kW", "type": "Hybrid 7\" HMI Touch Inverter", "rate": 245000, "prevRate": 245000, "change": 0, "status": "stable", "badge": "7\" HMI 8.5kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 13002 10kW 7\" HMI", "capacity": "10.0 kW", "type": "Hybrid 7\" HMI Touch Inverter", "rate": 253000, "prevRate": 252000, "change": 1000, "status": "up", "badge": "7\" HMI 10kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "KRYPTON 15002 11.5kW 7\" HMI", "capacity": "11.5 kW", "type": "Hybrid 7\" HMI Touch Inverter", "rate": 260000, "prevRate": 262000, "change": -2000, "status": "down", "badge": "7\" HMI 11.5kW", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "XENON 12066 IP66 6kW HMI LCD 7'", "capacity": "6.0 kW", "type": "Hybrid IP66 7\" HMI LCD", "rate": 200000, "prevRate": 202000, "change": -2000, "status": "down", "badge": "IP66 7' HMI LCD", "warranty": "5 Years Warranty"},
    {"brand": "Knox", "model": "Zynex 8kW 3MPPT PV16000W", "capacity": "8.0 kW (PV 16kW)", "type": "Hybrid IP65/66 3-MPPT Inverter", "rate": 318000, "prevRate": 318000, "change": 0, "status": "stable", "badge": "3MPPT 16kW PV", "warranty": "5 Years Warranty"},
    {"brand": "Knox", "model": "Zynex 10kW 3MPPT PV18000W", "capacity": "10.0 kW (PV 18kW)", "type": "Hybrid IP65/66 3-MPPT Inverter", "rate": 345000, "prevRate": 355000, "change": -10000, "status": "down", "badge": "3MPPT 18kW PV", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 6.6kW PV12000W", "capacity": "6.6 kW (PV 12kW)", "type": "Single Phase IP66 Hybrid", "rate": 164000, "prevRate": 192000, "change": -28000, "status": "down", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 9.2kW PV16000W", "capacity": "9.2 kW (PV 16kW)", "type": "Single Phase IP66 Hybrid", "rate": 292125, "prevRate": 295000, "change": -2875, "status": "down", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 11.2kW PV18000W", "capacity": "11.2 kW (PV 18kW)", "type": "Single Phase IP66 Hybrid", "rate": 335375, "prevRate": 333000, "change": 2375, "status": "up", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 12kW.3P PV18000W", "capacity": "12.0 kW (3-Phase PV 18kW)", "type": "Three Phase IP66 Hybrid", "rate": 470625, "prevRate": 485000, "change": -14375, "status": "down", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 15kW.3P PV24000W", "capacity": "15.0 kW (3-Phase PV 24kW)", "type": "Three Phase IP66 Hybrid", "rate": 560750, "prevRate": 585000, "change": -24250, "status": "down", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 20kW.3P PV30000W", "capacity": "20.0 kW (3-Phase PV 30kW)", "type": "Commercial IP66 Hybrid", "rate": 705500, "prevRate": 750000, "change": -44500, "status": "down", "badge": "5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 30kW.3P PV48000W-HV", "capacity": "30.0 kW (3-Phase HV PV 48kW)", "type": "High Voltage 3-Phase Hybrid", "rate": 785250, "prevRate": 965000, "change": -179750, "status": "down", "badge": "HV 5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "Zapher", "model": "Zapher 50kW.3P PV65000W-HV", "capacity": "50.0 kW (3-Phase HV PV 65kW)", "type": "Industrial HV 3-Phase Hybrid", "rate": 1185750, "prevRate": 1295000, "change": -109250, "status": "down", "badge": "HV 5-Yr Warranty", "warranty": "5 Years Warranty"},
    {"brand": "ASW", "model": "ASW 5000-T PV7.5kW", "capacity": "5.0 kW (PV 7.5kW)", "type": "On-Grid Solar Inverter", "rate": 120000, "prevRate": 120000, "change": 0, "status": "new", "badge": "On-Grid Ready Stock", "warranty": "5 Years Official Warranty"},
    {"brand": "ASW", "model": "ASW 6000-T PV9kW", "capacity": "6.0 kW (PV 9kW)", "type": "On-Grid Solar Inverter", "rate": 125000, "prevRate": 125000, "change": 0, "status": "new", "badge": "On-Grid Ready Stock", "warranty": "5 Years Official Warranty"},
    {"brand": "ASW", "model": "ASW 8K-LT-G2 PV12kW", "capacity": "8.0 kW (PV 12kW)", "type": "Three Phase On-Grid Inverter", "rate": 130000, "prevRate": 130000, "change": 0, "status": "new", "badge": "On-Grid 3-Phase", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 10kW PV15kW", "capacity": "10.0 kW (PV 15kW)", "type": "Three Phase On-Grid Inverter", "rate": 150000, "prevRate": 150000, "change": 0, "status": "new", "badge": "G4 Series On-Grid", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 10.2 PV17kW", "capacity": "10.2 kW (PV 17kW)", "type": "Three Phase On-Grid Inverter (Pro)", "rate": 169000, "prevRate": 169000, "change": 0, "status": "new", "badge": "G4 Pro On-Grid", "warranty": "5 Years Official Warranty"},
    {"brand": "ASW", "model": "ASW 12K-LT-G2 PV18kW", "capacity": "12.0 kW (PV 18kW)", "type": "Three Phase On-Grid Inverter", "rate": 178000, "prevRate": 178000, "change": 0, "status": "new", "badge": "On-Grid 3-Phase", "warranty": "5 Years Official Warranty"},
    {"brand": "ASW", "model": "ASW 13K-LT-G2 PV19.5kW", "capacity": "13.0 kW (PV 19.5kW)", "type": "Three Phase On-Grid Inverter", "rate": 188000, "prevRate": 188000, "change": 0, "status": "new", "badge": "On-Grid 3-Phase", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 15.2 PV23kW", "capacity": "15.2 kW (PV 23kW)", "type": "Three Phase On-Grid Inverter (Pro)", "rate": 200000, "prevRate": 200000, "change": 0, "status": "new", "badge": "G4 Pro On-Grid", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 20.2 PV30kW", "capacity": "20.2 kW (PV 30kW)", "type": "Commercial On-Grid Inverter (Pro)", "rate": 250000, "prevRate": 250000, "change": 0, "status": "new", "badge": "G4 Pro Commercial", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 25.2 PV38kW", "capacity": "25.2 kW (PV 38kW)", "type": "Commercial On-Grid Inverter (Pro)", "rate": 280000, "prevRate": 280000, "change": 0, "status": "new", "badge": "G4 Pro Commercial", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 30k/45kpV", "capacity": "30.0 kW (PV 45kW)", "type": "Commercial On-Grid Inverter (Pro)", "rate": 325000, "prevRate": 325000, "change": 0, "status": "new", "badge": "G4 Pro 30kW", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 45k/60kpV", "capacity": "45.0 kW (PV 60kW)", "type": "Industrial On-Grid Inverter (Pro)", "rate": 415000, "prevRate": 415000, "change": 0, "status": "new", "badge": "G4 Pro 45kW", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 50k/75kpV", "capacity": "50.0 kW (PV 75kW)", "type": "Industrial On-Grid Inverter (Pro)", "rate": 430000, "prevRate": 430000, "change": 0, "status": "new", "badge": "G4 Pro 50kW", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 60k/90kpV", "capacity": "60.0 kW (PV 90kW)", "type": "Industrial On-Grid Inverter (Pro)", "rate": 465000, "prevRate": 465000, "change": 0, "status": "new", "badge": "G4 Pro 60kW", "warranty": "5 Years Official Warranty"},
    {"brand": "XEROX", "model": "XEROX G4 Pro 125k/187.5kpV with AFCI", "capacity": "125.0 kW (PV 187.5kW)", "type": "Heavy Industrial On-Grid with AFCI", "rate": 970000, "prevRate": 970000, "change": 0, "status": "new", "badge": "125kW On-Grid + AFCI", "warranty": "5 Years Official Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["10-Nov-2026"].inverterRates,
    ...ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].inverterRates.filter((inv) => !["Itel", "Xenon", "Xynex", "Zapher", "Krypton"].includes(inv.brand))
  ],
  "batteryRates": [
    {"brand": "Knox", "model": "Powerwall 3.0 (25.6V-100AH)", "capacity": "2.56 kWh (25.6V 100Ah)", "type": "Lithium LFP Battery", "rate": null, "priceDisplay": "Rs. N/A", "prevRate": 127000, "change": 0, "status": "stable", "badge": "Rs. N/A", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerwall 4.15 (25.6V-100AH) 1.5C", "capacity": "2.56 kWh (25.6V 100Ah 1.5C)", "type": "Lithium LFP 1.5C Battery", "rate": 130500, "prevRate": 130000, "change": 500, "status": "up", "badge": "1.5C High Discharge", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerwall 6.0 (51.2V-100AH) 1C", "capacity": "5.12 kWh (51.2V 100Ah 1C)", "type": "Lithium LFP 1C Battery", "rate": 210175, "prevRate": 218000, "change": -7825, "status": "down", "badge": "1C Rated 5.12kWh", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerwall 6.11 (51.2V-100AH) 1.5C", "capacity": "5.12 kWh (51.2V 100Ah 1.5C)", "type": "Lithium LFP 1.5C Battery", "rate": 228000, "prevRate": 227000, "change": 1000, "status": "up", "badge": "1.5C Smart BMS", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerbase 10 (51.2V-200AH) Touch LCD", "capacity": "10.24 kWh (51.2V 200Ah)", "type": "Lithium LFP Touch LCD", "rate": 430000, "prevRate": 435000, "change": -5000, "status": "down", "badge": "Touch LCD 10.24kWh", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerbase 16 (51.2V-314AH)", "capacity": "16.08 kWh (51.2V 314Ah)", "type": "Lithium LFP Commercial", "rate": 555000, "prevRate": 575000, "change": -20000, "status": "down", "badge": "16kWh Powerbase", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "Powerbase 32 (51.2V-628AH)", "capacity": "32.15 kWh (51.2V 628Ah)", "type": "Lithium LFP Industrial", "rate": 1095000, "prevRate": 1100000, "change": -5000, "status": "down", "badge": "32kWh Industrial", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "PowerStack 5-HV 5.32kWh (52AH) 1C", "capacity": "5.32 kWh (52Ah HV Module)", "type": "HV Stacking Lithium LFP 1C", "rate": 288585, "prevRate": 288585, "change": 0, "status": "new", "badge": "HV 1C Module", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "PowerStack 10-HV 10.24kWh (100AH) 1C", "capacity": "10.24 kWh (100Ah HV Module)", "type": "HV Stacking Lithium LFP 1C", "rate": 518752, "prevRate": 518752, "change": 0, "status": "new", "badge": "HV 1C Module", "warranty": "5-Yr Repl + 10-Yr Serv"},
    {"brand": "Knox", "model": "HV Battery 21.28kWh (4x5-HV + Box & Wheel)", "capacity": "21.28 kWh High Voltage Stack", "type": "HV Complete Lithium Pack (1C)", "rate": 1350565, "prevRate": 1350565, "change": 0, "status": "new", "badge": "HV Complete Pack", "warranty": "Official HV Warranty"},
    {"brand": "Knox", "model": "HV Battery 31.92kWh (6x5-HV + Box & Wheel)", "capacity": "31.92 kWh High Voltage Stack", "type": "HV Complete Lithium Pack (1C)", "rate": 1938650, "prevRate": 1938650, "change": 0, "status": "new", "badge": "HV Complete Pack", "warranty": "Official HV Warranty"},
    {"brand": "Knox", "model": "HV Battery 51.2kWh (5x10-HV + Box & Wheel)", "capacity": "51.20 kWh High Voltage Stack", "type": "HV Complete Lithium Pack (1C)", "rate": 2810310, "prevRate": 2810310, "change": 0, "status": "new", "badge": "HV Complete Pack", "warranty": "Official HV Warranty"},
    {"brand": "Knox", "model": "HV Battery 61.44kWh (6x10-HV + Box & Wheel)", "capacity": "61.44 kWh High Voltage Stack", "type": "HV Complete Lithium Pack (1C)", "rate": 3335935, "prevRate": 3335935, "change": 0, "status": "new", "badge": "HV Complete Pack", "warranty": "Official HV Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["10-Nov-2026"].batteryRates,
    ...ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].batteryRates.filter((bat) => !["Daewoo", "Itel", "Lithium"].includes(bat.brand))
  ],
  "essRates": ISLAMABAD_DAILY_SHEETS["10-Nov-2026"].essRates,
  "cableRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].cableRates,
  "accessoriesRates": [
    {"brand": "Knox", "model": "HV BOX 52AH (102-800Vdc)", "capacity": "102–800Vdc 52Ah Master Box", "type": "HV Battery Control & BMS Box", "rate": 157435, "prevRate": 157435, "change": 0, "status": "new", "badge": "HV Battery Accessory", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "HV BOX 100AH (102-800Vdc)", "capacity": "102–800Vdc 100Ah Master Box", "type": "HV Battery Control & BMS Box", "rate": 191720, "prevRate": 191720, "change": 0, "status": "new", "badge": "HV Battery Accessory", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "Base Wheel 52AH / 100AH", "capacity": "For 52Ah & 100Ah PowerStack", "type": "HV Battery Heavy Base Wheel", "rate": 37665, "prevRate": 37665, "change": 0, "status": "new", "badge": "HV Stack Base", "warranty": "Official Warranty"},
    {"brand": "Eastron", "model": "EASTRON SDM630-MODBUS V2 (5-25kW)", "capacity": "5-25kW 3-Phase Smart Meter", "type": "MODBUS RS485 Energy Meter", "rate": 25000, "prevRate": 25000, "change": 0, "status": "new", "badge": "Smart Meter 5-25kW", "warranty": "Official Warranty"},
    {"brand": "Eastron", "model": "EASTRON SDM630MCT V2 (30-60kW)", "capacity": "30-60kW CT Type Smart Meter", "type": "MODBUS CT Energy Meter", "rate": 34000, "prevRate": 34000, "change": 0, "status": "new", "badge": "CT Smart Meter 30-60kW", "warranty": "Official Warranty"},
    {"brand": "XEROX", "model": "Xerox G4 Pro 125kW Smart Meter", "capacity": "125kW Single Inverter Meter", "type": "Zero-Export / Energy Smart Meter", "rate": 57000, "prevRate": 57000, "change": 0, "status": "new", "badge": "125kW Smart Meter", "warranty": "Official Warranty"},
    {"brand": "XEROX", "model": "Xerox G4 Pro 125kW Smart Meter Multi", "capacity": "125kW Multi-Inverter Meter", "type": "Multi-Unit Zero Export Meter", "rate": 145000, "prevRate": 145000, "change": 0, "status": "new", "badge": "Multi Smart Meter", "warranty": "Official Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].accessoriesRates
  ],
  "systemRates": [
    {"brand": "Knox Zapher", "model": "System-1: Zapher 30kW HV + 20kWh", "capacity": "30kW HV + 20kWh 1C Battery", "type": "1C Complete System (Zapher HV + Battery)", "rate": 2140320, "prevRate": 2140320, "change": 0, "status": "new", "badge": "1C HV System-1", "warranty": "5-Yr Inverter / HV Battery Warranty"},
    {"brand": "Knox Zapher", "model": "System-2: Zapher 30kW HV + 30kWh", "capacity": "30kW HV + 30kWh 1C Battery", "type": "1C Complete System (Zapher HV + Battery)", "rate": 2710700, "prevRate": 2710700, "change": 0, "status": "new", "badge": "1C HV System-2", "warranty": "5-Yr Inverter / HV Battery Warranty"},
    {"brand": "Knox Zapher", "model": "System-3: Zapher 50kW HV + 50kWh", "capacity": "50kW HV + 50kWh 1C Battery", "type": "1C Complete System (Zapher HV + Battery)", "rate": 3950500, "prevRate": 3950500, "change": 0, "status": "new", "badge": "1C HV System-3", "warranty": "5-Yr Inverter / HV Battery Warranty"},
    {"brand": "Knox Zapher", "model": "System-4: Zapher 50kW HV + 60kWh", "capacity": "50kW HV + 60kWh 1C Battery", "type": "1C Complete System (Zapher HV + Battery)", "rate": 4125600, "prevRate": 4125600, "change": 0, "status": "new", "badge": "1C HV System-4", "warranty": "5-Yr Inverter / HV Battery Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].systemRates
  ],
  "structureRates": ISLAMABAD_DAILY_SHEETS["05-Oct-2026"].structureRates
};

// 23-Nov-2026 rates (Verified Ready Stock Panel Sheet + Latest Inverters, Batteries, ESS, Smart Meters & Systems)
ISLAMABAD_DAILY_SHEETS["23-Nov-2026"] = {
  "sheetVersion": "23-Nov-2026-v3",
  "publishedIso": "2026-11-23T00:00:00+05:00",
  "date": "23-November-2026",
  "label": "23-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.00, "prevRate": 41.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 36.25, "prevRate": 36.90, "change": -0.65, "status": "down", "badge": "Expected Delivery 27/11/26", "note": "Expected Delivery 27/11/26"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 39.00, "prevRate": 38.75, "change": 0.25, "status": "up", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 630W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Limited Stock Available", "note": "Limited Stock Available"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.10, "prevRate": 40.00, "change": 0.10, "status": "up", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 39.85, "prevRate": 39.85, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.10, "prevRate": 38.50, "change": -0.40, "status": "down", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 33.75, "prevRate": 34.25, "change": -0.50, "status": "down", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 33.75, "prevRate": 35.00, "change": -1.25, "status": "down", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.00, "prevRate": 36.00, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": ISLAMABAD_DAILY_SHEETS["17-Nov-2026"].inverterRates,
  "batteryRates": ISLAMABAD_DAILY_SHEETS["17-Nov-2026"].batteryRates,
  "essRates": ISLAMABAD_DAILY_SHEETS["17-Nov-2026"].essRates,
  "cableRates": [
    {"brand": "Fast Cables", "model": "4 mm2 DC PVC-PVC", "capacity": "90m Coil: Rs. 22,500", "type": "DC PVC-PVC Solar Cable (Rs. 270/m)", "rate": 270, "prevRate": 225, "change": 45, "status": "up", "badge": "90m Coil Rs 22,500", "unitLabel": "/ Meter", "warranty": "90m Coil Rs 22,500 • Market Rate"},
    {"brand": "Fast Cables", "model": "6 mm2 DC PVC-PVC", "capacity": "90m Coil: Rs. 31,500", "type": "DC PVC-PVC Solar Cable (Rs. 390/m)", "rate": 390, "prevRate": 310, "change": 80, "status": "up", "badge": "90m Coil Rs 31,500", "unitLabel": "/ Meter", "warranty": "90m Coil Rs 31,500 • Market Rate"},
    {"brand": "Pakistan Cables", "model": "4 mm2 DC PVC/PVC", "capacity": "Per Meter Rate", "type": "DC PVC/PVC Solar Cable", "rate": 270, "prevRate": 235, "change": 35, "status": "up", "badge": "Pure Copper 99.9%", "unitLabel": "/ Meter", "warranty": "Market Rate"},
    {"brand": "Pakistan Cables", "model": "6mm² DC Double Insulated XLPO", "capacity": "1500V DC Tinned Copper", "type": "TUV Certified Double Insulated", "rate": 325, "prevRate": 325, "change": 0, "status": "stable", "badge": "Heavy Gauge 6mm²", "unitLabel": "/ Meter", "warranty": "25 Yrs UV Life"},
    {"brand": "MCI Cables", "model": "4 mm2 TIN XLPE/PVC", "capacity": "90m Coil: Rs. 19,800", "type": "Tinned Copper XLPE/PVC (Rs. 220/m)", "rate": 220, "prevRate": 215, "change": 5, "status": "up", "badge": "90m Coil Rs 19,800", "unitLabel": "/ Meter", "warranty": "90m Coil Rs 19,800 • Market Rate"},
    {"brand": "MCI Cables", "model": "6 mm2 XLPE/PVC", "capacity": "90m Coil (~Rs. 320/m eq.)", "type": "XLPE/PVC Solar Cable (90m Coil)", "rate": 28800, "prevRate": 28800, "change": 0, "status": "stable", "badge": "90m Coil Pack", "unitLabel": "/ Coil (90m)", "warranty": "90m Full Coil Rate"},
    {"brand": "JUKAI", "model": "Jukai 4mm2 XLPO/XLPO", "capacity": "Per Meter Rate", "type": "Jukai XLPO/XLPO Solar PV Cable", "rate": 255, "prevRate": 195, "change": 60, "status": "up", "badge": "XLPO Double Coat", "unitLabel": "/ Meter", "warranty": "Market Rate"},
    {"brand": "JUKAI", "model": "Jukai 6mm2 XLPO/XLPO", "capacity": "Per Meter Rate", "type": "Jukai 6mm² XLPO/XLPO Solar PV Cable", "rate": 360, "prevRate": 360, "change": 0, "status": "stable", "badge": "XLPO Double Coat", "unitLabel": "/ Meter", "warranty": "Market Rate"},
    {"brand": "Newage Cables", "model": "4 mm2 AC", "capacity": "90m Coil AC Cable", "type": "4mm² AC Pure Copper Coil", "rate": 17500, "prevRate": 17500, "change": 0, "status": "new", "badge": "Newage AC 4mm²", "unitLabel": "/ Coil", "warranty": "Market Rate"},
    {"brand": "Newage Cables", "model": "6mm AC", "capacity": "90m Coil AC Cable", "type": "6mm² AC Pure Copper Coil", "rate": 27500, "prevRate": 27500, "change": 0, "status": "new", "badge": "Newage AC 6mm²", "unitLabel": "/ Coil", "warranty": "Market Rate"}
  ],
  "accessoriesRates": [
    {"brand": "Chint", "model": "AC Breaker 1P 25A/40A", "capacity": "1-Pole 25A / 40A AC", "type": "AC Circuit Breaker MCB", "rate": 550, "prevRate": 550, "change": 0, "status": "new", "badge": "Chint 1P AC", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "DC Breaker 2P 32A", "capacity": "2-Pole 32A DC Solar", "type": "DC Circuit Breaker MCB", "rate": 2700, "prevRate": 2600, "change": 100, "status": "up", "badge": "Chint DC 2P", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "AC Breaker 4P 63A", "capacity": "4-Pole 63A Three-Phase", "type": "AC Circuit Breaker MCB", "rate": 2500, "prevRate": 3850, "change": -1350, "status": "down", "badge": "3-Phase 63A", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "AC Breaker 2P 63A", "capacity": "2-Pole 63A Single-Phase", "type": "AC Circuit Breaker MCB", "rate": 1150, "prevRate": 1150, "change": 0, "status": "new", "badge": "Chint 2P AC", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "AC SPD 4P 40KA", "capacity": "4-Pole 40kA Three-Phase", "type": "AC Surge Protective Device (SPD)", "rate": 10500, "prevRate": 10500, "change": 0, "status": "new", "badge": "40kA 4P SPD", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "DC BRK 4P 1000V", "capacity": "4-Pole 1000V DC High Voltage", "type": "DC Circuit Breaker 1000V", "rate": 5500, "prevRate": 5500, "change": 0, "status": "new", "badge": "1000V 4P DC", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "MCCB 100A 3P", "capacity": "100A 3-Pole Molded Case", "type": "MCCB Heavy Circuit Breaker", "rate": 7000, "prevRate": 7000, "change": 0, "status": "new", "badge": "100A 3P MCCB", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "MCCB 100A 4P", "capacity": "100A 4-Pole Molded Case", "type": "MCCB Heavy Circuit Breaker", "rate": 9500, "prevRate": 9500, "change": 0, "status": "new", "badge": "100A 4P MCCB", "warranty": "Official Warranty"},
    {"brand": "Chint", "model": "Chint DC Surge Protective Device (SPD 1000V 40kA)", "capacity": "1000V DC 40kA Class II", "type": "DC Lightning Surge Arrester", "rate": 3950, "prevRate": 3950, "change": 0, "status": "stable", "badge": "Lightning Protection", "warranty": "2 Years Replacement"},
    {"brand": "CNC", "model": "DC Breaker 2P 32A", "capacity": "2-Pole 32A DC Solar", "type": "DC Circuit Breaker MCB", "rate": 2000, "prevRate": 2100, "change": -100, "status": "down", "badge": "CNC 2P DC", "warranty": "2 Years Warranty"},
    {"brand": "CNC", "model": "AC Breaker 4P 63A", "capacity": "4-Pole 63A Three-Phase", "type": "AC Circuit Breaker MCB", "rate": 2200, "prevRate": 2200, "change": 0, "status": "new", "badge": "CNC 4P AC", "warranty": "2 Years Warranty"},
    {"brand": "CNC", "model": "AC SPD 4P 40KA", "capacity": "4-Pole 40kA Three-Phase", "type": "AC Surge Protective Device (SPD)", "rate": 5000, "prevRate": 5000, "change": 0, "status": "new", "badge": "CNC 40kA SPD", "warranty": "2 Years Warranty"},
    {"brand": "CNC", "model": "CNC DC SPD 1000V 40kA Surge Arrester", "capacity": "1000V DC 40kA Protection", "type": "DC Surge Protective Device (SPD)", "rate": 3200, "prevRate": 3200, "change": 0, "status": "stable", "badge": "Surge Protection", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "AC 4P 63A", "capacity": "4-Pole 63A AC", "type": "AC Circuit Breaker MCB", "rate": 1700, "prevRate": 1700, "change": 0, "status": "new", "badge": "Tomzen 4P AC", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "AC 2P 63A", "capacity": "2-Pole 63A AC", "type": "AC Circuit Breaker MCB", "rate": 1100, "prevRate": 1100, "change": 0, "status": "new", "badge": "Tomzen 2P AC", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "DC 2P 32A", "capacity": "2-Pole 32A DC PV String", "type": "DC Circuit Breaker MCB", "rate": 1200, "prevRate": 2350, "change": -1150, "status": "down", "badge": "Tomzen 2P DC", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "AC SPD 4P", "capacity": "4-Pole Three-Phase AC", "type": "AC Surge Protective Device (SPD)", "rate": 3000, "prevRate": 3000, "change": 0, "status": "new", "badge": "Tomzen 4P SPD", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "DC FUSE 20A, 32A", "capacity": "20A / 32A PV Fuse + Holder", "type": "DC Solar String Fuse Holder", "rate": 900, "prevRate": 900, "change": 0, "status": "new", "badge": "DC Fuse 20/32A", "warranty": "PV String Protection"},
    {"brand": "Tomzen", "model": "AC SPD 2P", "capacity": "2-Pole Single-Phase AC", "type": "AC Surge Protective Device (SPD)", "rate": 2000, "prevRate": 2000, "change": 0, "status": "new", "badge": "Tomzen 2P AC SPD", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "DC SPD 2P", "capacity": "2-Pole DC Lightning Surge", "type": "DC Surge Protective Device (SPD)", "rate": 2200, "prevRate": 3400, "change": -1200, "status": "down", "badge": "Tomzen 2P DC SPD", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "DC 2P+2P 63A", "capacity": "Dual String 63A (2P+2P) DC", "type": "DC Circuit Breaker MCB", "rate": 2500, "prevRate": 2500, "change": 0, "status": "new", "badge": "2P+2P 63A DC", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "DC 2P 125A", "capacity": "2-Pole 125A Battery DC", "type": "DC Battery Circuit Breaker MCB", "rate": 2000, "prevRate": 2000, "change": 0, "status": "new", "badge": "125A Battery MCB", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "Changeover 2P", "capacity": "2-Pole DIN Rail Changeover", "type": "Manual Changeover Switch (C/O)", "rate": 1200, "prevRate": 1200, "change": 0, "status": "new", "badge": "2P Changeover", "warranty": "Official Warranty"},
    {"brand": "Tomzen", "model": "Vol/Amp Protector 2P", "capacity": "2-Pole Single-Phase V/A Guard", "type": "Over/Under Voltage & Amp Protector", "rate": 2000, "prevRate": 3800, "change": -1800, "status": "down", "badge": "2P V/A Protector", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "Vol/Amp Protector 4P", "capacity": "4-Pole Three-Phase V/A Guard", "type": "3-Phase Voltage & Amp Protector", "rate": 5500, "prevRate": 5500, "change": 0, "status": "new", "badge": "4P 3-Phase Guard", "warranty": "2 Years Warranty"},
    {"brand": "Tomzen", "model": "MTS 1P+1P C/O", "capacity": "1P+1P Manual Transfer Switch", "type": "MTS Manual Changeover Switch", "rate": 1900, "prevRate": 1900, "change": 0, "status": "new", "badge": "MTS 1P+1P", "warranty": "Official Warranty"},
    {"brand": "Tomzen", "model": "MTS 2P+2P C/O", "capacity": "2P+2P Manual Transfer Switch", "type": "MTS Dual Manual Changeover Switch", "rate": 2400, "prevRate": 2400, "change": 0, "status": "new", "badge": "MTS 2P+2P", "warranty": "Official Warranty"},
    {"brand": "Earthing", "model": "Copper Rod 4ft", "capacity": "4 Feet Pure Copper", "type": "Solar Earthing Grounding Rod", "rate": 5200, "prevRate": 5100, "change": 100, "status": "up", "badge": "4ft Copper Rod", "warranty": "Pure Copper Spec"},
    {"brand": "Earthing", "model": "Lightening Arrester", "capacity": "Rooftop Spike & Base", "type": "Solar Lightning Arrester Protection", "rate": 4200, "prevRate": 4200, "change": 0, "status": "new", "badge": "Lightning Guard", "warranty": "Surge Safety"},
    {"brand": "Protection DB", "model": "DB 8 WAY", "capacity": "8-Way Enclosure", "type": "Solar Distribution DB Box", "rate": 1200, "prevRate": 1200, "change": 0, "status": "new", "badge": "8 Way DB", "warranty": "Heavy Duty DB"},
    {"brand": "Protection DB", "model": "DB 11 Way", "capacity": "11-Way Enclosure", "type": "Solar Distribution DB Box", "rate": 1600, "prevRate": 1600, "change": 0, "status": "new", "badge": "11 Way DB", "warranty": "Heavy Duty DB"},
    {"brand": "Protection DB", "model": "DB 14 Way", "capacity": "14-Way Enclosure", "type": "Solar Distribution DB Box", "rate": 2200, "prevRate": 2200, "change": 0, "status": "new", "badge": "14 Way DB", "warranty": "Heavy Duty DB"},
    {"brand": "Protection DB", "model": "DB 18 Way", "capacity": "18-Way Enclosure", "type": "Solar Distribution DB Box", "rate": 2800, "prevRate": 2800, "change": 0, "status": "new", "badge": "18 Way DB", "warranty": "Heavy Duty DB"},
    {"brand": "Connectors", "model": "MC4 Connector", "capacity": "1500V DC IP68 Pair", "type": "Solar MC4 Male/Female Connector", "rate": 120, "prevRate": 250, "change": -130, "status": "down", "badge": "MC4 Pair", "warranty": "UV Outdoor Spec"},
    {"brand": "MCCB Switchgear", "model": "MCCB(LOT) 4P 100A", "capacity": "4-Pole 100A Commercial", "type": "MCCB Lot 4P 100A Breaker", "rate": 4000, "prevRate": 4000, "change": 0, "status": "new", "badge": "4P 100A MCCB", "warranty": "Tested Lot"},
    {"brand": "OPAS", "model": "OPAS BREAKER C/O 4P", "capacity": "4-Pole Breaker Changeover", "type": "OPAS 4P Changeover Switch", "rate": 2500, "prevRate": 2500, "change": 0, "status": "new", "badge": "OPAS 4P C/O", "warranty": "Industrial Grade"},
    {"brand": "OPAS", "model": "OPAS ROTARY C/O 2P", "capacity": "2-Pole Rotary Changeover", "type": "OPAS 2P Rotary Changeover Switch", "rate": 2400, "prevRate": 2400, "change": 0, "status": "new", "badge": "OPAS Rotary 2P", "warranty": "Industrial Grade"},
    {"brand": "Protection DB", "model": "MCCB BOX", "capacity": "Single / 4P MCCB Enclosure", "type": "Metal / Heavy MCCB Enclosure Box", "rate": 2300, "prevRate": 2300, "change": 0, "status": "new", "badge": "MCCB Enclosure", "warranty": "Heavy Duty Box"},
    {"brand": "Accessories", "model": "CABLE TIE 10\"", "capacity": "10-Inch UV Pack", "type": "UV Black Solar Cable Ties (10\")", "rate": 300, "prevRate": 300, "change": 0, "status": "new", "badge": "10\" Cable Tie", "warranty": "UV Outdoor Spec"},
    {"brand": "Accessories", "model": "CABLE TIE 12\"", "capacity": "12-Inch Heavy UV Pack", "type": "UV Black Solar Cable Ties (12\")", "rate": 350, "prevRate": 350, "change": 0, "status": "new", "badge": "12\" Cable Tie", "warranty": "UV Outdoor Spec"},
    {"brand": "Safety Switchgear", "model": "FIRE BREAKER", "capacity": "DC Thermal / Fire Cut-off", "type": "Solar DC Rapid Fire Safety Breaker", "rate": 700, "prevRate": 700, "change": 0, "status": "new", "badge": "Fire Safety", "warranty": "Rapid Cut-Off"},
    {"brand": "Knox", "model": "HV BOX 52AH (102-800Vdc)", "capacity": "102–800Vdc 52Ah Master Box", "type": "HV Battery Control & BMS Box", "rate": 157435, "prevRate": 157435, "change": 0, "status": "new", "badge": "HV Battery Accessory", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "HV BOX 100AH (102-800Vdc)", "capacity": "102–800Vdc 100Ah Master Box", "type": "HV Battery Control & BMS Box", "rate": 191720, "prevRate": 191720, "change": 0, "status": "new", "badge": "HV Battery Accessory", "warranty": "Official Warranty"},
    {"brand": "Knox", "model": "Base Wheel 52AH / 100AH", "capacity": "For 52Ah & 100Ah PowerStack", "type": "HV Battery Heavy Base Wheel", "rate": 37665, "prevRate": 37665, "change": 0, "status": "new", "badge": "HV Stack Base", "warranty": "Official Warranty"},
    {"brand": "Eastron", "model": "EASTRON SDM630-MODBUS V2 (5-25kW)", "capacity": "5-25kW 3-Phase Smart Meter", "type": "MODBUS RS485 Energy Meter", "rate": 25000, "prevRate": 25000, "change": 0, "status": "new", "badge": "Smart Meter 5-25kW", "warranty": "Official Warranty"},
    {"brand": "Eastron", "model": "EASTRON SDM630MCT V2 (30-60kW)", "capacity": "30-60kW CT Type Smart Meter", "type": "MODBUS CT Energy Meter", "rate": 34000, "prevRate": 34000, "change": 0, "status": "new", "badge": "CT Smart Meter 30-60kW", "warranty": "Official Warranty"},
    {"brand": "XEROX", "model": "Xerox G4 Pro 125kW Smart Meter", "capacity": "125kW Single Inverter Meter", "type": "Zero-Export / Energy Smart Meter", "rate": 57000, "prevRate": 57000, "change": 0, "status": "new", "badge": "125kW Smart Meter", "warranty": "Official Warranty"},
    {"brand": "XEROX", "model": "Xerox G4 Pro 125kW Smart Meter Multi", "capacity": "125kW Multi-Inverter Meter", "type": "Multi-Unit Zero Export Meter", "rate": 145000, "prevRate": 145000, "change": 0, "status": "new", "badge": "Multi Smart Meter", "warranty": "Official Warranty"},
    {"brand": "Earthing", "model": "Pure Copper Earthing Rod 10ft + Bentonite Chemical Kit", "capacity": "10-Feet Solid Copper Rod", "type": "Grounding Earth Pit Kit", "rate": 18500, "prevRate": 18500, "change": 0, "status": "stable", "badge": "Below 2-Ohm Guarantee", "warranty": "10 Years Life"}
  ],
  "systemRates": ISLAMABAD_DAILY_SHEETS["17-Nov-2026"].systemRates,
  "structureRates": [
    {"brand": "GI Frame", "model": "14-Gauge L2 Solar Mounting Frame", "capacity": "Standard Panels (14 SWG)", "type": "L2 Mounting Frame", "rate": 4000, "prevRate": 4000, "change": 0, "status": "stable", "badge": "14-Gauge L2", "warranty": "Hot-Dip Galvanized"},
    {"brand": "GI Frame", "model": "14-Gauge L2 Solar Mounting Frame (700W)", "capacity": "700W High-Watt Panels (14 SWG)", "type": "L2 Heavy Mounting Frame", "rate": 5500, "prevRate": 5500, "change": 0, "status": "stable", "badge": "700W 14-Gauge L2", "warranty": "Heavy Duty"},
    {"brand": "GI Frame", "model": "14-Gauge L3 Solar Mounting Frame", "capacity": "3 Panels / Wide Span (14 SWG)", "type": "L3 Mounting Frame", "rate": 7000, "prevRate": 7000, "change": 0, "status": "stable", "badge": "14-Gauge L3", "warranty": "Heavy Duty"},
    {"brand": "Mughal Steel", "model": "Mughal Girder / Feet", "capacity": "Per Foot", "type": "Elevated Girder Beam", "rate": 435, "prevRate": 435, "change": 0, "status": "stable", "badge": "Elevated Structure", "warranty": "Structural Steel"},
    {"brand": "GI Channel", "model": "C-Channel 15.5FT (16 SWG)", "capacity": "15.5 Feet (16 SWG)", "type": "Galvanized C-Channel", "rate": 2800, "prevRate": 2800, "change": 0, "status": "stable", "badge": "16 SWG • 15.5FT", "warranty": "Anti-Rust Coated"},
    {"brand": "GI Channel", "model": "C-Channel 11.5FT (16 SWG)", "capacity": "11.5 Feet (16 SWG)", "type": "Galvanized C-Channel", "rate": 2300, "prevRate": 2300, "change": 0, "status": "stable", "badge": "16 SWG • 11.5FT", "warranty": "Anti-Rust Coated"},
    {"brand": "GI Channel", "model": "C-Channel 15.5FT (14 SWG)", "capacity": "15.5 Feet (14 SWG)", "type": "Heavy Galvanized C-Channel", "rate": 3800, "prevRate": 3800, "change": 0, "status": "stable", "badge": "14 SWG • 15.5FT", "warranty": "Heavy Duty 14G"},
    {"brand": "GI Channel", "model": "C-Channel 11.5FT (14 SWG)", "capacity": "11.5 Feet (14 SWG)", "type": "Heavy Galvanized C-Channel", "rate": 2800, "prevRate": 2800, "change": 0, "status": "stable", "badge": "14 SWG • 11.5FT", "warranty": "Heavy Duty 14G"},
    {"brand": "Cutting Tools", "model": "Cutting Disk - 14\"", "capacity": "14-Inch Per Piece", "type": "Steel Fabrication Cutting Disc", "rate": 600, "prevRate": 600, "change": 0, "status": "stable", "badge": "14-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-5\"", "capacity": "5-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "5-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-4\"", "capacity": "4-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 70, "prevRate": 70, "change": 0, "status": "stable", "badge": "4-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-7\"", "capacity": "7-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 150, "prevRate": 150, "change": 0, "status": "stable", "badge": "7-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-9\"", "capacity": "9-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 250, "prevRate": 250, "change": 0, "status": "stable", "badge": "9-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Iron Pipe", "model": "Iron Pipe 1.5\" x 1.5\" (18 SWG)", "capacity": "1.5\" x 1.5\" Square (18 SWG)", "type": "Structural Square Pipe", "rate": 2300, "prevRate": 2300, "change": 0, "status": "stable", "badge": "18 SWG Square Pipe", "warranty": "Elevated Frame Spec"},
    {"brand": "Iron Pipe", "model": "Iron Pipe 1.5\" x 1.5\" (16 SWG)", "capacity": "1.5\" x 1.5\" Square (16 SWG)", "type": "Heavy Structural Square Pipe", "rate": 2900, "prevRate": 2900, "change": 0, "status": "stable", "badge": "16 SWG Heavy Pipe", "warranty": "Elevated Frame Spec"},
    {"brand": "Mounting Plate", "model": "Base Plate 7\" x 7\"", "capacity": "7\" x 7\" Per Piece", "type": "Roof Anchor Base Plate", "rate": 400, "prevRate": 400, "change": 0, "status": "stable", "badge": "7x7 Base Plate", "warranty": "Heavy MS Steel"},
    {"brand": "Mounting Plate", "model": "Base Plate 8\" x 8\"", "capacity": "8\" x 8\" Per Piece", "type": "Heavy Roof Anchor Base Plate", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "8x8 Base Plate", "warranty": "Heavy MS Steel"},
    {"brand": "Mounting Plate", "model": "Top Plate", "capacity": "Per Piece", "type": "Girder & Column Top Plate", "rate": 300, "prevRate": 300, "change": 0, "status": "stable", "badge": "Top Plate", "warranty": "Structural Steel"},
    {"brand": "Consumables", "model": "Welding Electrodes (Box)", "capacity": "Per Full Box", "type": "Structure Fabrication Welding Rods", "rate": 1100, "prevRate": 1100, "change": 0, "status": "stable", "badge": "Full Box", "warranty": "Fabrication Supply"},
    {"brand": "Consumables", "model": "Magic Epoxy (500 gram x 2)", "capacity": "1 Kg Twin Pack (500g x 2)", "type": "Waterproof Roof Anchor Epoxy", "rate": 1700, "prevRate": 1700, "change": 0, "status": "stable", "badge": "500g x 2 Pack", "warranty": "Sealing & Grouting"},
    {"brand": "Paints & Coat", "model": "Paint Enamel -Qtr (Black)", "capacity": "Quarter Tin (Black)", "type": "Anti-Rust Structure Enamel", "rate": 800, "prevRate": 800, "change": 0, "status": "stable", "badge": "Quarter Tin", "warranty": "Weather Shield"},
    {"brand": "Paints & Coat", "model": "Roller", "capacity": "Per Piece", "type": "Structure Paint Roller", "rate": 90, "prevRate": 90, "change": 0, "status": "stable", "badge": "Paint Tool", "warranty": "Fabrication Supply"},
    {"brand": "Paints & Coat", "model": "Spray Paint (Silver) + (Black)", "capacity": "Per Can", "type": "Weld Joint Touch-Up Spray", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "Silver / Black", "warranty": "Anti-Rust Touch-Up"},
    {"brand": "Consumables", "model": "Kerosene Oil", "capacity": "Per Bottle / Unit", "type": "Paint Thinner & Surface Cleaner", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "Solvent", "warranty": "Fabrication Supply"},
    {"brand": "Fasteners", "model": "Rawlbolts M10", "capacity": "Per Piece (M10)", "type": "Concrete Expansion Anchor Bolt", "rate": 65, "prevRate": 65, "change": 0, "status": "stable", "badge": "M10 Anchor", "warranty": "Heavy Fixing"},
    {"brand": "Fasteners", "model": "Rawlbolts M10 Power", "capacity": "Per Piece (M10 Power)", "type": "High-Load Power Expansion Bolt", "rate": 70, "prevRate": 70, "change": 0, "status": "stable", "badge": "M10 Power", "warranty": "High Pullout Load"},
    {"brand": "Fasteners", "model": "Power Anchor Bolt 4\"", "capacity": "4-Inch Per Piece", "type": "Heavy Roof Power Anchor Bolt", "rate": 90, "prevRate": 90, "change": 0, "status": "stable", "badge": "4-Inch Anchor", "warranty": "Elevated Roof Spec"},
    {"brand": "Fasteners", "model": "Power Anchor Bolt 6\"", "capacity": "6-Inch Per Piece", "type": "Extra-Deep Power Anchor Bolt", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "6-Inch Anchor", "warranty": "High Wind Anchoring"},
    {"brand": "Fasteners", "model": "Rawlbolts M12", "capacity": "Per Piece (M12)", "type": "Heavy Duty M12 Concrete Rawlbolt", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "M12 Heavy", "warranty": "Industrial Fixing"},
    {"brand": "Fasteners", "model": "Nut + Bolt + 2 x Washers", "capacity": "Per Set", "type": "Solar Frame Assembly Hardware", "rate": 23, "prevRate": 23, "change": 0, "status": "stable", "badge": "Full Set", "warranty": "Zinc / SS Fastener"},
    {"brand": "Fasteners", "model": "Nut + Bolt + (Collar)", "capacity": "Per Set (With Collar)", "type": "Collar Lock Frame Hardware", "rate": 23, "prevRate": 23, "change": 0, "status": "stable", "badge": "Collar Set", "warranty": "Anti-Slip Lock"},
    {"brand": "Solar Clamps", "model": "END CLAMP", "capacity": "Per Piece", "type": "Aluminum Solar Panel End Clamp", "rate": 140, "prevRate": 140, "change": 0, "status": "stable", "badge": "End Clamp", "warranty": "Anodized Aluminum"},
    {"brand": "Solar Clamps", "model": "MID CLAMP", "capacity": "Per Piece", "type": "Aluminum Solar Panel Mid Clamp", "rate": 170, "prevRate": 170, "change": 0, "status": "stable", "badge": "Mid Clamp", "warranty": "Anodized Aluminum"},
    {"brand": "Solar Clamps", "model": "END CLAMP(75mm) with U bolt", "capacity": "75mm Per Piece + U-Bolt", "type": "Heavy 75mm Rail End Clamp", "rate": 230, "prevRate": 230, "change": 0, "status": "stable", "badge": "75mm + U-Bolt", "warranty": "Anodized + U-Bolt"},
    {"brand": "Solar Clamps", "model": "MID CLAMP(75mm) with U bolt", "capacity": "75mm Per Piece + U-Bolt", "type": "Heavy 75mm Rail Mid Clamp", "rate": 230, "prevRate": 230, "change": 0, "status": "stable", "badge": "75mm + U-Bolt", "warranty": "Anodized + U-Bolt"},
    {"brand": "Paints & Coat", "model": "Paint Enamel - Gallon (Black)", "capacity": "Full Gallon Tin (Black)", "type": "Industrial Anti-Rust Enamel", "rate": 3400, "prevRate": 3400, "change": 0, "status": "stable", "badge": "Full Gallon", "warranty": "Weather Shield"},
    {"brand": "Safety & Earth", "model": "Lightning Arrestor", "capacity": "Per Unit", "type": "Rooftop Solar Lightning Protection", "rate": 4200, "prevRate": 4200, "change": 0, "status": "stable", "badge": "Lightning Guard", "warranty": "Surge & Strike Safety"},
    {"brand": "Safety & Earth", "model": "Earthing Rod (4ft copper)", "capacity": "4 Feet Pure Copper", "type": "AC/DC Solar Earthing Ground Rod", "rate": 5200, "prevRate": 5200, "change": 0, "status": "stable", "badge": "4ft Copper Rod", "warranty": "Pure Copper Spec"},
    {"brand": "Solar Clamps", "model": "Clamp", "capacity": "Per Piece", "type": "Heavy Mounting & Earthing Clamp", "rate": 200, "prevRate": 200, "change": 0, "status": "stable", "badge": "Universal Clamp", "warranty": "Galvanized / Copper"}
  ]
};

// 24-Nov-2026 rates (Verified Ready Stock Panel Sheet + Itel IP-54/IP-66/IP-20/ESS + Daewoo Lithion + Growatt + Latest Structures/Cables/Accessories)
ISLAMABAD_DAILY_SHEETS["24-Nov-2026"] = {
  "sheetVersion": "24-Nov-2026-v4",
  "publishedIso": "2026-11-24T16:00:00+05:00",
  "date": "24-November-2026",
  "label": "24-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.10, "change": -0.10, "status": "down", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.00, "prevRate": 41.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 36.25, "prevRate": 36.25, "change": 0, "status": "stable", "badge": "Expected Delivery 27/11/26", "note": "Expected Delivery 27/11/26"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 39.00, "prevRate": 39.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.25, "prevRate": 37.25, "change": 0, "status": "new", "badge": "Limited Stock Available", "note": "Limited Stock Available"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.10, "prevRate": 40.10, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 39.85, "prevRate": 39.85, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 33.75, "prevRate": 33.75, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.00, "prevRate": 33.75, "change": 0.25, "status": "up", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.00, "prevRate": 36.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 41.75, "prevRate": 42.50, "change": -0.75, "status": "down", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "new", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.50, "prevRate": 44.50, "change": -1.00, "status": "down", "badge": "ABC Commercial"}
  ],
  "inverterRates": [
    {"brand": "Itel", "model": "1.6kw PV-3200", "capacity": "1.6 kW", "type": "Hybrid IP-54 (Single Source)", "rate": 42500, "prevRate": 42500, "change": 0, "status": "stable", "badge": "IP-54 • 3-Yr Repl", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    {"brand": "Itel", "model": "3KW Pro PV-4500", "capacity": "3.0 kW", "type": "Hybrid IP-54 Pro (Single Source)", "rate": 68000, "prevRate": 71000, "change": -3000, "status": "down", "badge": "IP-54 • 3-Yr Repl", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    {"brand": "Itel", "model": "4KW Pro PV-6000", "capacity": "4.0 kW", "type": "Hybrid IP-54 Pro (Single Source)", "rate": 102000, "prevRate": 111000, "change": -9000, "status": "down", "badge": "IP-54 • 3-Yr Repl", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    {"brand": "Itel", "model": "6KW Pro PV-8000", "capacity": "6.0 kW", "type": "Hybrid IP-54 Pro (Single Source)", "rate": 127000, "prevRate": 135000, "change": -8000, "status": "down", "badge": "IP-54 • 3-Yr Repl", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    {"brand": "Itel", "model": "8KW PV-16000", "capacity": "8.0 kW", "type": "Hybrid IP-54 High PV (Single Source)", "rate": 172000, "prevRate": 190000, "change": -18000, "status": "down", "badge": "Delivery 26/11/2026", "warranty": "3-Year Replacement Warranty", "note": "26/11/2026 • Works on single source as well"},
    {"brand": "Itel", "model": "12KW PV-16000", "capacity": "12.0 kW", "type": "Hybrid IP-54 High PV (Single Source)", "rate": 256000, "prevRate": 265000, "change": -9000, "status": "down", "badge": "Delivery 26/11/2026", "warranty": "3-Year Replacement Warranty", "note": "26/11/2026 • Works on single source as well"},
    {"brand": "Itel", "model": "6.6KW PV-13000 SP", "capacity": "6.6 kW", "type": "Hybrid IP-66 Single Phase", "rate": 172000, "prevRate": 190000, "change": -18000, "status": "down", "badge": "IP-66 Single Phase", "warranty": "Official Warranty"},
    {"brand": "Itel", "model": "Itel 12KW Hybrid IP-66", "capacity": "12.0 kW", "type": "Hybrid IP-66", "rate": 310000, "prevRate": 310000, "change": 0, "status": "new", "badge": "IP-66 12kW", "warranty": "Official Warranty"},
    {"brand": "Daewoo", "model": "Daewoo 10KW Hybrid SP IP65 Inverter", "distributor": "N-Tech I-11/Isld", "capacity": "10.0 kW (Single Phase IP65)", "type": "Hybrid Single Phase IP65", "rate": 350000, "prevRate": 350000, "change": 0, "status": "new", "badge": "N-Tech I-11 • 10kW IP65", "warranty": "Official Daewoo Warranty"},
    {"brand": "Growatt", "model": "Growatt 10kW On-Grid (3-Phase)", "capacity": "10.0 kW (3-Phase)", "type": "On-Grid Grid-Tied (Net Metering)", "rate": 157000, "prevRate": 174000, "change": -17000, "status": "down", "badge": "Growatt On-Grid 10kW", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 15kW On-Grid (3-Phase)", "capacity": "15.0 kW (3-Phase)", "type": "On-Grid Grid-Tied (3-Phase)", "rate": 191000, "prevRate": 191000, "change": 0, "status": "new", "badge": "Growatt On-Grid 15kW", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 33kW On-Grid (3-Phase)", "capacity": "33.0 kW (3-Phase)", "type": "Commercial On-Grid (3-Phase)", "rate": 355000, "prevRate": 355000, "change": 0, "status": "new", "badge": "Growatt On-Grid 33kW", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 40kW On-Grid (3-Phase)", "capacity": "40.0 kW (3-Phase)", "type": "Commercial On-Grid (3-Phase)", "rate": 450000, "prevRate": 450000, "change": 0, "status": "new", "badge": "Growatt On-Grid 40kW", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 10kW Hybrid (3-Phase)", "capacity": "10.0 kW (3-Phase)", "type": "Hybrid 3-Phase Inverter", "rate": 400000, "prevRate": 374000, "change": 26000, "status": "up", "badge": "Growatt 3P Hybrid", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 15kW Hybrid (3-Phase)", "capacity": "15.0 kW (3-Phase)", "type": "Hybrid 3-Phase Inverter", "rate": 495000, "prevRate": 495000, "change": 0, "status": "new", "badge": "Growatt 3P Hybrid", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 20kW Hybrid (3-Phase)", "capacity": "20.0 kW (3-Phase)", "type": "Commercial Hybrid 3-Phase", "rate": 655000, "prevRate": 655000, "change": 0, "status": "new", "badge": "Growatt 3P Commercial", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 25kW Hybrid (3-Phase)", "capacity": "25.0 kW (3-Phase)", "type": "Commercial Hybrid 3-Phase", "rate": 730000, "prevRate": 730000, "change": 0, "status": "new", "badge": "Growatt 3P Heavy", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 6kW IP65 Hybrid (Single Phase)", "capacity": "6.0 kW (Single Phase IP65)", "type": "Hybrid Single Phase IP65", "rate": 185000, "prevRate": 185000, "change": 0, "status": "new", "badge": "Growatt 6kW IP65", "warranty": "5 Years Official Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].inverterRates.filter((inv) => !(inv.brand === "Itel" && inv.model !== "8KW PV-16000 3P"))
  ],
  "batteryRates": [
    {"brand": "Itel", "model": "12V 100Ah", "capacity": "1.28 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 54000, "prevRate": 54000, "change": 0, "status": "stable", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Itel", "model": "25V 100Ah", "capacity": "2.56 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 116000, "prevRate": 116000, "change": 0, "status": "stable", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Itel", "model": "25V 200Ah", "capacity": "5.12 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 213000, "prevRate": 215000, "change": -2000, "status": "down", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Itel", "model": "51V 100Ah", "capacity": "5.12 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 210000, "prevRate": 210000, "change": 0, "status": "stable", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Itel", "model": "51V 200Ah", "capacity": "10.24 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 421000, "prevRate": 422000, "change": -1000, "status": "down", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Itel", "model": "51V 314Ah", "capacity": "16.08 kWh", "type": "IP-20 Lithium LiFePO4", "rate": 558000, "prevRate": 559000, "change": -1000, "status": "down", "badge": "IP-20 • 5-Yr Repl", "warranty": "5-Year Replacement Warranty"},
    {"brand": "Daewoo", "model": "Daewoo Lithion 12V 100Ah LiFePO4", "distributor": "N-Tech I-11/Isld", "capacity": "1.28 kWh (12V 100Ah)", "type": "Lithion Lithium LiFePO4 Battery", "rate": 56000, "prevRate": 56000, "change": 0, "status": "new", "badge": "N-Tech I-11/Isld", "warranty": "Official Daewoo Warranty"},
    {"brand": "Daewoo", "model": "Daewoo Lithion 25V 100Ah LiFePO4", "distributor": "N-Tech I-11/Isld", "capacity": "2.56 kWh (25V 100Ah)", "type": "Lithion Lithium LiFePO4 Battery", "rate": 117000, "prevRate": 120000, "change": -3000, "status": "down", "badge": "N-Tech I-11/Isld", "warranty": "5 Yrs Cell Replacement + 5 Yrs Service"},
    {"brand": "Daewoo", "model": "Daewoo Lithion 51.2V 100Ah LiFePO4", "distributor": "N-Tech I-11/Isld", "capacity": "5.12 kWh (51.2V 100Ah)", "type": "Lithion Lithium LiFePO4 Battery", "rate": 213000, "prevRate": 213000, "change": 0, "status": "stable", "badge": "N-Tech I-11/Isld", "warranty": "5 Yrs Cell Replacement + 5 Yrs Service"},
    {"brand": "Daewoo", "model": "Daewoo Lithion 51V 200Ah LiFePO4", "distributor": "N-Tech I-11/Isld", "capacity": "10.24 kWh (51V 200Ah)", "type": "Lithion Lithium LiFePO4 Battery", "rate": 400000, "prevRate": 418000, "change": -18000, "status": "down", "badge": "N-Tech I-11/Isld", "warranty": "5 Yrs Cell Replacement + 5 Yrs Service"},
    {"brand": "Daewoo", "model": "Daewoo Lithion 51V 314Ah CATL LiFePO4", "distributor": "N-Tech I-11/Isld", "capacity": "16.08 kWh (51V 314Ah CATL)", "type": "Lithion CATL Prismatic LiFePO4", "rate": 660000, "prevRate": 660000, "change": 0, "status": "stable", "badge": "CATL • 10-Yr Replacement", "warranty": "10-Year Complete Replacement", "note": "10-Year Complete Replacement | N-Tech I-11/Isld"},
    {"brand": "Growatt", "model": "Growatt 5kW Lithium Battery (5.12kWh)", "capacity": "5.0 kW / 5.12 kWh", "type": "LiFePO4 Lithium Battery", "rate": 207000, "prevRate": 207000, "change": 0, "status": "new", "badge": "Growatt 5kW Lithium", "warranty": "5 Years Official Warranty"},
    {"brand": "Growatt", "model": "Growatt 16kW Lithium Battery (16kWh)", "capacity": "16.0 kW / 16.0 kWh", "type": "High Capacity LiFePO4 Battery", "rate": 555000, "prevRate": 555000, "change": 0, "status": "new", "badge": "Growatt 16kW Lithium", "warranty": "5 Years Official Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].batteryRates.filter((bat) => bat.brand !== "Daewoo" && bat.brand !== "Itel")
  ],
  "essRates": [
    {"brand": "Itel", "model": "Power Tank 500W/1KWh", "capacity": "500W Inverter / 1kWh Storage", "type": "Portable ESS Power Tank", "rate": 66000, "prevRate": 66000, "change": 0, "status": "stable", "badge": "Portable Power Tank", "warranty": "3-Year Replacement Warranty", "note": "500W Pure Sine Wave AC • Built-in 1kWh LiFePO4 • Solar + AC Charging"},
    {"brand": "Itel", "model": "Power Rover", "capacity": "Portable Solar ESS", "type": "Portable Solar Power Rover ESS", "rate": 68000, "prevRate": 68000, "change": 0, "status": "new", "badge": "New ESS Arrival", "warranty": "3-Year Replacement Warranty", "note": "Compact Portable Solar Station • Home Emergency, Router/Fan/Laptop Backup"},
    {"brand": "Itel", "model": "Power Tank 1000", "capacity": "1000W Portable ESS", "type": "Portable Power Tank 1000 ESS", "rate": 124000, "prevRate": 124000, "change": 0, "status": "new", "badge": "Power Tank 1000", "warranty": "3-Year Replacement Warranty", "note": "1000W Pure Sine Wave AC • Heavy-Duty LiFePO4 Portable Solar Station"},
    {"brand": "Itel", "model": "3.6KW + 8KWh ESS", "capacity": "3.6kW + 8kWh All-in-One", "type": "All-in-One Energy Storage Cabinet", "rate": 325000, "prevRate": 325000, "change": 0, "status": "stable", "badge": "All-in-One 8kWh", "warranty": "5-Year Replacement Warranty", "note": "Integrated 3.6kW Hybrid Inverter + 8kWh Lithium Storage Cabinet"}
  ],
  "cableRates": ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["23-Nov-2026"].structureRates
};

// 25-Nov-2026 rates (Complete Verified Trade Sheet: Panels + Inverex + Itel + Daewoo + Growatt + N-Tech Accessories & Structures)
ISLAMABAD_DAILY_SHEETS["25-Nov-2026"] = {
  "sheetVersion": "25-Nov-2026-v2",
  "publishedIso": "2026-11-25T13:30:00+05:00",
  "date": "25-November-2026",
  "label": "25-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.00, "prevRate": 41.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 36.25, "prevRate": 36.25, "change": 0, "status": "stable", "badge": "Expected Delivery 27/11/26", "note": "Expected Delivery 27/11/26"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.90, "prevRate": 39.00, "change": -0.10, "status": "down", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.25, "change": -0.15, "status": "down", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.10, "prevRate": 40.10, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 39.85, "prevRate": 39.85, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 33.75, "prevRate": 33.75, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.00, "prevRate": 34.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.00, "prevRate": 36.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.50, "prevRate": 43.50, "change": 0, "status": "stable", "badge": "ABC Commercial"}
  ],
  "inverterRates": [
    {"brand": "Inverex", "model": "Veyron 1.6kW", "capacity": "1.6 kW", "type": "Hybrid Inverter IP21", "rate": 75000, "prevRate": 75000, "change": 0, "status": "new", "badge": "Veyron IP21 • 1.6kW", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Veyron 2.6kW", "capacity": "2.6 kW", "type": "Hybrid Inverter IP21", "rate": 93000, "prevRate": 93000, "change": 0, "status": "new", "badge": "Veyron IP21 • 2.6kW", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Veyron 4.2kW", "capacity": "4.2 kW", "type": "Hybrid Inverter IP21", "rate": 142000, "prevRate": 142000, "change": 0, "status": "new", "badge": "Veyron IP21 • 4.2kW", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Veyron 6kW", "capacity": "6.0 kW", "type": "Hybrid Inverter IP21", "rate": 155000, "prevRate": 155000, "change": 0, "status": "new", "badge": "Veyron IP21 • 6kW", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Yukon 5.6kW", "capacity": "5.6 kW", "type": "Hybrid Yukon Series Inverter", "rate": 95000, "prevRate": 95000, "change": 0, "status": "new", "badge": "Yukon Series • 5.6kW", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Nitrox 3.6kW Single Phase IP65", "capacity": "3.6 kW", "type": "Hybrid Single Phase IP65", "rate": 195000, "prevRate": 195000, "change": 0, "status": "new", "badge": "Nitrox IP65 • 3.6kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 6kW Single Phase IP65", "capacity": "6.0 kW", "type": "Hybrid Single Phase IP65", "rate": null, "priceDisplay": "Rs. N/A", "prevRate": 266000, "change": 0, "status": "stable", "badge": "Rs. N/A", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 6.6kW Single Phase IP65", "capacity": "6.6 kW", "type": "Hybrid Single Phase IP65", "rate": 247000, "prevRate": 247000, "change": 0, "status": "new", "badge": "Nitrox IP65 • 6.6kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 8kW Single Phase IP65", "capacity": "8.0 kW", "type": "Hybrid Single Phase IP65", "rate": 350000, "prevRate": 350000, "change": 0, "status": "new", "badge": "Nitrox IP65 • 8kW SP", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 10kW Single Phase IP65", "capacity": "10.0 kW", "type": "Hybrid Single Phase IP65", "rate": 415000, "prevRate": 415000, "change": 0, "status": "new", "badge": "Nitrox IP65 • 10kW SP", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 8kW 3-Phase Hybrid", "capacity": "8.0 kW (3-Phase)", "type": "Hybrid 3 Phase Inverter", "rate": 455000, "prevRate": 455000, "change": 0, "status": "new", "badge": "Nitrox 3P • 8kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 13kW 3-Phase Hybrid", "capacity": "13.0 kW (3-Phase)", "type": "Hybrid 3 Phase Inverter", "rate": 605000, "prevRate": 605000, "change": 0, "status": "new", "badge": "Nitrox 3P • 13kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 16kW 3-Phase Hybrid", "capacity": "16.0 kW (3-Phase)", "type": "Hybrid 3 Phase Inverter", "rate": 705000, "prevRate": 705000, "change": 0, "status": "new", "badge": "Nitrox 3P • 16kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 20kW 3-Phase Hybrid", "capacity": "20.0 kW (3-Phase)", "type": "Hybrid 3 Phase Inverter", "rate": 905000, "prevRate": 905000, "change": 0, "status": "new", "badge": "Nitrox 3P • 20kW", "warranty": "5 Years Replacement"},
    {"brand": "Inverex", "model": "Nitrox 30kW + 30kWh High Voltage (With Backup)", "capacity": "30kW Inverter + 30kWh Backup", "type": "High Voltage Hybrid (With Backup)", "rate": 2930000, "prevRate": 2930000, "change": 0, "status": "new", "badge": "HV 30kW + 30kWh", "warranty": "Official Inverex HV Warranty"},
    {"brand": "Inverex", "model": "Nitrox 50kW + 50kWh High Voltage (With Backup)", "capacity": "50kW Inverter + 50kWh Backup", "type": "High Voltage Hybrid (With Backup)", "rate": 4430000, "prevRate": 4430000, "change": 0, "status": "new", "badge": "HV 50kW + 50kWh", "warranty": "Official Inverex HV Warranty"},
    {"brand": "Inverex", "model": "Nitrox 80kW + 80kWh High Voltage (With Backup)", "capacity": "80kW Inverter + 80kWh Backup", "type": "High Voltage Hybrid (With Backup)", "rate": 6930000, "prevRate": 6930000, "change": 0, "status": "new", "badge": "HV 80kW + 80kWh", "warranty": "Official Inverex HV Warranty"},
    {"brand": "Itel", "model": "8KW PV-16000", "capacity": "8.0 kW", "type": "Hybrid IP-54 High PV (Single Source)", "rate": null, "priceDisplay": "Rs. N/A", "prevRate": 172000, "change": 0, "status": "stable", "badge": "Rs. N/A", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    {"brand": "Itel", "model": "12KW PV-16000", "capacity": "12.0 kW", "type": "Hybrid IP-54 High PV (Single Source)", "rate": null, "priceDisplay": "Rs. N/A", "prevRate": 256000, "change": 0, "status": "stable", "badge": "Rs. N/A", "warranty": "3-Year Replacement Warranty", "note": "Works on single source as well"},
    ...ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].inverterRates.filter((inv) => inv.brand !== "Inverex" && !(inv.brand === "Itel" && (inv.model === "8KW PV-16000" || inv.model === "12KW PV-16000")))
  ],
  "batteryRates": [
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 1.2kWh (12V 100Ah) IP20", "capacity": "1.2 kWh (12V 100Ah)", "type": "Lithium-Ion Battery IP20", "rate": 69000, "prevRate": 69000, "change": 0, "status": "new", "badge": "Inverex IP20 • 12V", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 2.5kWh (24V 100Ah) IP20", "capacity": "2.5 kWh (24V 100Ah)", "type": "Lithium-Ion Battery IP20", "rate": 173000, "prevRate": 173000, "change": 0, "status": "new", "badge": "Inverex IP20 • 24V", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 5.1kWh (48V 100Ah) IP20", "capacity": "5.1 kWh (48V 100Ah)", "type": "Lithium-Ion Battery IP20", "rate": 240000, "prevRate": 240000, "change": 0, "status": "new", "badge": "Inverex IP20 • 5.1kWh", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 11.8kWh (48V 230Ah) IP20", "capacity": "11.8 kWh (48V 230Ah)", "type": "Lithium-Ion Battery IP20", "rate": 515000, "prevRate": 564000, "change": -49000, "status": "down", "badge": "Inverex IP20 • 11.8kWh", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 16kWh (48V 320Ah) IP20", "capacity": "16.0 kWh (48V 320Ah)", "type": "Lithium-Ion Battery IP20", "rate": 690000, "prevRate": 690000, "change": 0, "status": "new", "badge": "Inverex IP20 • 16kWh", "warranty": "Official Inverex Warranty"},
    {"brand": "Inverex", "model": "Inverex Lithium-Ion 5.3kWh (48V 100Ah) IP65", "capacity": "5.3 kWh (48V 100Ah)", "type": "Lithium-Ion Battery IP65 Outdoor", "rate": 315000, "prevRate": 315000, "change": 0, "status": "new", "badge": "Inverex IP65 • 5.3kWh", "warranty": "Official Inverex Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].batteryRates.filter((bat) => bat.brand !== "Inverex")
  ],
  "essRates": [
    {"brand": "Inverex", "model": "BESS 125kW with 256kWh Battery", "capacity": "125kW Inverter + 256kWh Battery", "type": "Commercial BESS Energy Storage System", "rate": 13655000, "prevRate": 13655000, "change": 0, "status": "new", "badge": "125kW / 256kWh BESS", "warranty": "Official Inverex Commercial Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].essRates
  ],
  "cableRates": ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["24-Nov-2026"].structureRates
};

// 30-Nov-2026 rates (Updated Ready Stock Panel Sheet + LEFN 640W; all existing brands/models preserved)
ISLAMABAD_DAILY_SHEETS["30-Nov-2026"] = {
  "sheetVersion": "30-Nov-2026-v1",
  "publishedIso": "2026-11-30T15:15:00+05:00",
  "date": "30-November-2026",
  "label": "30-Nov-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 40.75, "prevRate": 41.00, "change": -0.25, "status": "down", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.10, "prevRate": 40.10, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 39.85, "prevRate": 39.85, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 37.00, "prevRate": 36.25, "change": 0.75, "status": "up", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.50, "prevRate": 38.90, "change": -0.40, "status": "down", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.10, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.50, "prevRate": 43.50, "change": 0, "status": "stable", "badge": "ABC Commercial"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 34.00, "prevRate": 33.75, "change": 0.25, "status": "up", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.00, "prevRate": 34.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.00, "prevRate": 36.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "LEFN", "model": "LEFN 640W", "rate": 34.50, "prevRate": 33.50, "change": 1.00, "status": "up", "badge": "Ready Stock"}
  ],
  "inverterRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].inverterRates,
  "batteryRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].batteryRates,
  "essRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].essRates,
  "cableRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["25-Nov-2026"].structureRates
};

// 01-Dec-2026 rates (Updated Ready Stock Panel Sheet; all existing brands/models preserved)
ISLAMABAD_DAILY_SHEETS["01-Dec-2026"] = {
  "sheetVersion": "01-Dec-2026-v2",
  "publishedIso": "2026-12-01T15:10:00+05:00",
  "date": "01-December-2026",
  "label": "01-Dec-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.25, "prevRate": 40.75, "change": 0.50, "status": "up", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.25, "prevRate": 40.10, "change": 0.15, "status": "up", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 40.00, "prevRate": 39.85, "change": 0.15, "status": "up", "badge": "HJT Series"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.25, "prevRate": 38.00, "change": 0.25, "status": "up", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.10, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.50, "prevRate": 43.50, "change": 0, "status": "stable", "badge": "ABC Commercial"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 34.00, "prevRate": 34.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.00, "prevRate": 34.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.00, "prevRate": 36.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "LEFN", "model": "LEFN 640W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].inverterRates,
  "batteryRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].batteryRates,
  "essRates": [
    {"brand": "Solis", "model": "Solis 6kw Hybrid IP65 + 5kw Battery IP66", "capacity": "6kW Hybrid IP65 + 5kW Battery IP66", "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal", "rate": 425000, "prevRate": 425000, "change": 0, "status": "new", "badge": "Battery Combo Deal", "warranty": "Official Solis + Battery Warranty"},
    {"brand": "Solis", "model": "Solis 8kw Hybrid IP65 + 5kw Battery IP66", "capacity": "8kW Hybrid IP65 + 5kW Battery IP66", "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal", "rate": 525000, "prevRate": 525000, "change": 0, "status": "new", "badge": "Battery Combo Deal", "warranty": "Official Solis + Battery Warranty"},
    {"brand": "Solis", "model": "Solis 10kw Hybrid IP65 + 5kw Battery IP66", "capacity": "10kW Hybrid IP65 + 5kW Battery IP66", "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal", "rate": 585000, "prevRate": 585000, "change": 0, "status": "new", "badge": "Battery Combo Deal", "warranty": "Official Solis + Battery Warranty"},
    {"brand": "Solis", "model": "Solis 6kw Hybrid IP65 + Pylontech 16kw Battery IP65", "capacity": "6kW Hybrid IP65 + Pylontech 16kW IP65", "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal", "rate": 785000, "prevRate": 785000, "change": 0, "status": "new", "badge": "Pylontech Combo Deal", "warranty": "Official Solis + Pylontech Warranty"},
    {"brand": "Solis", "model": "Solis 8kw Hybrid IP65 + Pylontech 16kw Battery IP65", "capacity": "8kW Hybrid IP65 + Pylontech 16kW IP65", "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal", "rate": 890000, "prevRate": 890000, "change": 0, "status": "new", "badge": "Pylontech Combo Deal", "warranty": "Official Solis + Pylontech Warranty"},
    {"brand": "Solis", "model": "Solis 10kw Hybrid IP65 + Pylontech 16kw Battery IP65", "capacity": "10kW Hybrid IP65 + Pylontech 16kW IP65", "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal", "rate": 950000, "prevRate": 950000, "change": 0, "status": "new", "badge": "Pylontech Combo Deal", "warranty": "Official Solis + Pylontech Warranty"},
    {"brand": "Solis", "model": "Solis 12kw LV 3P IP65 + Pylontech 16kw Battery IP65", "capacity": "12kW LV 3-Phase IP65 + Pylontech 16kW IP65", "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal", "rate": 1075000, "prevRate": 1075000, "change": 0, "status": "new", "badge": "3P Pylontech Combo", "warranty": "Official Solis + Pylontech Warranty"},
    {"brand": "Solis", "model": "Solis 15kw LV 3P + Pylontech 16kw Battery IP65", "capacity": "15kW LV 3-Phase + Pylontech 16kW IP65", "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal", "rate": 1185000, "prevRate": 1185000, "change": 0, "status": "new", "badge": "3P Pylontech Combo", "warranty": "Official Solis + Pylontech Warranty"},
    {"brand": "Solis", "model": "Solis 18kw LV 3P IP65 + Pylontech 16kw Battery IP65", "capacity": "18kW LV 3-Phase IP65 + Pylontech 16kW IP65", "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal", "rate": 1280000, "prevRate": 1280000, "change": 0, "status": "new", "badge": "3P Pylontech Combo", "warranty": "Official Solis + Pylontech Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].essRates
  ],
  "cableRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].cableRates.map((item) => ({ ...item, prevRate: item.rate, change: 0, status: "stable" })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].accessoriesRates.map((item) => ({ ...item, prevRate: item.rate, change: 0, status: "stable" })),
  "systemRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["30-Nov-2026"].structureRates.map((item) => ({ ...item, prevRate: item.rate, change: 0, status: "stable" }))
};

// 03-Dec-2026 rates (Updated Ready Stock Panel Sheet; all existing brands/models/combos preserved)
ISLAMABAD_DAILY_SHEETS["03-Dec-2026"] = {
  "sheetVersion": "03-Dec-2026-v2",
  "publishedIso": "2026-12-03T14:45:00+05:00",
  "date": "03-December-2026",
  "label": "03-Dec-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.25, "prevRate": 41.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.25, "change": -0.25, "status": "down", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.25, "prevRate": 40.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 34.50, "prevRate": 34.00, "change": 0.50, "status": "up", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.50, "prevRate": 34.00, "change": 0.50, "status": "up", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.25, "prevRate": 36.00, "change": 0.25, "status": "up", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 41.75, "prevRate": 41.75, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.50, "prevRate": 43.50, "change": 0, "status": "stable", "badge": "ABC Commercial"},
    {"brand": "LEFN", "model": "LEFN 640W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.10, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].inverterRates,
  "batteryRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].batteryRates,
  "essRates": [
    {"brand": "GoodWe", "model": "GoodWe 6kW ES Uniq + Soluna Lyra 5kWh", "capacity": "6kW Hybrid + Soluna Lyra 5kWh", "type": "GoodWe x Soluna ES Uniq Combo Deal", "rate": 395000, "prevRate": 395000, "change": 0, "status": "new", "badge": "GoodWe x Soluna", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 8kW ES Uniq + Soluna Lyra 5kWh", "capacity": "8kW Hybrid + Soluna Lyra 5kWh", "type": "GoodWe x Soluna ES Uniq Combo Deal", "rate": 490000, "prevRate": 490000, "change": 0, "status": "new", "badge": "GoodWe x Soluna", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 10kW ES Uniq + Soluna Lyra 5kWh", "capacity": "10kW Hybrid + Soluna Lyra 5kWh", "type": "GoodWe x Soluna ES Uniq Combo Deal", "rate": 555000, "prevRate": 555000, "change": 0, "status": "new", "badge": "GoodWe x Soluna", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ES Uniq + Soluna Lyra 5kWh", "capacity": "12kW Hybrid + Soluna Lyra 5kWh", "type": "GoodWe x Soluna ES Uniq Combo Deal", "rate": 585000, "prevRate": 585000, "change": 0, "status": "new", "badge": "GoodWe x Soluna", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 8kW ES Uniq + Soluna 16kWh IP65", "capacity": "8kW Hybrid + Soluna 16kWh IP65", "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal", "rate": 880000, "prevRate": 880000, "change": 0, "status": "new", "badge": "Soluna 16kWh IP65", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 10kW ES Uniq + Soluna 16kWh IP65", "capacity": "10kW Hybrid + Soluna 16kWh IP65", "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal", "rate": 950000, "prevRate": 950000, "change": 0, "status": "new", "badge": "Soluna 16kWh IP65", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ES Uniq + Soluna 16kWh IP65", "capacity": "12kW Hybrid + Soluna 16kWh IP65", "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal", "rate": 975000, "prevRate": 975000, "change": 0, "status": "new", "badge": "Soluna 16kWh IP65", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ET LV 3-Phase + Soluna 16kWh IP65", "capacity": "12kW ET LV 3P + Soluna 16kWh IP65", "type": "GoodWe x Soluna ET LV 3-Phase Combo Deal", "rate": 1055000, "prevRate": 1055000, "change": 0, "status": "new", "badge": "ET LV 3-Phase", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 15kW ET LV 3-Phase + Soluna 16kWh IP65", "capacity": "15kW ET LV 3P + Soluna 16kWh IP65", "type": "GoodWe x Soluna ET LV 3-Phase Combo Deal", "rate": 1155000, "prevRate": 1155000, "change": 0, "status": "new", "badge": "ET LV 3-Phase", "warranty": "Local Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 6kW ES Uniq 1-Phase + 5kWh Lynx A G3", "capacity": "6kW IP66 + 5kWh Lynx A G3 (IP20)", "type": "GoodWe Official 5kWh Battery Combo Deal", "rate": 425000, "prevRate": 425000, "change": 0, "status": "new", "badge": "10-Yr Replacement", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 8kW ES Uniq 1-Phase + 5kWh Lynx A G3", "capacity": "8kW IP66 + 5kWh Lynx A G3 (IP20)", "type": "GoodWe Official 5kWh Battery Combo Deal", "rate": 520000, "prevRate": 520000, "change": 0, "status": "new", "badge": "10-Yr Replacement", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 10kW ES Uniq 1-Phase + 5kWh Lynx A G3", "capacity": "10kW IP66 + 5kWh Lynx A G3 (IP20)", "type": "GoodWe Official 5kWh Battery Combo Deal", "rate": 597000, "prevRate": 597000, "change": 0, "status": "new", "badge": "10-Yr Replacement", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ES Uniq 1-Phase + 5kWh Lynx A G3", "capacity": "12kW IP66 + 5kWh Lynx A G3 (IP20)", "type": "GoodWe Official 5kWh Battery Combo Deal", "rate": 627000, "prevRate": 627000, "change": 0, "status": "new", "badge": "10-Yr Replacement", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 8kW ES Uniq 1-Phase + 14.3kWh BAT Series", "capacity": "8kW IP66 + 14.3kWh GW14.3-BAT-LV-G10", "type": "GoodWe Official 14.3kWh Battery Combo Deal", "rate": 860000, "prevRate": 860000, "change": 0, "status": "new", "badge": "14.3kWh Combo", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 10kW ES Uniq 1-Phase + 14.3kWh BAT Series", "capacity": "10kW IP66 + 14.3kWh GW14.3-BAT-LV-G10", "type": "GoodWe Official 14.3kWh Battery Combo Deal", "rate": 930000, "prevRate": 930000, "change": 0, "status": "new", "badge": "14.3kWh Combo", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ES Uniq 1-Phase + 14.3kWh BAT Series", "capacity": "12kW IP66 + 14.3kWh GW14.3-BAT-LV-G10", "type": "GoodWe Official 14.3kWh Battery Combo Deal", "rate": 960000, "prevRate": 960000, "change": 0, "status": "new", "badge": "14.3kWh Combo", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 12kW ET LV 3-Phase + 14.3kWh BAT Series", "capacity": "12kW 3P IP66 + 14.3kWh GW14.3-BAT-LV-G10", "type": "GoodWe Official 3-Phase 14.3kWh Combo Deal", "rate": 1055000, "prevRate": 1055000, "change": 0, "status": "new", "badge": "3P 14.3kWh Combo", "warranty": "10 Years Replacement Warranty"},
    {"brand": "GoodWe", "model": "GoodWe 15kW ET LV 3-Phase + 14.3kWh BAT Series", "capacity": "15kW 3P IP66 + 14.3kWh GW14.3-BAT-LV-G10", "type": "GoodWe Official 3-Phase 14.3kWh Combo Deal", "rate": 1135000, "prevRate": 1135000, "change": 0, "status": "new", "badge": "3P 14.3kWh Combo", "warranty": "10 Years Replacement Warranty"},
    ...ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].essRates.map((item) => ({ ...item, prevRate: item.rate, change: 0, status: "stable" }))
  ],
  "cableRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["01-Dec-2026"].structureRates
};

// 04-Dec-2026 rates (Updated Ready Stock Panel Sheet; all existing brands/models/combos preserved)
ISLAMABAD_DAILY_SHEETS["04-Dec-2026"] = {
  "sheetVersion": "04-Dec-2026-v2",
  "publishedIso": "2026-12-04T15:00:00+05:00",
  "date": "04-December-2026",
  "label": "04-Dec-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.25, "prevRate": 41.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.25, "prevRate": 40.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 34.50, "prevRate": 35.00, "change": -0.50, "status": "down", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.25, "prevRate": 36.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 42.00, "prevRate": 41.75, "change": 0.25, "status": "up", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 42.00, "prevRate": 41.75, "change": 0.25, "status": "up", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.85, "prevRate": 43.50, "change": 0.35, "status": "up", "badge": "ABC Commercial"},
    {"brand": "LEFN", "model": "LEFN 640W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.10, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": [
    {"brand": "GoodWe", "model": "GOODWE 6KW 1-Phase Hybrid (IP66)", "capacity": "6.0 kW Single Phase", "type": "Single Phase IP66 Hybrid Inverter", "rate": 177000, "prevRate": 177000, "change": 0, "status": "new", "badge": "IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 8KW 1-Phase Hybrid (IP66)", "capacity": "8.0 kW Single Phase", "type": "Single Phase IP66 Hybrid Inverter", "rate": 288000, "prevRate": 288000, "change": 0, "status": "new", "badge": "IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 10KW 1-Phase Hybrid (IP66)", "capacity": "10.0 kW Single Phase", "type": "Single Phase IP66 Hybrid Inverter", "rate": 350000, "prevRate": 350000, "change": 0, "status": "new", "badge": "IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 12KW 1-Phase Hybrid (IP66)", "capacity": "12.0 kW Single Phase", "type": "Single Phase IP66 Hybrid Inverter", "rate": 378000, "prevRate": 378000, "change": 0, "status": "new", "badge": "IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 12KW 3-Phase Hybrid (IP66)", "capacity": "12.0 kW Three Phase", "type": "3-Phase IP66 Hybrid Inverter", "rate": 455000, "prevRate": 455000, "change": 0, "status": "new", "badge": "3P IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 15KW 3-Phase Hybrid (IP66)", "capacity": "15.0 kW Three Phase", "type": "3-Phase IP66 Hybrid Inverter", "rate": 550000, "prevRate": 550000, "change": 0, "status": "new", "badge": "3P IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    {"brand": "GoodWe", "model": "GOODWE 20KW 3-Phase Hybrid (IP66)", "capacity": "20.0 kW Three Phase", "type": "3-Phase IP66 Hybrid Inverter", "rate": 670000, "prevRate": 670000, "change": 0, "status": "new", "badge": "3P IP66 • 5-Yr Replacement", "warranty": "05-Year Replacement Warranty", "popular": true},
    ...ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].inverterRates
  ],
  "batteryRates": [
    {"brand": "GoodWe", "model": "GoodWe 5KWh IP20 Lithium Battery", "capacity": "5.0 kWh (IP20)", "type": "Indoor IP20 Modular LiFePO4", "rate": 255000, "prevRate": 255000, "change": 0, "status": "new", "badge": "5kWh IP20", "warranty": "Official Replacement Warranty", "popular": true},
    ...ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].batteryRates.map((item) =>
      item.brand === "GoodWe" && item.model === "GoodWe 16KWh IP65 Battery (Low Voltage)"
        ? { ...item, rate: 675000, prevRate: 580000, change: 95000, status: "up", badge: "16kWh IP65" }
        : item
    )
  ],
  "essRates": ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].essRates.map((item) =>
    item.brand === "GoodWe" && item.model === "GoodWe 12kW ES Uniq 1-Phase + 14.3kWh BAT Series"
      ? { ...item, rate: 980000, prevRate: 960000, change: 20000, status: "up" }
      : { ...item, prevRate: item.rate, change: 0, status: "stable" }
  ),
  "cableRates": ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["03-Dec-2026"].structureRates
};

// 11-Dec-2026 rates (Updated Itel Inverters/Batteries/ESS + Dyness Lithium Batteries; all existing brands/models/combos preserved)
ISLAMABAD_DAILY_SHEETS["11-Dec-2026"] = {
  "sheetVersion": "11-Dec-2026-v1",
  "publishedIso": "2026-12-14T10:50:00+05:00",
  "date": "11-December-2026",
  "label": "11-Dec-2026 (Ready Stock)",
  "rates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].rates.map((item) => ({
    ...item,
    prevRate: item.rate,
    change: 0,
    status: "stable"
  })),
  "inverterRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].inverterRates.map((inv) => {
    if (inv.brand === "Itel" && inv.model === "1.6kw PV-3200") {
      return { ...inv, rate: 43000, prevRate: 42500, change: 500, status: "up", badge: "IP-54 • 3-Yr Repl", warranty: "3-Year Replacement Warranty", note: "Works on single source as well" };
    }
    if (inv.brand === "Itel" && inv.model === "3KW Pro PV-4500") {
      return { ...inv, rate: 64000, prevRate: 68000, change: -4000, status: "down", badge: "IP-54 • 3-Yr Repl", warranty: "3-Year Replacement Warranty", note: "Works on single source as well" };
    }
    if (inv.brand === "Itel" && inv.model === "4KW Pro PV-6000") {
      return { ...inv, rate: 98000, prevRate: 102000, change: -4000, status: "down", badge: "IP-54 • 3-Yr Repl", warranty: "3-Year Replacement Warranty", note: "Works on single source as well" };
    }
    if (inv.brand === "Itel" && inv.model === "6KW Pro PV-8000") {
      return { ...inv, rate: 125000, prevRate: 127000, change: -2000, status: "down", badge: "IP-54 • 3-Yr Repl", warranty: "3-Year Replacement Warranty", note: "Works on single source as well" };
    }
    if (inv.brand === "Itel" && inv.model === "8KW PV-16000") {
      return {
        "brand": "Itel",
        "model": "8KW Pro PV-16000",
        "capacity": "8.0 kW",
        "type": "Hybrid IP-54 Pro (Single Source)",
        "rate": 171000,
        "prevRate": 172000,
        "change": -1000,
        "status": "down",
        "badge": "IP-54 • 3-Yr Repl",
        "warranty": "3-Year Replacement Warranty",
        "note": "Works on single source as well"
      };
    }
    if (inv.brand === "Itel" && inv.model === "6.6KW PV-13000 SP") {
      return { ...inv, rate: 168000, prevRate: 172000, change: -4000, status: "down", badge: "IP-66 • Single Phase", warranty: "Official Itel IP-66 Warranty", note: "Ready Stock" };
    }
    if (inv.brand === "Itel" && inv.model === "Itel 12KW Hybrid IP-66") {
      return {
        ...inv,
        "model": "12KW PV-24000 S/P (IP-66)",
        "capacity": "12.0 kW (Single Phase)",
        "type": "Hybrid IP-66 Single Phase",
        "rate": 308000,
        "prevRate": 310000,
        "change": -2000,
        "status": "down",
        "badge": "IP-66 • S/P PV-24000",
        "warranty": "Official Itel IP-66 Warranty",
        "note": "Ready Stock"
      };
    }
    return {
      ...inv,
      prevRate: inv.rate != null ? inv.rate : inv.prevRate,
      change: 0,
      status: "stable"
    };
  }),
  "batteryRates": [
    {"brand": "Dyness", "model": "DL 5.0C Pro", "capacity": "5.12 kWh (51.2V 100Ah)", "type": "LiFePO4 Lithium Battery", "rate": 213000, "prevRate": 213000, "change": 0, "status": "new", "badge": "New • Ready Stock", "warranty": "10 Years Official Warranty", "note": "Ready Stock", "popular": true},
    {"brand": "Dyness", "model": "DL 5.0F", "capacity": "5.12 kWh (51.2V 100Ah)", "type": "LiFePO4 Lithium Battery", "rate": 214000, "prevRate": 214000, "change": 0, "status": "new", "badge": "New • Ready Stock", "warranty": "10 Years Official Warranty", "note": "Ready Stock", "popular": true},
    {"brand": "Dyness", "model": "16-KWh IP65", "capacity": "16.0 kWh (51.2V 314Ah IP65)", "type": "Outdoor IP65 LiFePO4 Battery", "rate": 585000, "prevRate": 585000, "change": 0, "status": "new", "badge": "IP65 • Ready Stock", "warranty": "10 Years Official Warranty", "note": "Ready Stock", "popular": true},
    ...ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].batteryRates.map((bat) => {
      if (bat.brand === "Itel" && bat.model === "12V 100Ah") {
        return { ...bat, rate: 54000, prevRate: 54000, change: 0, status: "stable", badge: "IP-20 • 5-Yr Repl", warranty: "5-Year Replacement Warranty", note: "Ready Stock" };
      }
      if (bat.brand === "Itel" && bat.model === "25V 100Ah") {
        return { ...bat, rate: 114000, prevRate: 116000, change: -2000, status: "down", badge: "IP-20 • 5-Yr Repl", warranty: "5-Year Replacement Warranty", note: "Ready Stock" };
      }
      if (bat.brand === "Itel" && bat.model === "51V 100Ah") {
        return { ...bat, rate: 210000, prevRate: 210000, change: 0, status: "stable", badge: "IP-20 • 5-Yr Repl", warranty: "5-Year Replacement Warranty", note: "Ready Stock" };
      }
      if (bat.brand === "Itel" && bat.model === "51V 200Ah") {
        return { ...bat, rate: 415000, prevRate: 421000, change: -6000, status: "down", badge: "IP-20 • 5-Yr Repl", warranty: "5-Year Replacement Warranty", note: "Ready Stock" };
      }
      if (bat.brand === "Itel" && bat.model === "51V 314Ah") {
        return { ...bat, rate: 545000, prevRate: 558000, change: -13000, status: "down", badge: "IP-20 • 5-Yr Repl", warranty: "5-Year Replacement Warranty", note: "Ready Stock" };
      }
      return {
        ...bat,
        prevRate: bat.rate != null ? bat.rate : bat.prevRate,
        change: 0,
        status: "stable"
      };
    })
  ],
  "essRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].cableRates,
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].accessoriesRates,
  "systemRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["04-Dec-2026"].structureRates
};

// 14-Dec-2026 rates (Ready Stock Panels + N-Tech Cables/Accessories + Structure/Girder verified)
ISLAMABAD_DAILY_SHEETS["14-Dec-2026"] = {
  "sheetVersion": "14-Dec-2026-v4",
  "publishedIso": "2026-12-14T11:55:00+05:00",
  "date": "14-December-2026",
  "label": "14-Dec-2026 (Ready Stock)",
  "rates": [
    {"brand": "LONGi", "model": "Longi 645W BF", "rate": 41.25, "prevRate": 41.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 620W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 625W", "rate": 37.00, "prevRate": 37.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Astronergy", "model": "Astro 720W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 585W", "rate": 38.00, "prevRate": 38.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Jinko Solar", "model": "Jinko 645W", "rate": 39.25, "prevRate": 39.25, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 585W", "rate": 40.35, "prevRate": 40.25, "change": 0.10, "status": "up", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 625W", "rate": 40.10, "prevRate": 40.00, "change": 0.10, "status": "up", "badge": "Ready Stock"},
    {"brand": "Canadian Solar", "model": "Canadian 630W HJT", "rate": 40.00, "prevRate": 40.00, "change": 0, "status": "stable", "badge": "HJT Series"},
    {"brand": "OSDA", "model": "Osda 585W", "rate": 34.25, "prevRate": 34.50, "change": -0.25, "status": "down", "badge": "Ready Stock"},
    {"brand": "OSDA", "model": "Osda 615W", "rate": 34.25, "prevRate": 34.50, "change": -0.25, "status": "down", "badge": "Ready Stock"},
    {"brand": "Trina", "model": "Trina 590W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "new", "badge": "Ready Stock"},
    {"brand": "Trox", "model": "Trox 590W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 585W", "rate": 35.00, "prevRate": 35.00, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 615W", "rate": 35.50, "prevRate": 35.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 670W", "rate": 40.50, "prevRate": 40.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Korean", "model": "Korean 715W", "rate": 38.50, "prevRate": 38.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "Inverex", "model": "Inverex Mustang 620W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Jollywood 625W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Inverex", "model": "Inverex Mustang 720W", "rate": 42.50, "prevRate": 42.50, "change": 0, "status": "stable", "badge": "A-Grade w/ Docs"},
    {"brand": "Yingli", "model": "Yingli 630W", "rate": 36.75, "prevRate": 36.25, "change": 0.50, "status": "up", "badge": "Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 640W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 650W", "rate": 42.00, "prevRate": 42.00, "change": 0, "status": "stable", "badge": "ABC Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 665W 3N", "rate": 42.75, "prevRate": 42.50, "change": 0.25, "status": "up", "badge": "ABC 3N Ready Stock"},
    {"brand": "Aiko", "model": "Aiko 770W", "rate": 43.85, "prevRate": 43.85, "change": 0, "status": "stable", "badge": "ABC Commercial"},
    {"brand": "LEFN", "model": "LEFN 640W", "rate": 34.50, "prevRate": 34.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 590W", "rate": 36.50, "prevRate": 36.50, "change": 0, "status": "stable", "badge": "Ready Stock"},
    {"brand": "JA Solar", "model": "JA 625W", "rate": 37.10, "prevRate": 37.10, "change": 0, "status": "stable", "badge": "Ready Stock"}
  ],
  "inverterRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].inverterRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "batteryRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].batteryRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "essRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].accessoriesRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "systemRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["11-Dec-2026"].structureRates
};

// 15-Dec-2026 rates (Updated OSDA 585W/615W Rs 34.00/W, Aiko 770W Rs 44.00/W; all other panel/inverter/battery/ESS rates verified)
ISLAMABAD_DAILY_SHEETS["15-Dec-2026"] = {
  "sheetVersion": "15-Dec-2026-v1",
  "publishedIso": "2026-12-15T12:35:00+05:00",
  "date": "15-December-2026",
  "label": "15-Dec-2026 (Ready Stock)",
  "rates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].rates.map((item) => {
    if (item.brand === "OSDA" && item.model === "Osda 585W") {
      return { ...item, rate: 34.00, prevRate: 34.25, change: -0.25, status: "down", badge: "Ready Stock" };
    }
    if (item.brand === "OSDA" && item.model === "Osda 615W") {
      return { ...item, rate: 34.00, prevRate: 34.25, change: -0.25, status: "down", badge: "Ready Stock" };
    }
    if (item.brand === "Aiko" && item.model === "Aiko 770W") {
      return { ...item, rate: 44.00, prevRate: 43.85, change: 0.15, status: "up", badge: "ABC Commercial" };
    }
    return {
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    };
  }),
  "inverterRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].inverterRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "batteryRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].batteryRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "essRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].accessoriesRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "systemRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["14-Dec-2026"].structureRates
};

export const RAW_BASE_DAILY_SHEET_15_DEC = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"];

// 21-Dec-2026 rates (Panels + Dyness, Growatt, Zetara, Solis, SAJ, GoodWe inverters & batteries + N-Tech Accessories, Cables & Structure Rates)
ISLAMABAD_DAILY_SHEETS["21-Dec-2026"] = {
  "sheetVersion": "21-Dec-2026-v3",
  "publishedIso": "2026-12-22T14:44:00+05:00",
  "date": "21-December-2026",
  "label": "21-Dec-2026 (Ready Stock)",
  "rates": (() => {
    const updated = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].rates.map((item) => {
      if (item.brand === "LONGi" && item.model === "Longi 645W BF") {
        return { ...item, rate: 42.75, prevRate: 41.25, change: 1.50, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Aiko" && item.model === "Aiko 770W") {
        return { ...item, rate: 44.00, prevRate: 44.00, change: 0, status: "stable", badge: "ABC Commercial" };
      }
      if (item.brand === "Aiko" && item.model === "Aiko 650W") {
        return { ...item, rate: 42.25, prevRate: 42.00, change: 0.25, status: "up", badge: "ABC Ready Stock" };
      }
      if (item.brand === "Astronergy" && item.model === "Astro 720W") {
        return { ...item, rate: 38.75, prevRate: 38.50, change: 0.25, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
        return { ...item, rate: 41.25, prevRate: 39.25, change: 2.00, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 625W") {
        return { ...item, rate: 41.00, prevRate: 40.10, change: 0.90, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 630W HJT") {
        return { ...item, rate: 41.50, prevRate: 40.00, change: 1.50, status: "up", badge: "HJT Series" };
      }
      if (item.brand === "OSDA" && item.model === "Osda 585W") {
        return { ...item, rate: 34.75, prevRate: 34.00, change: 0.75, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "OSDA" && item.model === "Osda 615W") {
        return { ...item, rate: 34.75, prevRate: 34.00, change: 0.75, status: "up", badge: "Ready Stock" };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    // Insert new 21-Dec-2026 panel models cleanly alongside their respective brands
    const withNewModels = [];
    for (const item of updated) {
      withNewModels.push(item);
      if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
        withNewModels.push({
          brand: "Jinko Solar",
          model: "Jinko X-20 645W BF",
          capacity: "645W",
          type: "N-Type | Bifacial",
          rate: 39.90,
          prevRate: 41.25,
          change: -1.35,
          status: "new",
          badge: "A-Grade | Documented",
          note: "N-Type | Bifacial • A-Grade | Documented",
          warranty: "12 Yrs Product / 30 Yrs Power"
        });
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 585W") {
        withNewModels.push({
          brand: "Canadian Solar",
          model: "Canadian 590W",
          rate: 42.75,
          prevRate: 40.35,
          change: 2.40,
          status: "up",
          badge: "Ready Stock"
        });
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 630W HJT") {
        withNewModels.push({
          brand: "Canadian Solar",
          model: "Canadian 710W",
          rate: 41.50,
          prevRate: 41.50,
          change: 0,
          status: "new",
          badge: "Ready Stock"
        });
      }
      if (item.brand === "LEFN" && item.model === "LEFN 640W") {
        withNewModels.push({
          brand: "LEFN",
          model: "LEFN 630W",
          rate: 36.00,
          prevRate: 34.50,
          change: 1.50,
          status: "up",
          badge: "Ready Stock"
        });
      }
    }
    return withNewModels;
  })(),
  "inverterRates": (() => {
    const updated = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].inverterRates.map((item) => {
      if (item.brand === "Growatt" && item.model === "Growatt 6kW IP65 Hybrid (Single Phase)") {
        return {
          ...item,
          model: "Growatt SPM 6KW IP66 (Single Phase)",
          capacity: "6.0 kW (Single Phase IP66)",
          type: "Hybrid Single Phase IP66",
          rate: 188000,
          prevRate: 185000,
          change: 3000,
          status: "up",
          badge: "SPM 6KW IP66"
        };
      }
      if (item.brand === "Growatt" && item.model === "Growatt 10kW Hybrid (3-Phase)") {
        return {
          ...item,
          model: "Growatt WIT 10KW (3-Phase Hybrid)",
          capacity: "10.0 kW (3-Phase)",
          type: "Hybrid 3-Phase Inverter",
          rate: 400000,
          prevRate: 400000,
          change: 0,
          status: "stable",
          badge: "WIT 10KW 3P Hybrid"
        };
      }
      if (item.brand === "Growatt" && item.model === "Growatt 15kW Hybrid (3-Phase)") {
        return {
          ...item,
          model: "Growatt WIT 15KW (3-Phase Hybrid)",
          capacity: "15.0 kW (3-Phase)",
          type: "Hybrid 3-Phase Inverter",
          rate: 485000,
          prevRate: 495000,
          change: -10000,
          status: "down",
          badge: "WIT 15KW 3P Hybrid"
        };
      }
      if (item.brand === "Growatt" && item.model === "Growatt 20kW Hybrid (3-Phase)") {
        return {
          ...item,
          model: "Growatt WIT 20KW (3-Phase Hybrid)",
          capacity: "20.0 kW (3-Phase)",
          type: "Commercial Hybrid 3-Phase",
          rate: 650000,
          prevRate: 655000,
          change: -5000,
          status: "down",
          badge: "WIT 20KW 3P Commercial"
        };
      }
      if (item.brand === "Solis" && item.model === "SOLIS 06KW PLUS Hybrid Inverter") {
        return { ...item, rate: 190000, prevRate: 207000, change: -17000, status: "down" };
      }
      if (item.brand === "Solis" && item.model === "SOLIS 08KW PLUS Hybrid Inverter") {
        return { ...item, rate: 295000, prevRate: 308000, change: -13000, status: "down" };
      }
      if (item.brand === "Solis" && item.model === "SOLIS 10KW PLUS Hybrid Inverter") {
        return { ...item, rate: 340000, prevRate: 364000, change: -24000, status: "down" };
      }
      if (item.brand === "SAJ") {
        return {
          ...item,
          type: item.type || (item.model.includes("Single Phase") ? "Single Phase Hybrid Inverter" : "Three Phase Hybrid Inverter"),
          prevRate: item.rate != null ? item.rate : item.prevRate,
          change: 0,
          status: "stable"
        };
      }
      if (item.brand === "GoodWe" && item.model === "GOODWE 6KW 1-Phase Hybrid (IP66)") {
        return { ...item, rate: 175000, prevRate: 177000, change: -2000, status: "down" };
      }
      if (item.brand === "GoodWe" && item.model === "GOODWE 8KW 1-Phase Hybrid (IP66)") {
        return { ...item, rate: 275000, prevRate: 288000, change: -13000, status: "down" };
      }
      if (item.brand === "GoodWe" && item.model === "GOODWE 10KW 1-Phase Hybrid (IP66)") {
        return { ...item, rate: 345000, prevRate: 350000, change: -5000, status: "down" };
      }
      if (item.brand === "GoodWe" && item.model === "GOODWE 12KW 1-Phase Hybrid (IP66)") {
        return { ...item, rate: 375000, prevRate: 378000, change: -3000, status: "down" };
      }
      if (item.brand === "GoodWe" && item.model === "GOODWE 20KW 3-Phase Hybrid (IP66)") {
        return { ...item, rate: 680000, prevRate: 670000, change: 10000, status: "up" };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    const withNewInverters = [];
    for (const item of updated) {
      withNewInverters.push(item);
      if (item.brand === "Growatt" && item.model === "Growatt SPM 6KW IP66 (Single Phase)") {
        withNewInverters.push(
          {
            brand: "Growatt",
            model: "Growatt SPE 6KW IP21 (5Y)",
            capacity: "6.0 kW (Single Phase IP21)",
            type: "Hybrid Single Phase IP21 (5Y Warranty)",
            rate: 128000,
            prevRate: 128000,
            change: 0,
            status: "new",
            badge: "SPE 6KW IP21 • 5Y",
            warranty: "5 Years Official Warranty"
          },
          {
            brand: "Growatt",
            model: "Growatt SPM 6KW-HU2 IP66",
            capacity: "6.0 kW (Single Phase IP66)",
            type: "Hybrid Single Phase HU2 IP66",
            rate: 180000,
            prevRate: 180000,
            change: 0,
            status: "new",
            badge: "SPM 6KW-HU2 IP66",
            warranty: "5 Years Official Warranty"
          },
          {
            brand: "Growatt",
            model: "Growatt SPH 10KW IP66",
            capacity: "10.0 kW (Single Phase IP66)",
            type: "Hybrid Single Phase IP66",
            rate: 353000,
            prevRate: 353000,
            change: 0,
            status: "new",
            badge: "SPH 10KW IP66",
            warranty: "5 Years Official Warranty"
          },
          {
            brand: "Growatt",
            model: "Growatt SPE 12KW IP21 (5Y)",
            capacity: "12.0 kW (Single Phase IP21)",
            type: "Hybrid Single Phase IP21 (5Y Warranty)",
            rate: 276000,
            prevRate: 276000,
            change: 0,
            status: "new",
            badge: "SPE 12KW IP21 • 5Y",
            warranty: "5 Years Official Warranty"
          }
        );
      }
      if (item.brand === "Growatt" && item.model === "Growatt WIT 15KW (3-Phase Hybrid)") {
        withNewInverters.push({
          brand: "Growatt",
          model: "Growatt SPE 15KW (5Y) (3-Phase)",
          capacity: "15.0 kW (3-Phase)",
          type: "Hybrid 3-Phase Inverter (5Y Warranty)",
          rate: 395000,
          prevRate: 395000,
          change: 0,
          status: "new",
          badge: "SPE 15KW 3P • 5Y",
          warranty: "5 Years Official Warranty"
        });
      }
      if (item.brand === "Solis" && item.model === "SOLIS 10KW PLUS Hybrid Inverter") {
        withNewInverters.push(
          {
            brand: "Solis",
            model: "SOLIS 15-KW (3-Phase Hybrid L/V)",
            capacity: "15.0 kW (3-Phase LV)",
            type: "3-Phase Hybrid L/V Inverter",
            rate: 580000,
            prevRate: 580000,
            change: 0,
            status: "new",
            badge: "3-Phase Hybrid L/V",
            warranty: "5 Years Official Warranty",
            popular: true
          },
          {
            brand: "Solis",
            model: "SOLIS 18KW (3-Phase Hybrid L/V)",
            capacity: "18.0 kW (3-Phase LV)",
            type: "3-Phase Hybrid L/V Inverter",
            rate: 715000,
            prevRate: 715000,
            change: 0,
            status: "new",
            badge: "3-Phase Hybrid L/V",
            warranty: "5 Years Official Warranty",
            popular: true
          }
        );
      }
    }
    return withNewInverters;
  })(),
  "batteryRates": (() => {
    const updated = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].batteryRates.map((item) => {
      if (item.brand === "Growatt" && item.model === "Growatt 5kW Lithium Battery (5.12kWh)") {
        return {
          ...item,
          model: "Growatt 05KWh IP20 Lithium Battery (5.12kWh)",
          type: "Indoor IP20 LiFePO4 Lithium Battery",
          rate: 205000,
          prevRate: 207000,
          change: -2000,
          status: "down",
          badge: "05KWh IP20"
        };
      }
      if (item.brand === "Growatt" && item.model === "Growatt 16kW Lithium Battery (16kWh)") {
        return {
          ...item,
          model: "Growatt 16KW IP21 Lithium Battery (16kWh)",
          type: "IP21 High Capacity LiFePO4 Battery",
          rate: 543000,
          prevRate: 555000,
          change: -12000,
          status: "down",
          badge: "16KW IP21"
        };
      }
      if (item.brand === "GoodWe" && item.model === "GoodWe 16KWh IP65 Battery (Low Voltage)") {
        return { ...item, rate: 705000, prevRate: 675000, change: 30000, status: "up" };
      }
      if (item.brand === "Lithium" && item.model === "51V 314Ah IP-65") {
        return {
          ...item,
          type: "Outdoor IP-65 LiFePO4 Battery",
          rate: 565000,
          prevRate: 565000,
          change: 0,
          status: "stable",
          badge: "IP-65 • SAJ Stock"
        };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    const withNewBatteries = [];
    for (const item of updated) {
      withNewBatteries.push(item);
      if (item.brand === "Dyness" && item.model === "DL 5.0F") {
        withNewBatteries.push({
          brand: "Dyness",
          model: "16-Kwh IP20 Power brick SC",
          capacity: "16.0 kWh (IP20 Power Brick SC)",
          type: "Indoor IP20 Power Brick SC LiFePO4 Battery",
          rate: 574000,
          prevRate: 574000,
          change: 0,
          status: "new",
          badge: "IP20 Power Brick SC",
          warranty: "10 Years Official Warranty",
          note: "Ready Stock",
          popular: true
        });
      }
      if (item.brand === "Growatt" && item.model === "Growatt 16KW IP21 Lithium Battery (16kWh)") {
        withNewBatteries.push({
          brand: "Zetara",
          model: "Zetara 5KW IP65",
          capacity: "5.12 kWh (51.2V 100Ah IP65)",
          type: "Outdoor IP65 LiFePO4 Lithium Battery",
          rate: 230000,
          prevRate: 230000,
          change: 0,
          status: "new",
          badge: "5KW IP65 Outdoor",
          warranty: "Official Replacement Warranty",
          popular: true
        });
      }
      if (item.brand === "GoodWe" && item.model === "GoodWe 16KWh IP65 Battery (Low Voltage)") {
        withNewBatteries.push({
          brand: "GoodWe",
          model: "GoodWe 14.3KWh LiFePO4 Battery (IP20)",
          capacity: "14.3 kWh (IP20)",
          type: "Indoor IP20 LiFePO4 Battery",
          rate: 590000,
          prevRate: 590000,
          change: 0,
          status: "new",
          badge: "14.3kWh IP20",
          warranty: "Official Replacement Warranty",
          popular: true
        });
      }
    }
    return withNewBatteries;
  })(),
  "essRates": ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": (() => {
    const updated = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].cableRates.map((item) => {
      if (item.brand === "Fast Cables" && item.model === "4 mm2 DC PVC-PVC") {
        return {
          ...item,
          capacity: "90m Coil: Rs. 24,300",
          type: "DC PVC-PVC Solar Cable (Rs. 270/m)",
          rate: 270,
          prevRate: 270,
          change: 0,
          status: "up",
          badge: "90m Coil Rs 24,300",
          warranty: "90m Coil Rs 24,300 • Market Rate"
        };
      }
      if (item.brand === "Fast Cables" && item.model === "6 mm2 DC PVC-PVC") {
        return {
          ...item,
          brand: "Newage / Fast Cables",
          model: "6 mm2 DC PVC-PVC NEWAGE",
          capacity: "90m Coil: Rs. 33,300",
          type: "DC PVC-PVC Solar Cable (Rs. 370/m)",
          rate: 370,
          prevRate: 390,
          change: -20,
          status: "down",
          badge: "90m Coil Rs 33,300",
          warranty: "90m Coil Rs 33,300 • Market Rate"
        };
      }
      if (item.brand === "MCI Cables" && item.model === "6 mm2 XLPE/PVC") {
        return {
          ...item,
          capacity: "90m Coil (~Rs. 331/m eq.)",
          rate: 29800,
          prevRate: 28800,
          change: 1000,
          status: "up"
        };
      }
      if (item.brand === "Newage Cables" && item.model === "4 mm2 AC") {
        return { ...item, rate: 19500, prevRate: 17500, change: 2000, status: "up" };
      }
      if (item.brand === "Newage Cables" && item.model === "6mm AC") {
        return { ...item, rate: 29500, prevRate: 27500, change: 2000, status: "up" };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    const withNewCables = [];
    for (const item of updated) {
      withNewCables.push(item);
      if (item.brand === "MCI Cables" && item.model === "6 mm2 XLPE/PVC") {
        withNewCables.push(
          {
            brand: "NTECH Cables",
            model: "NTECH DC 4mm2 XLPE/PVC",
            capacity: "90m Roll (~Rs. 211/m eq.)",
            type: "NTECH DC XLPE/PVC Solar Cable (90m Roll)",
            rate: 19000,
            prevRate: 19000,
            change: 0,
            status: "new",
            badge: "NTECH 4mm² Roll",
            unitLabel: "/ Roll",
            warranty: "90m Full Roll Rate"
          },
          {
            brand: "NTECH Cables",
            model: "NTECH 6mm2 XLPE/PVC",
            capacity: "90m Roll (~Rs. 289/m eq.)",
            type: "NTECH 6mm² XLPE/PVC Solar Cable (90m Roll)",
            rate: 26000,
            prevRate: 26000,
            change: 0,
            status: "new",
            badge: "NTECH 6mm² Roll",
            unitLabel: "/ Roll",
            warranty: "90m Full Roll Rate"
          }
        );
      }
    }
    return withNewCables;
  })(),
  "accessoriesRates": (() => {
    const updated = ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].accessoriesRates.map((item) => {
      if (item.brand === "Chint" && item.model === "AC Breaker 4P 63A") {
        return { ...item, rate: 2600, prevRate: 2500, change: 100, status: "up" };
      }
      if (item.brand === "Chint" && item.model === "AC Breaker 2P 63A") {
        return { ...item, rate: 1300, prevRate: 1150, change: 150, status: "up" };
      }
      if (item.brand === "Chint" && item.model === "AC SPD 4P 40KA") {
        return { ...item, rate: 12500, prevRate: 10500, change: 2000, status: "up" };
      }
      if (item.brand === "Tomzen" && item.model === "AC 2P 63A") {
        return { ...item, rate: 1000, prevRate: 1100, change: -100, status: "down" };
      }
      if (item.brand === "Tomzen" && item.model === "AC SPD 4P") {
        return { ...item, rate: 3200, prevRate: 3000, change: 200, status: "up" };
      }
      if (item.brand === "OPAS" && item.model === "OPAS BREAKER C/O 4P") {
        return {
          ...item,
          brand: "Tomzen",
          model: "TOMZN BREAKER C/O 4P",
          type: "Tomzen / OPAS 4P Breaker Changeover Switch",
          badge: "TOMZN 4P C/O",
          rate: 2500,
          prevRate: 2500,
          change: 0,
          status: "stable"
        };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    const withNewAccessories = [];
    for (const item of updated) {
      withNewAccessories.push(item);
      if (item.brand === "Chint" && item.model === "MCCB 100A 4P") {
        withNewAccessories.push(
          {
            brand: "Chint",
            model: "EARTHING 2.5MM DC ROLL",
            capacity: "2.5mm² Full DC Roll",
            type: "DC Solar Earthing Wire Roll",
            rate: 10500,
            prevRate: 10500,
            change: 0,
            status: "new",
            badge: "2.5mm² DC Earth Roll",
            warranty: "Pure Copper Roll"
          },
          {
            brand: "Chint",
            model: "EARTHING 4MM DC ROLL",
            capacity: "4.0mm² Full DC Roll",
            type: "DC Solar Earthing Wire Roll",
            rate: 17000,
            prevRate: 17000,
            change: 0,
            status: "new",
            badge: "4mm² DC Earth Roll",
            warranty: "Pure Copper Roll"
          },
          {
            brand: "Accufit",
            model: "PVC Pipes Accufit 1 inch",
            capacity: "1-Inch Heavy Duty Conduit",
            type: "Accufit Solar uPVC Conduit Pipe",
            rate: 350,
            prevRate: 350,
            change: 0,
            status: "new",
            badge: "Accufit 1\" PVC Pipe",
            warranty: "Per Length Rate"
          },
          {
            brand: "Accufit",
            model: "PVC Pipes Accufit 3/4 inch",
            capacity: "3/4-Inch Heavy Duty Conduit",
            type: "Accufit Solar uPVC Conduit Pipe",
            rate: 260,
            prevRate: 260,
            change: 0,
            status: "new",
            badge: "Accufit 3/4\" PVC Pipe",
            warranty: "Per Length Rate"
          }
        );
      }
    }
    return withNewAccessories;
  })(),
  "systemRates": ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].systemRates,
  "structureRates": ISLAMABAD_DAILY_SHEETS["15-Dec-2026"].structureRates
};

// 24-Dec-2026 Verified Live Rates (Panels + Structure & Girder + Complete 36-Item Structure Rate Sheet)
ISLAMABAD_DAILY_SHEETS["24-Dec-2026"] = {
  "sheetVersion": "24-Dec-2026-v2",
  "publishedIso": "2026-12-24T12:00:00+05:00",
  "date": "24-December-2026",
  "label": "24-Dec-2026 (Ready Stock)",
  "rates": (() => {
    const mapped = ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].rates.map((item) => {
      if (item.brand === "LONGi" && item.model === "Longi 645W BF") {
        return { ...item, model: "Longi Himo X10 645W BF", capacity: "645W", type: "Hi-MO X10 N-Type | Bifacial", rate: 42.75, prevRate: 42.75, change: 0, status: "stable", badge: "Ready Stock" };
      }
      if (item.brand === "Astronergy" && item.model === "Astro 620W") {
        return { ...item, model: "Astro N-Type BF 620W", capacity: "620W", type: "N-Type | Bifacial", rate: 37.50, prevRate: 37.00, change: 0.50, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Astronergy" && item.model === "Astro 625W") {
        return { ...item, rate: 37.25, prevRate: 37.00, change: 0.25, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Astronergy" && item.model === "Astro 720W") {
        return { ...item, model: "Astro N-Type BF 720W", capacity: "720W", type: "N-Type | Bifacial", rate: 38.75, prevRate: 38.50, change: 0.25, status: "up", badge: "Ready Stock" };
      }
      if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
        return { ...item, rate: 39.90, prevRate: 41.25, change: -1.35, status: "down", badge: "Ready Stock" };
      }
      if (item.brand === "Jinko Solar" && item.model === "Jinko X-20 645W BF") {
        return { ...item, rate: 39.90, prevRate: 39.90, change: 0, status: "stable", badge: "A-Grade | Documented" };
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 590W") {
        return { ...item, rate: 42.75, prevRate: 42.75, change: 0, status: "stable", badge: "Ready Stock" };
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 625W") {
        return { ...item, rate: 41.00, prevRate: 41.00, change: 0, status: "stable", badge: "Ready Stock" };
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 710W") {
        return { ...item, rate: 41.25, prevRate: 41.50, change: -0.25, status: "down", badge: "Ready Stock" };
      }
      if (item.brand === "Inverex" && item.model === "Inverex Mustang 620W") {
        return { ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "A-Grade w/ Docs" };
      }
      if (item.brand === "OSDA" && item.model === "Osda 585W") {
        return { ...item, rate: 34.50, prevRate: 34.75, change: -0.25, status: "down", badge: "Ready Stock" };
      }
      if (item.brand === "OSDA" && item.model === "Osda 615W") {
        return { ...item, rate: 34.50, prevRate: 34.75, change: -0.25, status: "down", badge: "Ready Stock" };
      }
      if (item.brand === "Trox" && item.model === "Trox 590W") {
        return { ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" };
      }
      if (item.brand === "LEFN" && item.model === "LEFN 630W") {
        return { ...item, rate: 36.00, prevRate: 36.00, change: 0, status: "stable", badge: "Ready Stock" };
      }
      return {
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      };
    });

    return [
      ...mapped,
      { brand: "JA Solar", model: "JA N-Type BF 585W", capacity: "585W", type: "N-Type | Bifacial", rate: 38.50, prevRate: 38.50, change: 0, status: "new", badge: "Ready Stock" },
      { brand: "JESKO", model: "JESKO N-Type BF 585W", capacity: "585W", type: "N-Type | Bifacial", rate: 35.75, prevRate: 35.75, change: 0, status: "new", badge: "Ready Stock" },
      { brand: "JESKO", model: "JESKO HJT 740W", capacity: "740W", type: "HJT | Bifacial", rate: 36.50, prevRate: 36.50, change: 0, status: "new", badge: "HJT Ready Stock" },
      { brand: "TCL", model: "TCL N-Type BF 615W", capacity: "615W", type: "N-Type | Bifacial", rate: 36.50, prevRate: 36.50, change: 0, status: "new", badge: "Ready Stock" },
      { brand: "Astronergy", model: "Astro N-Type BF 590W", capacity: "590W", type: "N-Type | Bifacial", rate: 38.00, prevRate: 38.00, change: 0, status: "new", badge: "Ready Stock" }
    ];
  })(),
  "inverterRates": [
    ...ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].inverterRates.map((item) => ({
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    })),
    { brand: "Sofar", model: "Sofar 6KW Single Phase Hybrid Inverter", capacity: "6.0 kW (Single Phase)", type: "Hybrid Single Phase Inverter", rate: 195000, prevRate: 195000, change: 0, status: "new", badge: "Sofar 1P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 8KW Single Phase Hybrid Inverter", capacity: "8.0 kW (Single Phase)", type: "Hybrid Single Phase Inverter", rate: 275000, prevRate: 275000, change: 0, status: "new", badge: "Sofar 1P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 10KW Single Phase Hybrid Inverter", capacity: "10.0 kW (Single Phase)", type: "Hybrid Single Phase Inverter", rate: 350000, prevRate: 350000, change: 0, status: "new", badge: "Sofar 1P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 12KW Single Phase Hybrid Inverter", capacity: "12.0 kW (Single Phase)", type: "Hybrid Single Phase Inverter", rate: 390000, prevRate: 390000, change: 0, status: "new", badge: "Sofar 1P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 12KW 3-Phase Hybrid Inverter", capacity: "12.0 kW (3-Phase)", type: "Hybrid 3-Phase Inverter", rate: 480000, prevRate: 480000, change: 0, status: "new", badge: "Sofar 3P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 15KW 3-Phase Hybrid Inverter", capacity: "15.0 kW (3-Phase)", type: "Hybrid 3-Phase Inverter", rate: 550000, prevRate: 550000, change: 0, status: "new", badge: "Sofar 3P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "Sofar", model: "Sofar 20KW 3-Phase Hybrid Inverter", capacity: "20.0 kW (3-Phase)", type: "Hybrid 3-Phase Inverter", rate: 690000, prevRate: 690000, change: 0, status: "new", badge: "Sofar 3P Hybrid", warranty: "5 Years Official Warranty", popular: true },
    { brand: "PAWA", model: "PAWA 4KW PRO PV5600 Hybrid Inverter", capacity: "4.0 kW (PV5600)", type: "Hybrid Single Phase PRO Inverter", rate: 102000, prevRate: 102000, change: 0, status: "new", badge: "PAWA PRO PV5600", warranty: "Official Warranty", popular: true }
  ],
  "batteryRates": [
    ...ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].batteryRates.map((item) => ({
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    })),
    { brand: "JESKO", model: "JESKO 5kWh Lithium Battery", capacity: "5kWh (5.12 kWh LiFePO4)", type: "LiFePO4 Lithium Battery", rate: 210000, prevRate: 210000, change: 0, status: "new", badge: "JESKO 5kWh", warranty: "Official Replacement Warranty", popular: true },
    { brand: "JESKO", model: "JESKO 10kWh Lithium Battery", capacity: "10kWh (10.24 kWh LiFePO4)", type: "LiFePO4 Lithium Battery", rate: 420000, prevRate: 420000, change: 0, status: "new", badge: "JESKO 10kWh", warranty: "Official Replacement Warranty", popular: true },
    { brand: "JESKO", model: "JESKO 16kWh Lithium Battery", capacity: "16kWh (16.0 kWh LiFePO4)", type: "LiFePO4 Lithium Battery", rate: 550000, prevRate: 550000, change: 0, status: "new", badge: "JESKO 16kWh", warranty: "Official Replacement Warranty", popular: true }
  ],
  "essRates": ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].accessoriesRates.map((item) => {
    if (item.brand === "Earthing" && /copper rod 4ft/i.test(item.model || "")) {
      return { ...item, rate: 5200, prevRate: 5100, change: 100, status: "up" };
    }
    return {
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    };
  }),
  "systemRates": ISLAMABAD_DAILY_SHEETS["21-Dec-2026"].systemRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "structureRates": [
    {"brand": "GI Frame", "model": "14-Gauge L2 Solar Mounting Frame", "capacity": "Standard Panels (14 SWG)", "type": "L2 Mounting Frame", "rate": 4000, "prevRate": 4000, "change": 0, "status": "stable", "badge": "14-Gauge L2", "warranty": "Hot-Dip Galvanized"},
    {"brand": "GI Frame", "model": "14-Gauge L2 Solar Mounting Frame (700W)", "capacity": "700W High-Watt Panels (14 SWG)", "type": "L2 Heavy Mounting Frame", "rate": 5500, "prevRate": 5500, "change": 0, "status": "stable", "badge": "700W 14-Gauge L2", "warranty": "Heavy Duty"},
    {"brand": "GI Frame", "model": "14-Gauge L3 Solar Mounting Frame", "capacity": "3 Panels / Wide Span (14 SWG)", "type": "L3 Mounting Frame", "rate": 7000, "prevRate": 7000, "change": 0, "status": "stable", "badge": "14-Gauge L3", "warranty": "Heavy Duty"},
    {"brand": "Mughal Steel", "model": "Mughal Girder / Feet", "capacity": "Per Foot", "type": "Elevated Girder Beam", "rate": 435, "prevRate": 435, "change": 0, "status": "stable", "badge": "Elevated Structure", "warranty": "Structural Steel"},
    {"brand": "GI Channel", "model": "C-Channel 15.5FT (16 SWG)", "capacity": "15.5 Feet (16 SWG)", "type": "Galvanized C-Channel", "rate": 2800, "prevRate": 2800, "change": 0, "status": "stable", "badge": "16 SWG • 15.5FT", "warranty": "Anti-Rust Coated"},
    {"brand": "GI Channel", "model": "C-Channel 11.5FT (16 SWG)", "capacity": "11.5 Feet (16 SWG)", "type": "Galvanized C-Channel", "rate": 2300, "prevRate": 2300, "change": 0, "status": "stable", "badge": "16 SWG • 11.5FT", "warranty": "Anti-Rust Coated"},
    {"brand": "GI Channel", "model": "C-Channel 15.5FT (14 SWG)", "capacity": "15.5 Feet (14 SWG)", "type": "Heavy Galvanized C-Channel", "rate": 3800, "prevRate": 3800, "change": 0, "status": "stable", "badge": "14 SWG • 15.5FT", "warranty": "Heavy Duty 14G"},
    {"brand": "GI Channel", "model": "C-Channel 11.5FT (14 SWG)", "capacity": "11.5 Feet (14 SWG)", "type": "Heavy Galvanized C-Channel", "rate": 2800, "prevRate": 2800, "change": 0, "status": "stable", "badge": "14 SWG • 11.5FT", "warranty": "Heavy Duty 14G"},
    {"brand": "Cutting Tools", "model": "Cutting Disk - 14\"", "capacity": "14-Inch Per Piece", "type": "Steel Fabrication Cutting Disc", "rate": 600, "prevRate": 600, "change": 0, "status": "stable", "badge": "14-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-5\"", "capacity": "5-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "5-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-4\"", "capacity": "4-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 70, "prevRate": 70, "change": 0, "status": "stable", "badge": "4-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-7\"", "capacity": "7-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 150, "prevRate": 150, "change": 0, "status": "stable", "badge": "7-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Cutting Tools", "model": "Cutting Milli Disk-9\"", "capacity": "9-Inch Per Piece", "type": "Angle Grinder Cutting Disc", "rate": 250, "prevRate": 250, "change": 0, "status": "stable", "badge": "9-Inch Disc", "warranty": "Fabrication Consumable"},
    {"brand": "Iron Pipe", "model": "Iron Pipe 1.5\" x 1.5\" (18 SWG)", "capacity": "1.5\" x 1.5\" Square (18 SWG)", "type": "Structural Square Pipe", "rate": 2300, "prevRate": 2300, "change": 0, "status": "stable", "badge": "18 SWG Square Pipe", "warranty": "Elevated Frame Spec"},
    {"brand": "Iron Pipe", "model": "Iron Pipe 1.5\" x 1.5\" (16 SWG)", "capacity": "1.5\" x 1.5\" Square (16 SWG)", "type": "Heavy Structural Square Pipe", "rate": 2900, "prevRate": 2900, "change": 0, "status": "stable", "badge": "16 SWG Heavy Pipe", "warranty": "Elevated Frame Spec"},
    {"brand": "Mounting Plate", "model": "Base Plate 7\" x 7\"", "capacity": "7\" x 7\" Per Piece", "type": "Roof Anchor Base Plate", "rate": 400, "prevRate": 400, "change": 0, "status": "stable", "badge": "7x7 Base Plate", "warranty": "Heavy MS Steel"},
    {"brand": "Mounting Plate", "model": "Base Plate 8\" x 8\"", "capacity": "8\" x 8\" Per Piece", "type": "Heavy Roof Anchor Base Plate", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "8x8 Base Plate", "warranty": "Heavy MS Steel"},
    {"brand": "Mounting Plate", "model": "Top Plate", "capacity": "Per Piece", "type": "Girder & Column Top Plate", "rate": 300, "prevRate": 300, "change": 0, "status": "stable", "badge": "Top Plate", "warranty": "Structural Steel"},
    {"brand": "Consumables", "model": "Welding Electrodes (Box)", "capacity": "Per Full Box", "type": "Structure Fabrication Welding Rods", "rate": 1100, "prevRate": 1100, "change": 0, "status": "stable", "badge": "Full Box", "warranty": "Fabrication Supply"},
    {"brand": "Consumables", "model": "Magic Epoxy (500 gram x 2)", "capacity": "1 Kg Twin Pack (500g x 2)", "type": "Waterproof Roof Anchor Epoxy", "rate": 1700, "prevRate": 1700, "change": 0, "status": "stable", "badge": "500g x 2 Pack", "warranty": "Sealing & Grouting"},
    {"brand": "Paints & Coat", "model": "Paint Enamel -Qtr (Black)", "capacity": "Quarter Tin (Black)", "type": "Anti-Rust Structure Enamel", "rate": 800, "prevRate": 800, "change": 0, "status": "stable", "badge": "Quarter Tin", "warranty": "Weather Shield"},
    {"brand": "Paints & Coat", "model": "Roller", "capacity": "Per Piece", "type": "Structure Paint Roller", "rate": 90, "prevRate": 90, "change": 0, "status": "stable", "badge": "Paint Tool", "warranty": "Fabrication Supply"},
    {"brand": "Paints & Coat", "model": "Spray Paint (Silver) + (Black)", "capacity": "Per Can", "type": "Weld Joint Touch-Up Spray", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "Silver / Black", "warranty": "Anti-Rust Touch-Up"},
    {"brand": "Consumables", "model": "Kerosene Oil", "capacity": "Per Bottle / Unit", "type": "Paint Thinner & Surface Cleaner", "rate": 500, "prevRate": 500, "change": 0, "status": "stable", "badge": "Solvent", "warranty": "Fabrication Supply"},
    {"brand": "Fasteners", "model": "Rawlbolts M10", "capacity": "Per Piece (M10)", "type": "Concrete Expansion Anchor Bolt", "rate": 65, "prevRate": 65, "change": 0, "status": "stable", "badge": "M10 Anchor", "warranty": "Heavy Fixing"},
    {"brand": "Fasteners", "model": "Rawlbolts M10 Power", "capacity": "Per Piece (M10 Power)", "type": "High-Load Power Expansion Bolt", "rate": 70, "prevRate": 70, "change": 0, "status": "stable", "badge": "M10 Power", "warranty": "High Pullout Load"},
    {"brand": "Fasteners", "model": "Power Anchor Bolt 4\"", "capacity": "4-Inch Per Piece", "type": "Heavy Roof Power Anchor Bolt", "rate": 90, "prevRate": 90, "change": 0, "status": "stable", "badge": "4-Inch Anchor", "warranty": "Elevated Roof Spec"},
    {"brand": "Fasteners", "model": "Power Anchor Bolt 6\"", "capacity": "6-Inch Per Piece", "type": "Extra-Deep Power Anchor Bolt", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "6-Inch Anchor", "warranty": "High Wind Anchoring"},
    {"brand": "Fasteners", "model": "Rawlbolts M12", "capacity": "Per Piece (M12)", "type": "Heavy Duty M12 Concrete Rawlbolt", "rate": 100, "prevRate": 100, "change": 0, "status": "stable", "badge": "M12 Heavy", "warranty": "Industrial Fixing"},
    {"brand": "Fasteners", "model": "Nut + Bolt + 2 x Washers", "capacity": "Per Set", "type": "Solar Frame Assembly Hardware", "rate": 23, "prevRate": 23, "change": 0, "status": "stable", "badge": "Full Set", "warranty": "Zinc / SS Fastener"},
    {"brand": "Fasteners", "model": "Nut + Bolt + (Collar)", "capacity": "Per Set (With Collar)", "type": "Collar Lock Frame Hardware", "rate": 23, "prevRate": 23, "change": 0, "status": "stable", "badge": "Collar Set", "warranty": "Anti-Slip Lock"},
    {"brand": "Solar Clamps", "model": "END CLAMP", "capacity": "Per Piece", "type": "Aluminum Solar Panel End Clamp", "rate": 140, "prevRate": 140, "change": 0, "status": "stable", "badge": "End Clamp", "warranty": "Anodized Aluminum"},
    {"brand": "Solar Clamps", "model": "MID CLAMP", "capacity": "Per Piece", "type": "Aluminum Solar Panel Mid Clamp", "rate": 170, "prevRate": 170, "change": 0, "status": "stable", "badge": "Mid Clamp", "warranty": "Anodized Aluminum"},
    {"brand": "Solar Clamps", "model": "END CLAMP(75mm) with U bolt", "capacity": "75mm Per Piece + U-Bolt", "type": "Heavy 75mm Rail End Clamp", "rate": 230, "prevRate": 230, "change": 0, "status": "stable", "badge": "75mm + U-Bolt", "warranty": "Anodized + U-Bolt"},
    {"brand": "Solar Clamps", "model": "MID CLAMP(75mm) with U bolt", "capacity": "75mm Per Piece + U-Bolt", "type": "Heavy 75mm Rail Mid Clamp", "rate": 230, "prevRate": 230, "change": 0, "status": "stable", "badge": "75mm + U-Bolt", "warranty": "Anodized + U-Bolt"},
    {"brand": "Paints & Coat", "model": "Paint Enamel -Gallen (Black)", "capacity": "Full Gallon Tin (Black)", "type": "Industrial Anti-Rust Enamel", "rate": 3400, "prevRate": 3400, "change": 0, "status": "stable", "badge": "Full Gallon", "warranty": "Weather Shield"},
    {"brand": "Safety & Earth", "model": "Lightning Arrestor", "capacity": "Per Unit", "type": "Rooftop Solar Lightning Protection", "rate": 4200, "prevRate": 4200, "change": 0, "status": "stable", "badge": "Lightning Guard", "warranty": "Surge & Strike Safety"},
    {"brand": "Safety & Earth", "model": "Earthing Rod (4ft copper)", "capacity": "4 Feet Pure Copper", "type": "AC/DC Solar Earthing Ground Rod", "rate": 5200, "prevRate": 5200, "change": 0, "status": "stable", "badge": "4ft Copper Rod", "warranty": "Pure Copper Spec"},
    {"brand": "Solar Clamps", "model": "Clamp", "capacity": "Per Piece", "type": "Heavy Mounting & Earthing Clamp", "rate": 200, "prevRate": 200, "change": 0, "status": "stable", "badge": "Universal Clamp", "warranty": "Galvanized / Copper"}
  ]
};

// 28-Dec-2026 Verified Live Rates (Panels + Inverex Warrior 625W Hail Proof + All Inherited Inverters/Batteries/Structures)
ISLAMABAD_DAILY_SHEETS["28-Dec-2026"] = {
  "sheetVersion": "28-Dec-2026-v1",
  "publishedIso": "2026-12-28T15:00:00+05:00",
  "date": "28-December-2026",
  "label": "28-Dec-2026 (Ready Stock)",
  "rates": (() => {
    const mapped = [];
    for (const item of ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].rates) {
      if (item.brand === "LONGi" && /645/i.test(item.model || "")) {
        mapped.push({ ...item, rate: 42.75, prevRate: 42.75, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Astronergy" && item.model === "Astro 625W") {
        mapped.push({ ...item, rate: 37.25, prevRate: 37.25, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Astronergy" && /720/i.test(item.model || "")) {
        mapped.push({ ...item, rate: 38.50, prevRate: 38.75, change: -0.25, status: "down", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
        mapped.push({ ...item, rate: 40.00, prevRate: 39.90, change: 0.10, status: "up", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 625W") {
        mapped.push({ ...item, rate: 40.50, prevRate: 41.00, change: -0.50, status: "down", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 710W") {
        mapped.push({ ...item, rate: 41.25, prevRate: 41.25, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Inverex" && item.model === "Inverex Mustang 620W") {
        mapped.push({ ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "A-Grade w/ Docs" });
        mapped.push({
          brand: "Inverex",
          model: "Inverex Warrior 625W",
          capacity: "625W",
          type: "Hail Proof | N-Type Bifacial",
          rate: 42.00,
          prevRate: 42.00,
          change: 0,
          status: "new",
          badge: "Hail Proof",
          note: "Warrior 625W Hail Proof",
          warranty: "Official Warranty Card Included"
        });
        continue;
      }
      if (item.brand === "OSDA" && item.model === "Osda 585W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "OSDA" && item.model === "Osda 615W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Trox" && item.model === "Trox 590W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "LEFN" && item.model === "LEFN 630W") {
        mapped.push({ ...item, rate: 36.00, prevRate: 36.00, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      mapped.push({
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      });
    }
    return mapped;
  })(),
  "inverterRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].inverterRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "batteryRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].batteryRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "essRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].accessoriesRates.map((item) => {
    if (item.brand === "Earthing" && /copper rod 4ft/i.test(item.model || "")) {
      return { ...item, rate: 5100, prevRate: 5200, change: -100, status: "down" };
    }
    return {
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    };
  }),
  "systemRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].systemRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "structureRates": ISLAMABAD_DAILY_SHEETS["24-Dec-2026"].structureRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  }))
};

// 29-Dec-2026 Verified Live Rates (Jinko 645W Rs 40.10, Canadian 615W Rs 40.25, Aiko 640W Rs 41.50 + All Panels & Hardware)
ISLAMABAD_DAILY_SHEETS["29-Dec-2026"] = {
  "sheetVersion": "29-Dec-2026-v2",
  "publishedIso": "2026-12-29T14:30:00+05:00",
  "date": "29-December-2026",
  "label": "29-Dec-2026 (Ready Stock)",
  "rates": (() => {
    const mapped = [];
    for (const item of ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].rates) {
      if (item.brand === "LONGi" && /645/i.test(item.model || "")) {
        mapped.push({ ...item, rate: 42.75, prevRate: 42.75, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Astronergy" && item.model === "Astro 625W") {
        mapped.push({ ...item, rate: 37.25, prevRate: 37.25, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Astronergy" && /720/i.test(item.model || "")) {
        mapped.push({ ...item, rate: 38.50, prevRate: 38.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
        mapped.push({ ...item, rate: 40.10, prevRate: 40.00, change: 0.10, status: "up", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 625W") {
        mapped.push({
          brand: "Canadian Solar",
          model: "Canadian 615W",
          capacity: "615W",
          type: "N-Type TOPCon Dual-Glass Bifacial",
          rate: 40.25,
          prevRate: 40.25,
          change: 0,
          status: "new",
          badge: "Ready Stock",
          warranty: "12 Yrs Product / 30 Yrs Linear"
        });
        mapped.push({ ...item, rate: 40.50, prevRate: 40.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Canadian Solar" && item.model === "Canadian 710W") {
        mapped.push({ ...item, rate: 41.25, prevRate: 41.25, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Aiko" && item.model === "Aiko 640W") {
        mapped.push({ ...item, rate: 41.50, prevRate: 42.00, change: -0.50, status: "down", badge: "ABC Ready Stock" });
        continue;
      }
      if (item.brand === "Inverex" && item.model === "Inverex Mustang 620W") {
        mapped.push({ ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "A-Grade w/ Docs" });
        continue;
      }
      if (item.brand === "Inverex" && item.model === "Inverex Warrior 625W") {
        mapped.push({ ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "Hail Proof" });
        continue;
      }
      if (item.brand === "OSDA" && item.model === "Osda 585W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "OSDA" && item.model === "Osda 615W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "Trox" && item.model === "Trox 590W") {
        mapped.push({ ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      if (item.brand === "LEFN" && item.model === "LEFN 630W") {
        mapped.push({ ...item, rate: 36.00, prevRate: 36.00, change: 0, status: "stable", badge: "Ready Stock" });
        continue;
      }
      mapped.push({
        ...item,
        prevRate: item.rate != null ? item.rate : item.prevRate,
        change: 0,
        status: "stable"
      });
    }
    return mapped;
  })(),
  "inverterRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].inverterRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "batteryRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].batteryRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "essRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].accessoriesRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "systemRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].systemRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "structureRates": ISLAMABAD_DAILY_SHEETS["28-Dec-2026"].structureRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  }))
};

// 31-Dec-2026 Verified Live Rates (LONGi 645BF 42.65, Astro 620/625 37.25, Astro 720 38.25, Jinko 645 40.75 & 585 40.00, Canadian 615/625 40.50, Aiko 640 41.75 + ITEL IP-54/IP-66/IP-20/ESS)
ISLAMABAD_DAILY_SHEETS["31-Dec-2026"] = {
  "sheetVersion": "31-Dec-2026-v2",
  "publishedIso": "2026-12-31T16:10:00+05:00",
  "date": "31-December-2026",
  "label": "31-Dec-2026 (Ready Stock)",
  "rates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].rates.map((item) => {
    if (item.brand === "LONGi" && /645/i.test(item.model || "")) {
      return { ...item, rate: 42.65, prevRate: 42.75, change: -0.10, status: "down", badge: "Ready Stock" };
    }
    if (item.brand === "Astronergy" && /620/i.test(item.model || "")) {
      return { ...item, rate: 37.25, prevRate: 37.50, change: -0.25, status: "down", badge: "Ready Stock" };
    }
    if (item.brand === "Astronergy" && item.model === "Astro 625W") {
      return { ...item, rate: 37.25, prevRate: 37.25, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "Astronergy" && /720/i.test(item.model || "")) {
      return { ...item, rate: 38.25, prevRate: 38.50, change: -0.25, status: "down", badge: "Ready Stock" };
    }
    if (item.brand === "Jinko Solar" && item.model === "Jinko 585W") {
      return { ...item, rate: 40.00, prevRate: 38.00, change: 2.00, status: "up", badge: "Ready Stock" };
    }
    if (item.brand === "Jinko Solar" && item.model === "Jinko 645W") {
      return { ...item, rate: 40.75, prevRate: 40.10, change: 0.65, status: "up", badge: "Ready Stock" };
    }
    if (item.brand === "Canadian Solar" && item.model === "Canadian 615W") {
      return { ...item, rate: 40.50, prevRate: 40.25, change: 0.25, status: "up", badge: "Ready Stock" };
    }
    if (item.brand === "Canadian Solar" && item.model === "Canadian 625W") {
      return { ...item, rate: 40.50, prevRate: 40.50, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "Canadian Solar" && item.model === "Canadian 710W") {
      return { ...item, rate: 41.25, prevRate: 41.25, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "Aiko" && item.model === "Aiko 640W") {
      return { ...item, rate: 41.75, prevRate: 41.50, change: 0.25, status: "up", badge: "ABC Ready Stock" };
    }
    if (item.brand === "Inverex" && item.model === "Inverex Mustang 620W") {
      return { ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "A-Grade w/ Docs" };
    }
    if (item.brand === "Inverex" && item.model === "Inverex Warrior 625W") {
      return { ...item, rate: 42.00, prevRate: 42.00, change: 0, status: "stable", badge: "Hail Proof" };
    }
    if (item.brand === "OSDA" && item.model === "Osda 585W") {
      return { ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "OSDA" && item.model === "Osda 615W") {
      return { ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "Trox" && item.model === "Trox 590W") {
      return { ...item, rate: 34.50, prevRate: 34.50, change: 0, status: "stable", badge: "Ready Stock" };
    }
    if (item.brand === "LEFN" && item.model === "LEFN 630W") {
      return { ...item, rate: 36.00, prevRate: 36.00, change: 0, status: "stable", badge: "Ready Stock" };
    }
    return {
      ...item,
      prevRate: item.rate != null ? item.rate : item.prevRate,
      change: 0,
      status: "stable"
    };
  }),
  "inverterRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].inverterRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "batteryRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].batteryRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "essRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].essRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "cableRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].cableRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "accessoriesRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].accessoriesRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "systemRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].systemRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  })),
  "structureRates": ISLAMABAD_DAILY_SHEETS["29-Dec-2026"].structureRates.map((item) => ({
    ...item,
    prevRate: item.rate != null ? item.rate : item.prevRate,
    change: 0,
    status: "stable"
  }))
};

export const RAW_BASE_DAILY_SHEET = ISLAMABAD_DAILY_SHEETS["31-Dec-2026"];

export function makeRateItemKey(category, brand, model) {
  return [
    String(category || '').trim().toLowerCase(),
    String(brand || '').trim().toLowerCase().replace(/\s+/g, ' '),
    String(model || '').trim().toLowerCase().replace(/\s+/g, ' '),
  ].join('|');
}

export const AUTO_FETCH_META = AUTO_FETCHED_RATES?.summary || {
  totalChecked: 0,
  updatedCount: 0,
  liveMatchedCount: 0,
  carriedForwardCount: 0,
  sourcesChecked: [],
};

export function applyAutoFetchedRatesToSheet(baseSheet, autoSnapshot = AUTO_FETCHED_RATES) {
  if (!baseSheet || !autoSnapshot || !autoSnapshot.items || Object.keys(autoSnapshot.items).length === 0) {
    return baseSheet;
  }
  const categoryArrayMap = [
    ['rates', 'panel'],
    ['inverterRates', 'inverter'],
    ['batteryRates', 'battery'],
    ['essRates', 'ess'],
    ['cableRates', 'cables_wiring'],
    ['accessoriesRates', 'solar_accessories'],
    ['systemRates', 'complete_system'],
    ['structureRates', 'structure_accessories'],
  ];
  const basePublishedMs = Date.parse(baseSheet.publishedIso || '') || 0;
  const autoRunMs = Date.parse(autoSnapshot.lastRunIso || '') || 0;
  const baseRatesNewerThanAuto = Boolean(basePublishedMs && autoRunMs && basePublishedMs > autoRunMs);

  const nextSheet = {
    ...baseSheet,
    sheetVersion: `${baseSheet.sheetVersion || 'base'}-${autoSnapshot.version || 'auto'}`,
    autoFetchSummary: autoSnapshot.summary || null,
    lastAutoFetchIso: autoSnapshot.lastRunIso || null,
  };

  for (const [arrayProp, categoryName] of categoryArrayMap) {
    const list = Array.isArray(baseSheet[arrayProp]) ? baseSheet[arrayProp] : [];
    if (baseRatesNewerThanAuto) {
      nextSheet[arrayProp] = list;
      continue;
    }
    nextSheet[arrayProp] = list.map((item) => {
      const key = makeRateItemKey(categoryName, item.brand, item.model);
      const autoItem = autoSnapshot.items[key];
      if (!autoItem) return item;

      const baseMatchesSnapshot =
        autoItem.baseRateAtFetch === undefined ||
        autoItem.baseRateAtFetch === item.rate;

      if (!baseMatchesSnapshot) {
        return item;
      }

      if (autoItem.isCarriedForward) {
        return {
          ...item,
          isCarriedForward: true,
          rateSource: autoItem.rateSource || 'carried_forward',
        };
      }

      return {
        ...item,
        rate: autoItem.rate !== undefined ? autoItem.rate : item.rate,
        prevRate: autoItem.prevRate !== undefined ? autoItem.prevRate : item.prevRate,
        change: autoItem.change !== undefined ? autoItem.change : item.change,
        status: autoItem.status || item.status,
        isCarriedForward: false,
        rateSource: autoItem.rateSource || 'live_pk',
        matchedUrl: autoItem.matchedUrl || undefined,
      };
    });
  }
  return nextSheet;
}

// Active sheet aliases (Latest sheet is 31-Dec-2026 + automated nightly Option B overlay)
ISLAMABAD_DAILY_SHEETS["today"] = applyAutoFetchedRatesToSheet(RAW_BASE_DAILY_SHEET, AUTO_FETCHED_RATES);
ISLAMABAD_DAILY_SHEETS["yesterday"] = ISLAMABAD_DAILY_SHEETS["29-Dec-2026"];
ISLAMABAD_DAILY_SHEETS["24-Sep-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];
ISLAMABAD_DAILY_SHEETS["06-Oct-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];
ISLAMABAD_DAILY_SHEETS["16-Sep-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];
ISLAMABAD_DAILY_SHEETS["15-Sep-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];
ISLAMABAD_DAILY_SHEETS["14-Sep-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];
ISLAMABAD_DAILY_SHEETS["24-Sept-2026"] = ISLAMABAD_DAILY_SHEETS["05-Oct-2026"];

const todayKey = _currentPkt?.shortDate || "31-Dec-2026";
const yesterdayKey = _currentPkt?.yesterdayShortDate || "29-Dec-2026";

if (!ISLAMABAD_DAILY_SHEETS[todayKey]) {
  ISLAMABAD_DAILY_SHEETS[todayKey] = {
    ...ISLAMABAD_DAILY_SHEETS["today"],
    date: _currentPkt?.todayStr || "31 December 2026",
    label: `${todayKey} (Ready Stock)`
  };
}
if (_currentPkt?.shortDate) {
  ISLAMABAD_DAILY_SHEETS[_currentPkt.shortDate] = ISLAMABAD_DAILY_SHEETS["today"];
}
if (_currentPkt?.yesterdayShortDate && !ISLAMABAD_DAILY_SHEETS[_currentPkt.yesterdayShortDate]) {
  ISLAMABAD_DAILY_SHEETS[_currentPkt.yesterdayShortDate] = ISLAMABAD_DAILY_SHEETS["yesterday"];
}

export const MARKET_SUMMARY = {
  "panelsPerWattAvg": "Rs 34.50 – 44.00 / W",
  "panelsAvgRate": "Rs 39.25 / W",
  "invertersAvg": "Rs 43,000 – 6,930,000",
  "invertersAvgDetail": "Sofar 1P/3P Hybrid ~Rs 195k–690k • PAWA 4kW PRO (Rs 102k) • Growatt ~Rs 128k–650k • Solis ~Rs 190k–715k • GoodWe IP66 ~Rs 175k–680k",
  "batteriesAvg": "Rs 54,000 – 3,335,935",
  "batteriesAvgDetail": "JESKO Lithium 5–16kWh ~Rs 210k–550k • Dyness ~Rs 213k–585k • Growatt ~Rs 205k–543k • Zetara 5kW IP65 (Rs 230k) • GoodWe ~Rs 255k–705k",
  "panelsTrend": `Verified ready stock prices updated for ${todayKey}: LONGi 645BF at Rs 42.65, Astro 620/625W at Rs 37.25 & 720W at Rs 38.25, Jinko 645W at Rs 40.75 & 585W at Rs 40.00, Canadian 615/625W at Rs 40.50 & 710W at Rs 41.25, Aiko 640W at Rs 41.75, Inverex Mustang 620W & Warrior 625W Hail Proof at Rs 42.00, OSDA 585W/615W at Rs 34.50, Trox 590W at Rs 34.50, LEFN 630W at Rs 36.00.`,
  "invertersTrend": `Updated trade rates: Sofar Hybrid (1P 6–12kW Rs 195k–390k, 3P 12–20kW Rs 480k–690k), PAWA 4kW PRO PV5600 (Rs 102k), Growatt (Rs 128k–650k), Solis Plus (Rs 190k–715k), GoodWe (Rs 175k–680k), SAJ (Rs 168k–650k).`,
  "batteriesTrend": `Updated storage rates: JESKO Lithium (5kWh Rs 210k, 10kWh Rs 420k, 16kWh Rs 550k), Dyness (Rs 213k–585k), Growatt (Rs 205k–543k), Zetara 5kW IP65 (Rs 230k), GoodWe (Rs 255k–705k).`,
  "lastMidnightUpdate": `${todayKey} (Islamabad Ready Stock Verified)`,
  "schedule": "Daily verified trade benchmark & ready stock feed",
  "cities": [
    { "name": "Rawalpindi / Islamabad", "market": "College Road, I-9 Industrial & Blue Area", "rateStatus": "Verified Ready Stock" },
    { "name": "Lahore", "market": "Hall Road & Brandreth Road", "rateStatus": "Active Trade" },
    { "name": "Karachi", "market": "Regal Chowk & Saddar Electronics", "rateStatus": "Direct Port Rates" },
    { "name": "Faisalabad", "market": "Karkhana Bazaar & Rail Bazaar", "rateStatus": "Industrial Hub" },
    { "name": "Multan", "market": "Bohar Gate & Cantt", "rateStatus": "Growing Demand" },
    { "name": "Peshawar", "market": "Saddar Road & Karkhano", "rateStatus": "Active Trade" }
  ]
};

export const SOLAR_PRICES_DATA = [
  {
  "id": "inv-goodwe-15kw-hv",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GoodWe 15KW HV Inverter - ET Model",
  "type": "High Voltage (HV) 3-Phase Hybrid Inverter",
  "capacity": "15kW",
  "pricePerWatt": 41.67,
  "pricePerWattRange": "High Voltage Series",
  "unitPriceMin": 625000,
  "unitPriceMax": 625000,
  "trend": "hot",
  "trendPercent": "Verified Rate",
  "efficiency": "98.2%",
  "warranty": "5 Years Official Warranty",
  "badge": "15kW HV ET Series",
  "description": "GoodWe ET Model 15KW Three-Phase High Voltage Hybrid Inverter designed for commercial and high-capacity residential applications.",
  "popular": true
},
  {
  "id": "inv-goodwe-30kw-hv",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GoodWe 30KW HV Inverter - ET Model",
  "type": "High Voltage (HV) 3-Phase Commercial Hybrid",
  "capacity": "30kW",
  "pricePerWatt": 34.0,
  "pricePerWattRange": "Commercial HV Series",
  "unitPriceMin": 1020000,
  "unitPriceMax": 1020000,
  "trend": "stable",
  "trendPercent": "Official Price",
  "efficiency": "98.4%",
  "warranty": "5 Years Official Warranty",
  "badge": "30kW HV ET Model",
  "description": "GoodWe 30KW ET Model High Voltage Three Phase Hybrid Inverter for commercial buildings, factories, and schools.",
  "popular": true
},
  {
  "id": "inv-goodwe-50kw-hv",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GoodWe 50KW HV Inverter",
  "type": "Heavy Commercial High Voltage Inverter",
  "capacity": "50kW",
  "pricePerWatt": 26.7,
  "pricePerWattRange": "Industrial HV Series",
  "unitPriceMin": 1335000,
  "unitPriceMax": 1335000,
  "trend": "hot",
  "trendPercent": "Verified Rate",
  "efficiency": "98.7%",
  "warranty": "5 Years Official Warranty",
  "badge": "50kW HV Heavy Commercial",
  "description": "GoodWe 50KW High Voltage Solar Inverter for heavy industrial setups, plazas, and large commercial projects.",
  "popular": true
},
  {
  "id": "inv-goodwe-15kw-lv-3p",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GoodWe 15KW Hybrid 3-Phase Low Voltage",
  "type": "3-Phase Low Voltage (48V) Hybrid Inverter",
  "capacity": "15kW",
  "pricePerWatt": 39.67,
  "pricePerWattRange": "Low Voltage 48V Series",
  "unitPriceMin": 595000,
  "unitPriceMax": 595000,
  "trend": "stable",
  "trendPercent": "Verified Rate",
  "efficiency": "97.8%",
  "warranty": "5 Years Official Warranty",
  "badge": "15kW LV 3-Phase",
  "description": "GoodWe 15KW Low Voltage 48V 3-Phase Hybrid Inverter compatible with standard low voltage lithium battery banks.",
  "popular": true
},
  {
  "id": "bat-goodwe-05kwh-hv",
  "category": "battery",
  "brand": "GoodWe",
  "model": "GoodWe 05-Kwh HV Lithium Battery",
  "type": "High Voltage Modular LiFePO4 Battery Module",
  "capacity": "5.0 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "HV LiFePO4",
  "unitPriceMin": 255000,
  "unitPriceMax": 255000,
  "trend": "hot",
  "trendPercent": "Official Rate",
  "efficiency": "96.5%",
  "warranty": "10 Years Official Warranty",
  "badge": "05-kWh HV Module",
  "description": "GoodWe 5kWh High Voltage Lithium battery module for stackable energy storage systems with ET series inverters.",
  "popular": true
},
  {
  "id": "bat-goodwe-bdu-controller",
  "category": "battery",
  "brand": "GoodWe",
  "model": "GoodWe BDU (Battery Disconnect Unit)",
  "type": "High Voltage Master Control & BMS Disconnect Unit",
  "capacity": "Master Controller",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Controller",
  "unitPriceMin": 305000,
  "unitPriceMax": 305000,
  "trend": "stable",
  "trendPercent": "Official Rate",
  "efficiency": "99.0%",
  "warranty": "10 Years Official Warranty",
  "badge": "HV Master BDU",
  "description": "GoodWe Battery Disconnect Unit (BDU) with built-in master BMS and DC isolator for GoodWe HV battery stacks.",
  "popular": false
},
  {
  "id": "inv-goodwe-6kw-1p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 6KW 1-Phase Hybrid (IP66)",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "6.0 kW",
  "pricePerWatt": 29.17,
  "pricePerWattRange": "IP66 • 5-Yr Replacement",
  "unitPriceMin": 175000,
  "unitPriceMax": 175000,
  "trend": "down",
  "trendPercent": "-Rs 2,000",
  "efficiency": "98.0%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "IP66 • 5-Yr Replacement",
  "description": "GoodWe 6kW Single Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-8kw-1p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 8KW 1-Phase Hybrid (IP66)",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "8.0 kW",
  "pricePerWatt": 34.38,
  "pricePerWattRange": "IP66 • 5-Yr Replacement",
  "unitPriceMin": 275000,
  "unitPriceMax": 275000,
  "trend": "down",
  "trendPercent": "-Rs 13,000",
  "efficiency": "98.1%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "IP66 • 5-Yr Replacement",
  "description": "GoodWe 8kW Single Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-10kw-1p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 10KW 1-Phase Hybrid (IP66)",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "10.0 kW",
  "pricePerWatt": 34.5,
  "pricePerWattRange": "IP66 • 5-Yr Replacement",
  "unitPriceMin": 345000,
  "unitPriceMax": 345000,
  "trend": "down",
  "trendPercent": "-Rs 5,000",
  "efficiency": "98.2%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "IP66 • 5-Yr Replacement",
  "description": "GoodWe 10kW Single Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-12kw-1p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 12KW 1-Phase Hybrid (IP66)",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "12.0 kW",
  "pricePerWatt": 31.25,
  "pricePerWattRange": "IP66 • 5-Yr Replacement",
  "unitPriceMin": 375000,
  "unitPriceMax": 375000,
  "trend": "down",
  "trendPercent": "-Rs 3,000",
  "efficiency": "98.2%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "IP66 • 5-Yr Replacement",
  "description": "GoodWe 12kW Single Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-12kw-3p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 12KW 3-Phase Hybrid (IP66)",
  "type": "3-Phase IP66 Hybrid Inverter",
  "capacity": "12.0 kW",
  "pricePerWatt": 37.92,
  "pricePerWattRange": "3P IP66 • 5-Yr Replacement",
  "unitPriceMin": 455000,
  "unitPriceMax": 455000,
  "trend": "stable",
  "trendPercent": "Rs 455,000",
  "efficiency": "98.3%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "3P IP66 • 5-Yr Replacement",
  "description": "GoodWe 12kW Three-Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-15kw-3p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 15KW 3-Phase Hybrid (IP66)",
  "type": "3-Phase IP66 Hybrid Inverter",
  "capacity": "15.0 kW",
  "pricePerWatt": 36.67,
  "pricePerWattRange": "3P IP66 • 5-Yr Replacement",
  "unitPriceMin": 550000,
  "unitPriceMax": 550000,
  "trend": "stable",
  "trendPercent": "Rs 550,000",
  "efficiency": "98.4%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "3P IP66 • 5-Yr Replacement",
  "description": "GoodWe 15kW Three-Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "inv-goodwe-20kw-3p-ip66",
  "category": "inverter",
  "brand": "GoodWe",
  "model": "GOODWE 20KW 3-Phase Hybrid (IP66)",
  "type": "3-Phase IP66 Hybrid Inverter",
  "capacity": "20.0 kW",
  "pricePerWatt": 34.0,
  "pricePerWattRange": "3P IP66 • 5-Yr Replacement",
  "unitPriceMin": 680000,
  "unitPriceMax": 680000,
  "trend": "up",
  "trendPercent": "+Rs 10,000",
  "efficiency": "98.5%",
  "warranty": "05-Year Replacement Warranty",
  "badge": "3P IP66 • 5-Yr Replacement",
  "description": "GoodWe 20kW Three-Phase IP66 Hybrid Solar Inverter with 05-Year Replacement Warranty.",
  "popular": true
},
  {
  "id": "bat-goodwe-5kwh-ip20",
  "category": "battery",
  "brand": "GoodWe",
  "model": "GoodWe 5KWh IP20 Lithium Battery",
  "type": "Indoor IP20 Modular LiFePO4 Battery",
  "capacity": "5.0 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "IP20 LiFePO4",
  "unitPriceMin": 255000,
  "unitPriceMax": 255000,
  "trend": "stable",
  "trendPercent": "Rs 255,000",
  "efficiency": "96.5%",
  "warranty": "Official Replacement Warranty",
  "badge": "5kWh IP20",
  "description": "GoodWe 5kWh IP20 indoor lithium battery module for hybrid solar backup setups.",
  "popular": true
},
  {
  "id": "bat-goodwe-14-3kwh-ip20",
  "category": "battery",
  "brand": "GoodWe",
  "model": "GoodWe 14.3KWh LiFePO4 Battery (IP20)",
  "type": "Indoor IP20 LiFePO4 Battery",
  "capacity": "14.3 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "IP20 LiFePO4",
  "unitPriceMin": 590000,
  "unitPriceMax": 590000,
  "trend": "new",
  "trendPercent": "Rs 590,000",
  "efficiency": "96.5%",
  "warranty": "Official Replacement Warranty",
  "badge": "14.3kWh IP20",
  "description": "GoodWe 14.3kWh IP20 LiFePO4 lithium battery bank for residential hybrid whole-home backup.",
  "popular": true
},
  {
  "id": "bat-goodwe-16kwh-ip65-lv",
  "category": "battery",
  "brand": "GoodWe",
  "model": "GoodWe 16KWh IP65 Battery (Low Voltage)",
  "type": "All-Weather IP65 Outdoor Low Voltage LiFePO4",
  "capacity": "16.0 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "IP65 Outdoor 48V",
  "unitPriceMin": 705000,
  "unitPriceMax": 705000,
  "trend": "up",
  "trendPercent": "+Rs 30,000",
  "efficiency": "96.0%",
  "warranty": "10 Years Official Warranty",
  "badge": "16kWh IP65",
  "description": "GoodWe 16kWh IP65 Weatherproof Low Voltage (48V) Lithium Battery designed for outdoor installations and all-night whole-house backup.",
  "popular": true
},
  {
  "id": "inv-xenon-6kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "XENON 12066 IP66 6kW HMI LCD 7'",
  "type": "Single Phase IP66 Hybrid Inverter (7' HMI LCD)",
  "capacity": "6kW",
  "pricePerWatt": 33.33,
  "pricePerWattRange": "IP66 Hybrid",
  "unitPriceMin": 200000,
  "unitPriceMax": 200000,
  "trend": "down",
  "trendPercent": "-Rs 2,000",
  "efficiency": "97.6%",
  "warranty": "5 Years Warranty",
  "badge": "IP66 7' HMI LCD",
  "description": "Knox XENON 12066 IP66 6KW all-weather hybrid inverter with 7-inch HMI LCD, dual MPPT, and silent cooling.",
  "popular": true
},
  {
  "id": "inv-xynex-8kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "Zynex 8kW 3MPPT PV16000W",
  "type": "Single Phase IP65/66 3-MPPT Hybrid Inverter",
  "capacity": "8kW (PV 16000W)",
  "pricePerWatt": 39.75,
  "pricePerWattRange": "3MPPT Hybrid",
  "unitPriceMin": 318000,
  "unitPriceMax": 318000,
  "trend": "hot",
  "trendPercent": "Rs 318,000",
  "efficiency": "97.8%",
  "warranty": "5 Years Warranty",
  "badge": "3MPPT PV16000W",
  "description": "Knox Zynex 8kW 3-MPPT IP65/66 Hybrid Inverter supporting 16000W PV input for heavy residential loads.",
  "popular": true
},
  {
  "id": "inv-xynex-10kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "Zynex 10kW 3MPPT PV18000W",
  "type": "High Capacity IP65/66 3-MPPT Hybrid Inverter",
  "capacity": "10kW (PV 18000W)",
  "pricePerWatt": 34.5,
  "pricePerWattRange": "3MPPT Hybrid",
  "unitPriceMin": 345000,
  "unitPriceMax": 345000,
  "trend": "down",
  "trendPercent": "-Rs 10,000",
  "efficiency": "98.0%",
  "warranty": "5 Years Warranty",
  "badge": "3MPPT PV18000W",
  "description": "Knox Zynex 10kW 3-MPPT Heavy Duty Hybrid Inverter supporting 18000W PV array and dual AC output.",
  "popular": true
},
  {
  "id": "inv-zapher-6-6kw",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 6.6kW PV12000W",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "6.6kW (PV 12kW)",
  "pricePerWatt": 24.85,
  "pricePerWattRange": "IP66 Single Phase",
  "unitPriceMin": 164000,
  "unitPriceMax": 164000,
  "trend": "down",
  "trendPercent": "-Rs 28,000",
  "efficiency": "97.5%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 6.6kW IP66 Waterproof Hybrid Inverter with 12000W PV capacity and 5-year official warranty.",
  "popular": true
},
  {
  "id": "inv-zapher-9-2kw",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 9.2kW PV16000W",
  "type": "Single Phase IP66 Hybrid Inverter",
  "capacity": "9.2kW (PV 16kW)",
  "pricePerWatt": 31.75,
  "pricePerWattRange": "IP66 Single Phase",
  "unitPriceMin": 292125,
  "unitPriceMax": 292125,
  "trend": "down",
  "trendPercent": "-Rs 2,875",
  "efficiency": "97.8%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 9.2kW IP66 Single Phase Hybrid Inverter with 16000W PV string capacity.",
  "popular": true
},
  {
  "id": "inv-zapher-11-2kw",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 11.2kW PV18000W",
  "type": "Single Phase IP66 Heavy Hybrid Inverter",
  "capacity": "11.2kW (PV 18kW)",
  "pricePerWatt": 29.94,
  "pricePerWattRange": "IP66 Single Phase",
  "unitPriceMin": 335375,
  "unitPriceMax": 335375,
  "trend": "up",
  "trendPercent": "+Rs 2,375",
  "efficiency": "98.0%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 11.2kW IP66 Hybrid Inverter with 18000W PV support for supreme single-phase backup.",
  "popular": true
},
  {
  "id": "inv-zapher-12kw-3p",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 12kW.3P PV18000W",
  "type": "Three Phase IP66 Hybrid Inverter",
  "capacity": "12kW (3P PV 18kW)",
  "pricePerWatt": 39.22,
  "pricePerWattRange": "3-Phase IP66",
  "unitPriceMin": 470625,
  "unitPriceMax": 470625,
  "trend": "down",
  "trendPercent": "-Rs 14,375",
  "efficiency": "98.1%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 12kW Three Phase IP66 Hybrid Inverter supporting 18000W PV for 1-Kanal homes and commercial offices.",
  "popular": true
},
  {
  "id": "inv-zapher-15kw-3p",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 15kW.3P PV24000W",
  "type": "Three Phase IP66 Hybrid Inverter",
  "capacity": "15kW (3P PV 24kW)",
  "pricePerWatt": 37.38,
  "pricePerWattRange": "3-Phase IP66",
  "unitPriceMin": 560750,
  "unitPriceMax": 560750,
  "trend": "down",
  "trendPercent": "-Rs 24,250",
  "efficiency": "98.3%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 15kW 3-Phase IP66 Hybrid Inverter supporting 24000W PV for commercial plazas and large villas.",
  "popular": true
},
  {
  "id": "inv-zapher-20kw-3p",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 20kW.3P PV30000W",
  "type": "Three Phase IP66 Commercial Inverter",
  "capacity": "20kW (3P PV 30kW)",
  "pricePerWatt": 35.28,
  "pricePerWattRange": "3-Phase IP66",
  "unitPriceMin": 705500,
  "unitPriceMax": 705500,
  "trend": "down",
  "trendPercent": "-Rs 44,500",
  "efficiency": "98.5%",
  "warranty": "5 Years Warranty",
  "badge": "5-Yr Warranty",
  "description": "Zapher 20kW 3-Phase IP66 Commercial Hybrid Inverter supporting 30000W PV input.",
  "popular": false
},
  {
  "id": "inv-zapher-30kw-3p",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 30kW.3P PV48000W-HV",
  "type": "Three Phase High Voltage IP66 Inverter",
  "capacity": "30kW HV (PV 48kW)",
  "pricePerWatt": 26.18,
  "pricePerWattRange": "3-Phase HV IP66",
  "unitPriceMin": 785250,
  "unitPriceMax": 785250,
  "trend": "down",
  "trendPercent": "-Rs 179,750",
  "efficiency": "98.6%",
  "warranty": "5 Years Warranty",
  "badge": "HV 5-Yr Warranty",
  "description": "Zapher 30kW 3-Phase High Voltage IP66 Inverter supporting 48000W PV for commercial complexes.",
  "popular": true
},
  {
  "id": "inv-zapher-50kw-3p",
  "category": "inverter",
  "brand": "Zapher",
  "model": "Zapher 50kW.3P PV65000W-HV",
  "type": "Industrial Grade HV IP66 Three Phase Inverter",
  "capacity": "50kW HV (PV 65kW)",
  "pricePerWatt": 23.72,
  "pricePerWattRange": "Industrial HV IP66",
  "unitPriceMin": 1185750,
  "unitPriceMax": 1185750,
  "trend": "down",
  "trendPercent": "-Rs 109,250",
  "efficiency": "98.8%",
  "warranty": "5 Years Warranty",
  "badge": "HV 5-Yr Warranty",
  "description": "Zapher 50kW Three Phase Heavy Industrial HV IP66 Hybrid Inverter supporting 65000W PV.",
  "popular": true
},
  {
  "id": "inv-krypton-eco-4-5kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 6500 4.5kW",
  "type": "Solar Hybrid Inverter (IP20)",
  "capacity": "4.5kW",
  "pricePerWatt": 24.89,
  "pricePerWattRange": "Krypton Series",
  "unitPriceMin": 112000,
  "unitPriceMax": 112000,
  "trend": "stable",
  "trendPercent": "Rs 112,000",
  "efficiency": "96.5%",
  "warranty": "Official Warranty",
  "badge": "Krypton 6500",
  "description": "Knox Krypton 6500 4.5kW Solar Hybrid Inverter for economical 3-5 Marla homes.",
  "popular": true
},
  {
  "id": "inv-krypton-eco-6-2kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "Krypton ECO 6600 WiFi 6.2kW",
  "type": "Solar Hybrid WiFi Inverter (IP20)",
  "capacity": "6.2kW",
  "pricePerWatt": 15.65,
  "pricePerWattRange": "Krypton Eco Series",
  "unitPriceMin": 97000,
  "unitPriceMax": 97000,
  "trend": "down",
  "trendPercent": "-Rs 4,000",
  "efficiency": "96.8%",
  "warranty": "Official Warranty",
  "badge": "Best Value 6.2kW",
  "description": "Knox Krypton ECO 6600 WiFi 6.2kW Hybrid Inverter offering top value per kilowatt in Pakistan.",
  "popular": true
},
  {
  "id": "inv-krypton-6-2kw-standard",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 9000 6.2kW",
  "type": "Solar Hybrid Pure Sine Wave Inverter",
  "capacity": "6.2kW",
  "pricePerWatt": 20.34,
  "pricePerWattRange": "Krypton Series",
  "unitPriceMin": 126125,
  "unitPriceMax": 126125,
  "trend": "down",
  "trendPercent": "-Rs 9,875",
  "efficiency": "97.0%",
  "warranty": "Official Warranty",
  "badge": "Krypton 9000",
  "description": "Knox Krypton 9000 6.2kW Solar Hybrid Inverter with enhanced MPPT tracking.",
  "popular": true
},
  {
  "id": "inv-krypton-6-5kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 9055 6.5kW Dual MPPT",
  "type": "Solar Hybrid Dual MPPT Inverter",
  "capacity": "6.5kW",
  "pricePerWatt": 23.62,
  "pricePerWattRange": "Dual MPPT Series",
  "unitPriceMin": 153500,
  "unitPriceMax": 153500,
  "trend": "down",
  "trendPercent": "-Rs 1,500",
  "efficiency": "97.2%",
  "warranty": "Official Warranty",
  "badge": "6.5kW Dual MPPT",
  "description": "Knox Krypton 9055 6.5kW Dual MPPT Hybrid Inverter with dual AC loads and high surge handling.",
  "popular": true
},
  {
  "id": "inv-krypton-8-0kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 11008 8kW Dual MPPT",
  "type": "Solar Hybrid Dual MPPT Inverter",
  "capacity": "8.0kW",
  "pricePerWatt": 21.25,
  "pricePerWattRange": "Dual MPPT Series",
  "unitPriceMin": 170000,
  "unitPriceMax": 170000,
  "trend": "down",
  "trendPercent": "-Rs 5,000",
  "efficiency": "97.5%",
  "warranty": "Official Warranty",
  "badge": "8kW Dual MPPT",
  "description": "Knox Krypton 11008 8kW Dual MPPT Solar Inverter for multi-directional rooftop arrays.",
  "popular": true
},
  {
  "id": "inv-krypton-8-5kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 12002 8.5kW 7\" HMI",
  "type": "Solar Hybrid 7\" HMI Touch Inverter",
  "capacity": "8.5kW",
  "pricePerWatt": 28.82,
  "pricePerWattRange": "7\" HMI Series",
  "unitPriceMin": 245000,
  "unitPriceMax": 245000,
  "trend": "hot",
  "trendPercent": "Rs 245,000",
  "efficiency": "97.6%",
  "warranty": "Official Warranty",
  "badge": "8.5kW 7\" HMI",
  "description": "Knox Krypton 12002 8.5kW 7-inch HMI touch display Hybrid Inverter for continuous load.",
  "popular": false
},
  {
  "id": "inv-krypton-10kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 13002 10kW 7\" HMI",
  "type": "Solar Hybrid 7\" HMI Touch Inverter",
  "capacity": "10kW",
  "pricePerWatt": 25.3,
  "pricePerWattRange": "7\" HMI Series",
  "unitPriceMin": 253000,
  "unitPriceMax": 253000,
  "trend": "up",
  "trendPercent": "+Rs 1,000",
  "efficiency": "97.7%",
  "warranty": "Official Warranty",
  "badge": "10kW 7\" HMI",
  "description": "Knox Krypton 13002 10kW 7\" HMI Hybrid Inverter for 1-Kanal residences and small plazas.",
  "popular": true
},
  {
  "id": "inv-krypton-11-5kw",
  "category": "inverter",
  "brand": "Knox",
  "model": "KRYPTON 15002 11.5kW 7\" HMI",
  "type": "Heavy Duty Solar Hybrid 7\" HMI Inverter",
  "capacity": "11.5kW",
  "pricePerWatt": 22.61,
  "pricePerWattRange": "7\" HMI Series",
  "unitPriceMin": 260000,
  "unitPriceMax": 260000,
  "trend": "down",
  "trendPercent": "-Rs 2,000",
  "efficiency": "97.9%",
  "warranty": "Official Warranty",
  "badge": "11.5kW 7\" HMI",
  "description": "Knox Krypton 15002 11.5kW 7\" HMI Flagship Solar Hybrid Inverter offering exceptional power density.",
  "popular": true
},
  {
  "id": "bat-daewoo-12v-100ah",
  "category": "battery",
  "brand": "Daewoo",
  "model": "Daewoo Lithion 12V 100Ah LiFePO4",
  "type": "Lithion Lithium LiFePO4 Battery (12V System)",
  "capacity": "1.28 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "12V 1.28kWh",
  "unitPriceMin": 56000,
  "unitPriceMax": 56000,
  "trend": "new",
  "trendPercent": "Rs 56,000",
  "efficiency": "96.5%",
  "warranty": "Official Daewoo Warranty",
  "badge": "N-Tech I-11/Isld",
  "description": "Daewoo Lithion 12V 100Ah (1.28 kWh) LiFePO4 Lithium Battery with smart BMS for 12V solar & UPS setups. Authorized Distributor N-Tech I-11, Islamabad.",
  "popular": true
},
  {
  "id": "bat-daewoo-25-6v-100ah",
  "category": "battery",
  "brand": "Daewoo",
  "model": "Daewoo Lithion 25V 100Ah LiFePO4",
  "type": "Lithion Lithium LiFePO4 Battery (24V System)",
  "capacity": "2.56 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "25V 2.56kWh",
  "unitPriceMin": 117000,
  "unitPriceMax": 117000,
  "trend": "drop",
  "trendPercent": "-2.5%",
  "efficiency": "96.5%",
  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
  "badge": "N-Tech I-11/Isld",
  "description": "Daewoo Lithion 25V 100Ah (2.56 kWh) Wall Mounted LiFePO4 Battery with 6000+ life cycles and 1C discharge rate. N-Tech I-11, Islamabad.",
  "popular": true
},
  {
  "id": "bat-daewoo-51-2v-100ah",
  "category": "battery",
  "brand": "Daewoo",
  "model": "Daewoo Lithion 51.2V 100Ah LiFePO4",
  "type": "Lithion Lithium LiFePO4 Battery (48V System)",
  "capacity": "5.12 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "51.2V 5.12kWh",
  "unitPriceMin": 213000,
  "unitPriceMax": 213000,
  "trend": "hot",
  "trendPercent": "Rs 213,000",
  "efficiency": "97.0%",
  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
  "badge": "N-Tech I-11/Isld",
  "description": "Daewoo Lithion 51.2V 100Ah (5.12 kWh) Wall Mounted LiFePO4 Battery with 6000+ life cycles and 1C discharge rate. N-Tech I-11, Islamabad.",
  "popular": true
},
  {
  "id": "bat-daewoo-51-2v-200ah",
  "category": "battery",
  "brand": "Daewoo",
  "model": "Daewoo Lithion 51V 200Ah LiFePO4",
  "type": "Lithion Lithium LiFePO4 Battery (48V System)",
  "capacity": "10.24 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "51V 10.24kWh",
  "unitPriceMin": 400000,
  "unitPriceMax": 400000,
  "trend": "drop",
  "trendPercent": "-4.3%",
  "efficiency": "97.5%",
  "warranty": "5 Yrs Cell Replacement + 5 Yrs Service Warranty",
  "badge": "N-Tech I-11/Isld",
  "description": "Daewoo Lithion 51V 200Ah (10.24 kWh) Heavy-Duty LiFePO4 Battery with 6000+ life cycles and 1C discharge rate. N-Tech I-11, Islamabad.",
  "popular": true
},
  {
  "id": "bat-daewoo-51-2v-314ah",
  "category": "battery",
  "brand": "Daewoo",
  "model": "Daewoo Lithion 51V 314Ah CATL LiFePO4",
  "type": "Lithion CATL Prismatic LiFePO4 Battery (48V System)",
  "capacity": "16.08 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "51V 16.08kWh CATL",
  "unitPriceMin": 660000,
  "unitPriceMax": 660000,
  "trend": "hot",
  "trendPercent": "Rs 660,000 CATL",
  "efficiency": "98.0%",
  "warranty": "10-Year Complete Replacement",
  "badge": "CATL • 10-Yr Replacement",
  "description": "Daewoo Lithion 51V 314Ah (16.08 kWh) Commercial LiFePO4 Battery with CATL prismatic cells and 10-Year Complete Replacement Warranty. N-Tech I-11, Islamabad.",
  "popular": true
},
  {
  "id": "bat-lithium-25-6v-100ah-3-0",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerwall 3.0 (25.6V-100AH)",
  "type": "LiFePO4 Lithium Battery (24V System)",
  "capacity": "2.56 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "24V 2.56kWh",
  "unitPriceMin": 0,
  "unitPriceMax": 0,
  "trend": "stable",
  "trendPercent": "Rs. N/A",
  "efficiency": "95.5%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "Rs. N/A",
  "description": "Knox Powerwall 3.0 (25.6V-100AH) Lithium Iron Phosphate Battery.",
  "popular": false
},
  {
  "id": "bat-knox-powerwall-4-15",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerwall 4.15 (25.6V-100AH) 1.5C",
  "type": "1.5C LiFePO4 Lithium Battery (24V System)",
  "capacity": "2.56 kWh (1.5C)",
  "pricePerWatt": null,
  "pricePerWattRange": "24V 1.5C",
  "unitPriceMin": 130500,
  "unitPriceMax": 130500,
  "trend": "up",
  "trendPercent": "Rs 130,500",
  "efficiency": "96.0%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "1.5C High Discharge",
  "description": "Knox Powerwall 4.15 (25.6V-100AH) 1.5C high-discharge Lithium LFP Battery.",
  "popular": true
},
  {
  "id": "bat-lithium-51-2v-100ah-6-0",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerwall 6.0 (51.2V-100AH) 1C",
  "type": "1C LiFePO4 Lithium Battery (48V System)",
  "capacity": "5.12 kWh (1C)",
  "pricePerWatt": null,
  "pricePerWattRange": "48V 5.12kWh 1C",
  "unitPriceMin": 210175,
  "unitPriceMax": 210175,
  "trend": "down",
  "trendPercent": "-Rs 7,825",
  "efficiency": "96.0%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "1C Rated 5.12kWh",
  "description": "Knox Powerwall 6.0 (51.2V-100AH) 1C Lithium LFP Battery (5.12 kWh) with 6000 cycle life.",
  "popular": true
},
  {
  "id": "bat-lithium-51-2v-100ah-6-11",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerwall 6.11 (51.2V-100AH) 1.5C",
  "type": "1.5C LiFePO4 Smart BMS Lithium Battery",
  "capacity": "5.12 kWh (1.5C)",
  "pricePerWatt": null,
  "pricePerWattRange": "48V 5.12kWh 1.5C",
  "unitPriceMin": 228000,
  "unitPriceMax": 228000,
  "trend": "up",
  "trendPercent": "+Rs 1,000",
  "efficiency": "96.5%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "1.5C Smart BMS",
  "description": "Knox Powerwall 6.11 (51.2V-100AH) 1.5C Lithium Battery featuring CAN/RS485 BMS communication.",
  "popular": true
},
  {
  "id": "bat-lithium-51-2v-200ah",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerbase 10 (51.2V-200AH) Touch LCD",
  "type": "Heavy Duty LiFePO4 Lithium Bank (Touch LCD)",
  "capacity": "10.24 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "48V 10.24kWh",
  "unitPriceMin": 430000,
  "unitPriceMax": 430000,
  "trend": "down",
  "trendPercent": "-Rs 5,000",
  "efficiency": "96.8%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "Touch LCD 10.24kWh",
  "description": "Knox Powerbase 10 (51.2V-200AH) Touch LCD LiFePO4 Battery providing 10.24kWh of deep discharge backup.",
  "popular": true
},
  {
  "id": "bat-lithium-51-2v-314ah",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerbase 16 (51.2V-314AH)",
  "type": "High Capacity LiFePO4 Lithium Bank",
  "capacity": "16.08 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "48V 16kWh Commercial",
  "unitPriceMin": 555000,
  "unitPriceMax": 555000,
  "trend": "down",
  "trendPercent": "-Rs 20,000",
  "efficiency": "97.0%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "16kWh Powerbase",
  "description": "Knox Powerbase 16 (51.2V-314AH) Lithium Battery using EV-grade 314Ah prismatic cells.",
  "popular": true
},
  {
  "id": "bat-lithium-51-2v-628ah",
  "category": "battery",
  "brand": "Knox",
  "model": "Powerbase 32 (51.2V-628AH)",
  "type": "Industrial Mega LiFePO4 Energy Bank",
  "capacity": "32.15 kWh",
  "pricePerWatt": null,
  "pricePerWattRange": "32kWh Mega Storage",
  "unitPriceMin": 1095000,
  "unitPriceMax": 1095000,
  "trend": "down",
  "trendPercent": "-Rs 5,000",
  "efficiency": "97.2%",
  "warranty": "5-Year Replacement + 10-Year Service Warranty",
  "badge": "32kWh Mega Industrial",
  "description": "Knox Powerbase 32 (51.2V-628AH) Industrial Lithium Battery delivering over 32kWh of energy storage.",
  "popular": false
},
  {
  "id": "bat-knox-powerstack-5-hv",
  "category": "battery",
  "brand": "Knox",
  "model": "PowerStack 5-HV 5.32kWh (52AH) 1C",
  "type": "High Voltage Stacking Lithium LFP 1C",
  "capacity": "5.32 kWh (52Ah HV)",
  "pricePerWatt": null,
  "pricePerWattRange": "HV 5.32kWh 1C",
  "unitPriceMin": 288585,
  "unitPriceMax": 288585,
  "trend": "new",
  "trendPercent": "Rs 288,585",
  "efficiency": "97.5%",
  "warranty": "Official HV Warranty",
  "badge": "HV 1C Module",
  "description": "Knox PowerStack 5-HV 5.32kWh (52AH) 1C high-voltage modular battery stack.",
  "popular": true
},
  {
  "id": "bat-knox-powerstack-10-hv",
  "category": "battery",
  "brand": "Knox",
  "model": "PowerStack 10-HV 10.24kWh (100AH) 1C",
  "type": "High Voltage Stacking Lithium LFP 1C",
  "capacity": "10.24 kWh (100Ah HV)",
  "pricePerWatt": null,
  "pricePerWattRange": "HV 10.24kWh 1C",
  "unitPriceMin": 518752,
  "unitPriceMax": 518752,
  "trend": "new",
  "trendPercent": "Rs 518,752",
  "efficiency": "97.8%",
  "warranty": "Official HV Warranty",
  "badge": "HV 1C Module",
  "description": "Knox PowerStack 10-HV 10.24kWh (100AH) 1C high-voltage modular battery stack.",
  "popular": true
},
  {
  "id": "bat-knox-hv-pack-21-28kwh",
  "category": "battery",
  "brand": "Knox",
  "model": "HV Battery 21.28kWh (4x5-HV + Box & Wheel)",
  "type": "HV Complete Lithium Pack (1C)",
  "capacity": "21.28 kWh Complete Pack",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Complete Pack",
  "unitPriceMin": 1350565,
  "unitPriceMax": 1350565,
  "trend": "new",
  "trendPercent": "Rs 1,350,565",
  "efficiency": "98.0%",
  "warranty": "Official HV Warranty",
  "badge": "4x5-HV + Box & Wheel",
  "description": "Knox Complete HV Lithium Battery Pack 21.28kWh including 4x PowerStack 5-HV modules, HV Box, and Base Wheel.",
  "popular": true
},
  {
  "id": "bat-knox-hv-pack-31-92kwh",
  "category": "battery",
  "brand": "Knox",
  "model": "HV Battery 31.92kWh (6x5-HV + Box & Wheel)",
  "type": "HV Complete Lithium Pack (1C)",
  "capacity": "31.92 kWh Complete Pack",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Complete Pack",
  "unitPriceMin": 1938650,
  "unitPriceMax": 1938650,
  "trend": "new",
  "trendPercent": "Rs 1,938,650",
  "efficiency": "98.0%",
  "warranty": "Official HV Warranty",
  "badge": "6x5-HV + Box & Wheel",
  "description": "Knox Complete HV Lithium Battery Pack 31.92kWh including 6x PowerStack 5-HV modules, HV Box, and Base Wheel.",
  "popular": false
},
  {
  "id": "bat-knox-hv-pack-51-2kwh",
  "category": "battery",
  "brand": "Knox",
  "model": "HV Battery 51.2kWh (5x10-HV + Box & Wheel)",
  "type": "HV Complete Lithium Pack (1C)",
  "capacity": "51.20 kWh Complete Pack",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Complete Pack",
  "unitPriceMin": 2810310,
  "unitPriceMax": 2810310,
  "trend": "new",
  "trendPercent": "Rs 2,810,310",
  "efficiency": "98.2%",
  "warranty": "Official HV Warranty",
  "badge": "5x10-HV + Box & Wheel",
  "description": "Knox Complete HV Lithium Battery Pack 51.2kWh including 5x PowerStack 10-HV modules, HV Box, and Base Wheel.",
  "popular": true
},
  {
  "id": "bat-knox-hv-pack-61-44kwh",
  "category": "battery",
  "brand": "Knox",
  "model": "HV Battery 61.44kWh (6x10-HV + Box & Wheel)",
  "type": "HV Complete Lithium Pack (1C)",
  "capacity": "61.44 kWh Complete Pack",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Complete Pack",
  "unitPriceMin": 3335935,
  "unitPriceMax": 3335935,
  "trend": "new",
  "trendPercent": "Rs 3,335,935",
  "efficiency": "98.2%",
  "warranty": "Official HV Warranty",
  "badge": "6x10-HV + Box & Wheel",
  "description": "Knox Complete HV Lithium Battery Pack 61.44kWh including 6x PowerStack 10-HV modules, HV Box, and Base Wheel.",
  "popular": false
},
  {
  "id": "cable-fast-4mm",
  "category": "cables_wiring",
  "brand": "Fast Cables",
  "model": "Fast Cables 4mm² DC PVC-PVC (90m Coil Rs 24,300)",
  "type": "DC PVC-PVC Pure Copper Solar Wire",
  "capacity": "4mm² (Rs 270/m • Coil Rs 24,300)",
  "pricePerWatt": null,
  "pricePerWattRange": "Per Meter / 90m Coil",
  "unitPriceMin": 270,
  "unitPriceMax": 24300,
  "trend": "up",
  "trendPercent": "Coil Rs 24.3k",
  "efficiency": "99.9% Copper",
  "warranty": "25 Years UV & Outdoor Rating",
  "badge": "Rs 270/m • Coil Rs 24.3k",
  "description": "Fast Cables 4mm² DC PVC-PVC solar cable at Rs 270/meter or Rs 24,300 for full 90-meter coil.",
  "popular": true
},
  {
  "id": "cable-fast-6mm",
  "category": "cables_wiring",
  "brand": "Newage / Fast Cables",
  "model": "Newage / Fast 6mm² DC PVC-PVC (90m Coil Rs 33,300)",
  "type": "DC PVC-PVC Pure Copper Solar Wire",
  "capacity": "6mm² (Rs 370/m • Coil Rs 33,300)",
  "pricePerWatt": null,
  "pricePerWattRange": "Per Meter / 90m Coil",
  "unitPriceMin": 370,
  "unitPriceMax": 33300,
  "trend": "down",
  "trendPercent": "-Rs 20/m",
  "efficiency": "99.9% Copper",
  "warranty": "25 Years UV & Outdoor Rating",
  "badge": "Rs 370/m • Coil Rs 33.3k",
  "description": "Newage / Fast 6mm² DC PVC-PVC solar cable at Rs 370/meter or Rs 33,300 for full 90-meter coil.",
  "popular": true
},
  {
  "id": "cable-pakistan-4mm",
  "category": "cables_wiring",
  "brand": "Pakistan Cables",
  "model": "Pakistan Cables 4mm² DC PVC/PVC",
  "type": "Double Insulated DC Solar Wire",
  "capacity": "4mm² (Rs 270/m)",
  "pricePerWatt": null,
  "pricePerWattRange": "Per Meter Rate",
  "unitPriceMin": 270,
  "unitPriceMax": 270,
  "trend": "up",
  "trendPercent": "+Rs 35/m",
  "efficiency": "99.99% Pure Copper",
  "warranty": "25 Years Outdoor Life",
  "badge": "Rs 270/m Ready",
  "description": "Pakistan Cables 4mm² DC PVC/PVC pure copper solar wire at Rs 270/meter.",
  "popular": true
},
  {
  "id": "cable-pakistan-6mm",
  "category": "cables_wiring",
  "brand": "Pakistan Cables",
  "model": "Pakistan Cables 6mm² DC Double Insulated XLPO",
  "type": "TUV Certified Double Insulated DC Solar Wire",
  "capacity": "6mm² (1500V DC)",
  "pricePerWatt": null,
  "pricePerWattRange": "Per Meter Rate",
  "unitPriceMin": 325,
  "unitPriceMax": 325,
  "trend": "stable",
  "trendPercent": "Per Meter",
  "efficiency": "99.99% Pure Copper",
  "warranty": "25 Years Outdoor Life",
  "badge": "Heavy Gauge 6mm²",
  "description": "Pakistan Cables 6mm² heavy gauge solar wire with superior current carrying capacity.",
  "popular": false
},
  {
  "id": "cable-mci-4mm-6mm",
  "category": "cables_wiring",
  "brand": "MCI Cables",
  "model": "MCI TIN XLPE/PVC 4mm² (Rs 19.8k) & 6mm² (Rs 29.8k Coil)",
  "type": "Tinned Copper XLPE/PVC 90m Solar Coils",
  "capacity": "4mm² & 6mm² (90m Coils)",
  "pricePerWatt": null,
  "pricePerWattRange": "90m Coil / Meter",
  "unitPriceMin": 220,
  "unitPriceMax": 29800,
  "trend": "up",
  "trendPercent": "+Rs 1,000 (6mm²)",
  "efficiency": "Tinned XLPE/PVC",
  "warranty": "90m Coil Pack",
  "badge": "4mm² & 6mm² Coils",
  "description": "MCI Cables 4mm² TIN XLPE/PVC at Rs 220/m (90m coil Rs 19,800) and 6mm² XLPE/PVC 90m coil at Rs 29,800.",
  "popular": true
},
  {
  "id": "cable-ntech-4mm-6mm",
  "category": "cables_wiring",
  "brand": "NTECH Cables",
  "model": "NTECH DC XLPE/PVC 4mm² (Rs 19,000 Roll) & 6mm² (Rs 26,000 Roll)",
  "type": "NTECH DC XLPE/PVC Solar PV Wire Rolls",
  "capacity": "4mm² & 6mm² (90m Rolls)",
  "pricePerWatt": null,
  "pricePerWattRange": "Full Roll Rate",
  "unitPriceMin": 19000,
  "unitPriceMax": 26000,
  "trend": "new",
  "trendPercent": "NTECH DC Rolls",
  "efficiency": "1500V DC XLPE/PVC",
  "warranty": "90m Full Roll",
  "badge": "NTECH DC Cables",
  "description": "NTECH DC 4mm² XLPE/PVC full roll at Rs 19,000 and 6mm² XLPE/PVC full roll at Rs 26,000.",
  "popular": true
},
  {
  "id": "cable-jukai-4mm-6mm",
  "category": "cables_wiring",
  "brand": "JUKAI",
  "model": "Jukai XLPO/XLPO 4mm² (Rs 255/m) & 6mm² (Rs 360/m)",
  "type": "Double-Coat XLPO/XLPO Solar Photovoltaic Wire",
  "capacity": "4mm² & 6mm² (Per Meter)",
  "pricePerWatt": null,
  "pricePerWattRange": "Per Meter Rate",
  "unitPriceMin": 255,
  "unitPriceMax": 360,
  "trend": "up",
  "trendPercent": "XLPO/XLPO",
  "efficiency": "1500V DC XLPO",
  "warranty": "Outdoor Rated",
  "badge": "Jukai XLPO Series",
  "description": "Jukai 4mm² XLPO/XLPO solar cable at Rs 255/m and 6mm² XLPO/XLPO at Rs 360/m.",
  "popular": true
},
  {
  "id": "cable-newage-ac",
  "category": "cables_wiring",
  "brand": "Newage Cables",
  "model": "Newage AC Pure Copper 4mm² (Rs 19,500) & 6mm² (Rs 29,500)",
  "type": "AC Inverter Output & Grid Power Coils",
  "capacity": "4mm² & 6mm² AC Coils",
  "pricePerWatt": null,
  "pricePerWattRange": "Full Coil Rate",
  "unitPriceMin": 19500,
  "unitPriceMax": 29500,
  "trend": "up",
  "trendPercent": "+Rs 2,000",
  "efficiency": "99.9% Pure Copper",
  "warranty": "Official Newage Coil",
  "badge": "AC Solar Wiring",
  "description": "Newage Cables pure copper AC wiring coils: 4mm² AC at Rs 19,500 and 6mm² AC at Rs 29,500.",
  "popular": true
},
  {
  "id": "acc-chint-dc-breaker-2p",
  "category": "solar_accessories",
  "brand": "Chint",
  "model": "Chint Full Range (1P/2P/4P AC/DC Breakers, 4P SPD, Earthing & MCCB)",
  "type": "AC 1P Rs 550 • AC 2P Rs 1,300 • AC 4P Rs 2,600 • AC SPD Rs 12.5k • Earthing 2.5/4mm",
  "capacity": "MCBs, MCCBs, 40kA SPD & Earthing",
  "pricePerWatt": null,
  "pricePerWattRange": "Switchgear Unit",
  "unitPriceMin": 550,
  "unitPriceMax": 17000,
  "trend": "up",
  "trendPercent": "Updated N-Tech Sheet",
  "efficiency": "20kA / 40kA",
  "warranty": "2 Years Official Replacement",
  "badge": "Chint Complete Range",
  "description": "Chint switchgear: 1P 25/40A (Rs 550), 2P 63A AC (Rs 1,300), 4P 63A AC (Rs 2,600), 2P 32A DC (Rs 2,700), DC 4P 1000V (Rs 5,500), MCCB 100A 3P/4P (Rs 7k/9.5k), AC SPD 4P 40kA (Rs 12,500), Earthing 2.5mm/4mm DC Roll (Rs 10.5k/17k).",
  "popular": true
},
  {
  "id": "acc-cnc-switchgear",
  "category": "solar_accessories",
  "brand": "CNC",
  "model": "CNC DC 2P 32A (Rs 2,000), AC 4P 63A (Rs 2,200) & AC SPD 4P (Rs 5,000)",
  "type": "CNC Solar DC/AC Circuit Breakers & 40kA SPD",
  "capacity": "32A DC / 63A AC / 40kA",
  "pricePerWatt": null,
  "pricePerWattRange": "AC/DC Switchgear",
  "unitPriceMin": 2000,
  "unitPriceMax": 5000,
  "trend": "down",
  "trendPercent": "-Rs 100 on DC 2P",
  "efficiency": "40kA Surge Guard",
  "warranty": "2 Years Official Replacement",
  "badge": "CNC Updated Rates",
  "description": "CNC solar switchgear: DC Breaker 2P 32A at Rs 2,000, AC Breaker 4P 63A at Rs 2,200, and AC SPD 4P 40kA at Rs 5,000.",
  "popular": true
},
  {
  "id": "acc-tomzen-voltage-guard",
  "category": "solar_accessories",
  "brand": "Tomzen",
  "model": "Tomzen Complete Lineup (Breakers, V/A Protectors, SPDs, Fuses & MTS)",
  "type": "AC 2P Rs 1,000 • AC SPD 4P Rs 3,200 • C/O 4P Rs 2,500 • V/A 2P/4P Rs 2k–5.5k",
  "capacity": "20A–125A AC/DC & MTS",
  "pricePerWatt": null,
  "pricePerWattRange": "Tomzen Switchgear",
  "unitPriceMin": 900,
  "unitPriceMax": 5500,
  "trend": "up",
  "trendPercent": "Updated N-Tech Rates",
  "efficiency": "Digital + MTS + SPD",
  "warranty": "2 Years Warranty",
  "badge": "Tomzen Complete Range",
  "description": "Tomzen AC 2P/4P (Rs 1,000/1,700), DC 2P 32A (Rs 1,200), DC 2P 125A (Rs 2,000), DC 2P+2P 63A (Rs 2,500), DC Fuse 20/32A (Rs 900), AC/DC SPD (Rs 2,000–3,200), TOMZN Breaker C/O 4P (Rs 2,500), Changeover 2P (Rs 1,200), Vol/Amp Protector 2P/4P (Rs 2,000/5,500), MTS 1P+1P / 2P+2P (Rs 1,900/2,400).",
  "popular": true
},
  {
  "id": "acc-distribution-box-ip65",
  "category": "solar_accessories",
  "brand": "Protection DB",
  "model": "Solar DB Boxes (8–18 Way), Accufit PVC Pipes, MC4 & Fire Breaker",
  "type": "DB 8–18 Way (Rs 1,200–2,800) • Accufit PVC 1\"/3/4\" (Rs 350/260) • MC4 Rs 120",
  "capacity": "8 to 18 Way + Accufit + Ties",
  "pricePerWatt": null,
  "pricePerWattRange": "DBs & Accessories",
  "unitPriceMin": 120,
  "unitPriceMax": 5100,
  "trend": "new",
  "trendPercent": "Ready Trade Rates",
  "efficiency": "IP65 / UV Rated",
  "warranty": "Verified Hardware",
  "badge": "8–18 Way DB & Pipes",
  "description": "DB 8 Way (Rs 1,200), 11 Way (Rs 1,600), 14 Way (Rs 2,200), 18 Way (Rs 2,800), MCCB Box (Rs 2,300), MCCB Lot 4P 100A (Rs 4,000), TOMZN 4P C/O (Rs 2,500), OPAS Rotary C/O (Rs 2,400), Accufit PVC 1\"/3/4\" (Rs 350/260), Fire Breaker (Rs 700), MC4 (Rs 120), Cable Ties 10\"/12\" (Rs 300/350), Copper Rod 4ft (Rs 5,100), Lightning Arrester (Rs 4,200).",
  "popular": true
},
  {
  "id": "acc-copper-earthing-rod-kit",
  "category": "solar_accessories",
  "brand": "Accessories",
  "model": "Pure Copper Earthing Rod 10ft + Bentonite Chemical Kit",
  "type": "Complete Grounding Pit Protection Kit",
  "capacity": "10-Feet Solid Copper Rod",
  "pricePerWatt": null,
  "pricePerWattRange": "Earth Grounding",
  "unitPriceMin": 18500,
  "unitPriceMax": 18500,
  "trend": "hot",
  "trendPercent": "< 2 Ohm Tested",
  "efficiency": "<2 Ohms Guaranteed",
  "warranty": "10 Years Life",
  "badge": "Below 2-Ohm Earth",
  "description": "Complete earthing protection system including 10ft pure copper rod, grounding clamp, and Bentonite conductive compound.",
  "popular": true
},
  {
  "id": "acc-eastron-sdm630-modbus-v2",
  "category": "solar_accessories",
  "brand": "Eastron",
  "model": "EASTRON SDM630-MODBUS V2 (5-25kW)",
  "type": "MODBUS RS485 Three-Phase Smart Meter",
  "capacity": "5kW – 25kW Inverters",
  "pricePerWatt": null,
  "pricePerWattRange": "Smart Meter",
  "unitPriceMin": 25000,
  "unitPriceMax": 25000,
  "trend": "new",
  "trendPercent": "Rs 25,000",
  "efficiency": "Class 0.5s Accuracy",
  "warranty": "Official Warranty",
  "badge": "5-25kW Smart Meter",
  "description": "EASTRON SDM630-MODBUS V2 three-phase bidirectional smart energy meter for 5-25kW zero-export and net-metering monitoring.",
  "popular": true
},
  {
  "id": "acc-eastron-sdm630mct-v2",
  "category": "solar_accessories",
  "brand": "Eastron",
  "model": "EASTRON SDM630MCT V2 (30-60kW)",
  "type": "MODBUS CT Three-Phase Smart Meter",
  "capacity": "30kW – 60kW Inverters",
  "pricePerWatt": null,
  "pricePerWattRange": "CT Smart Meter",
  "unitPriceMin": 34000,
  "unitPriceMax": 34000,
  "trend": "new",
  "trendPercent": "Rs 34,000",
  "efficiency": "CT External Input",
  "warranty": "Official Warranty",
  "badge": "30-60kW CT Meter",
  "description": "EASTRON SDM630MCT V2 CT-operated MODBUS smart meter for 30kW to 60kW commercial on-grid solar installations.",
  "popular": true
},
  {
  "id": "acc-xerox-g4-pro-125kw-smart-meter",
  "category": "solar_accessories",
  "brand": "XEROX",
  "model": "Xerox G4 Pro 125kW Smart Meter",
  "type": "Industrial Zero-Export Smart Meter",
  "capacity": "Up to 125kW On-Grid",
  "pricePerWatt": null,
  "pricePerWattRange": "Smart Meter",
  "unitPriceMin": 57000,
  "unitPriceMax": 57000,
  "trend": "new",
  "trendPercent": "Rs 57,000",
  "efficiency": "RS485 High Speed",
  "warranty": "Official Warranty",
  "badge": "125kW Smart Meter",
  "description": "Xerox G4 Pro 125kW smart energy meter for commercial zero-export control and real-time load monitoring.",
  "popular": true
},
  {
  "id": "acc-xerox-g4-pro-125kw-smart-meter-multi",
  "category": "solar_accessories",
  "brand": "XEROX",
  "model": "Xerox G4 Pro 125kW Smart Meter Multi",
  "type": "Multi-Inverter Industrial Smart Meter",
  "capacity": "125kW Multi-Unit Cluster",
  "pricePerWatt": null,
  "pricePerWattRange": "Multi Smart Meter",
  "unitPriceMin": 145000,
  "unitPriceMax": 145000,
  "trend": "new",
  "trendPercent": "Rs 145,000",
  "efficiency": "Multi-Inverter Sync",
  "warranty": "Official Warranty",
  "badge": "Multi-Unit Control",
  "description": "Xerox G4 Pro 125kW Smart Meter Multi for synchronized export limitation across multiple commercial inverters.",
  "popular": true
},
  {
  "id": "acc-knox-hv-box-52ah",
  "category": "solar_accessories",
  "brand": "Knox",
  "model": "HV BOX 52AH (102-800Vdc)",
  "type": "HV Battery Master Control & BMS Box",
  "capacity": "102–800Vdc (52Ah)",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Battery Accessory",
  "unitPriceMin": 157435,
  "unitPriceMax": 157435,
  "trend": "new",
  "trendPercent": "Rs 157,435",
  "efficiency": "HV BMS Control",
  "warranty": "Official Warranty",
  "badge": "HV BOX 52AH",
  "description": "Knox HV BOX 52AH (102-800Vdc) master BMS control unit for PowerStack 5-HV high-voltage battery clusters.",
  "popular": true
},
  {
  "id": "acc-knox-hv-box-100ah",
  "category": "solar_accessories",
  "brand": "Knox",
  "model": "HV BOX 100AH (102-800Vdc)",
  "type": "HV Battery Master Control & BMS Box",
  "capacity": "102–800Vdc (100Ah)",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Battery Accessory",
  "unitPriceMin": 191720,
  "unitPriceMax": 191720,
  "trend": "new",
  "trendPercent": "Rs 191,720",
  "efficiency": "HV BMS Control",
  "warranty": "Official Warranty",
  "badge": "HV BOX 100AH",
  "description": "Knox HV BOX 100AH (102-800Vdc) master BMS control unit for PowerStack 10-HV high-voltage battery clusters.",
  "popular": true
},
  {
  "id": "acc-knox-base-wheel",
  "category": "solar_accessories",
  "brand": "Knox",
  "model": "Base Wheel 52AH / 100AH",
  "type": "HV Battery Heavy Duty Base Wheel",
  "capacity": "Fits 52Ah & 100Ah Stacks",
  "pricePerWatt": null,
  "pricePerWattRange": "HV Stack Base",
  "unitPriceMin": 37665,
  "unitPriceMax": 37665,
  "trend": "new",
  "trendPercent": "Rs 37,665",
  "efficiency": "Heavy Duty Mobility",
  "warranty": "Official Warranty",
  "badge": "Base Wheel 52/100Ah",
  "description": "Knox heavy-duty Base Wheel assembly compatible with 52Ah and 100Ah HV PowerStack battery systems.",
  "popular": false
},

  // ---------------- CANADIAN SOLAR ----------------
  {
    "id": "panel-canadian-585",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar TopBiHiKu6 (585W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "585W",
    "pricePerWatt": 40.35,
    "pricePerWattRange": "Rs 40.35 / W",
    "unitPriceMin": 23605,
    "unitPriceMax": 23605,
    "trend": "up",
    "trendPercent": "+Rs 0.10/W",
    "efficiency": "22.8%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Islamabad Ready Stock",
    "description": "Canadian Solar 585W TopBiHiKu6 N-Type TOPCon bifacial module ready stock at Rs 40.35/W.",
    "popular": true
  },
  {
    "id": "panel-canadian-590",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar TopBiHiKu6 (590W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "590W",
    "pricePerWatt": 42.75,
    "pricePerWattRange": "Rs 42.75 / W",
    "unitPriceMin": 25223,
    "unitPriceMax": 25223,
    "trend": "up",
    "trendPercent": "+Rs 2.40/W",
    "efficiency": "23.0%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Canadian Solar 590W TopBiHiKu6 N-Type TOPCon high output bifacial module ready stock at Rs 42.75/W.",
    "popular": true
  },
  {
    "id": "panel-canadian-615",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar TopBiHiKu7 (615W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "615W",
    "pricePerWatt": 40.50,
    "pricePerWattRange": "Rs 40.50 / W",
    "unitPriceMin": 24908,
    "unitPriceMax": 24908,
    "trend": "up",
    "trendPercent": "+Rs 0.25/W",
    "efficiency": "22.9%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Canadian Solar 615W N-Type TOPCon bifacial solar module in ready stock at Rs 40.50/W (Rs 24,908 per plate).",
    "popular": true
  },
  {
    "id": "panel-canadian-625",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar TopBiHiKu7 (625W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "625W",
    "pricePerWatt": 40.50,
    "pricePerWattRange": "Rs 40.50 / W",
    "unitPriceMin": 25313,
    "unitPriceMax": 25313,
    "trend": "stable",
    "trendPercent": "Rs 40.50/W",
    "efficiency": "23.1%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "High output 625W Canadian Solar dual-glass module with reinforced heavy snow/wind load frame. Ready stock rate Rs 40.50/W.",
    "popular": true
  },
  {
    "id": "panel-canadian-630-hjt",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar HJT Bifacial (630W)",
    "type": "Heterojunction (HJT) Dual-Glass Bifacial",
    "capacity": "630W",
    "pricePerWatt": 41.50,
    "pricePerWattRange": "Rs 41.50 / W",
    "unitPriceMin": 26145,
    "unitPriceMax": 26145,
    "trend": "up",
    "trendPercent": "+Rs 1.50/W",
    "efficiency": "23.4%",
    "warranty": "15 Yrs Product / 30 Yrs Linear",
    "badge": "HJT Ready Stock",
    "description": "Canadian Solar 630W HJT high-efficiency bifacial module with ultra-low temperature coefficient at Rs 41.50/W.",
    "popular": true
  },
  {
    "id": "panel-canadian-710",
    "category": "panel",
    "brand": "Canadian Solar",
    "model": "Canadian Solar BiHiKu7 Bifacial (710W)",
    "type": "N-Type TOPCon High-Power Commercial Bifacial",
    "capacity": "710W",
    "pricePerWatt": 41.25,
    "pricePerWattRange": "Rs 41.25 / W",
    "unitPriceMin": 29288,
    "unitPriceMax": 29288,
    "trend": "stable",
    "trendPercent": "Rs 41.25/W",
    "efficiency": "23.2%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Canadian Solar 710W high-capacity commercial bifacial module for large residential and industrial roofs at Rs 41.25/W.",
    "popular": true
  },

  // ---------------- AIKO SOLAR ----------------
  {
    "id": "panel-aiko-640",
    "category": "panel",
    "brand": "Aiko",
    "model": "Aiko Neostar ABC (640W)",
    "type": "ABC All-Back-Contact N-Type Bifacial",
    "capacity": "640W",
    "pricePerWatt": 41.75,
    "pricePerWattRange": "Rs 41.75 / W",
    "unitPriceMin": 26720,
    "unitPriceMax": 26720,
    "trend": "up",
    "trendPercent": "+Rs 0.25/W",
    "efficiency": "23.8%",
    "warranty": "15 Yrs Product / 30 Yrs Performance",
    "badge": "ABC Ready Stock",
    "description": "Aiko All-Back-Contact (ABC) technology 640W panel with sleek gridless aesthetic and ultra-high shade tolerance at Rs 41.75/W.",
    "popular": true
  },
  {
    "id": "panel-aiko-650",
    "category": "panel",
    "brand": "Aiko",
    "model": "Aiko Neostar ABC (650W)",
    "type": "ABC All-Back-Contact N-Type Bifacial",
    "capacity": "650W",
    "pricePerWatt": 42.25,
    "pricePerWattRange": "Rs 42.25 / W",
    "unitPriceMin": 27463,
    "unitPriceMax": 27463,
    "trend": "up",
    "trendPercent": "+Rs 0.25/W",
    "efficiency": "23.9%",
    "warranty": "15 Yrs Product / 30 Yrs Performance",
    "badge": "ABC Ready Stock",
    "description": "Aiko 650W All-Back-Contact (ABC) high-yield solar module in ready stock at Rs 42.25/W.",
    "popular": true
  },
  {
    "id": "panel-aiko-665",
    "category": "panel",
    "brand": "Aiko",
    "model": "Aiko Neostar ABC 3N High Power (665W)",
    "type": "ABC All-Back-Contact N-Type Bifacial",
    "capacity": "665W",
    "pricePerWatt": 42.75,
    "pricePerWattRange": "Rs 42.75 / W",
    "unitPriceMin": 28429,
    "unitPriceMax": 28429,
    "trend": "up",
    "trendPercent": "+Rs 0.25/W",
    "efficiency": "24.0%",
    "warranty": "15 Yrs Product / 30 Yrs Performance",
    "badge": "3N Ready Stock",
    "description": "Premium 665W 3N Aiko ABC module delivering industry record conversion efficiency in ready stock at Rs 42.75/W.",
    "popular": true
  },
  {
    "id": "panel-aiko-770",
    "category": "panel",
    "brand": "Aiko",
    "model": "Aiko Infinite ABC Commercial (770W)",
    "type": "ABC High-Power Commercial Bifacial",
    "capacity": "770W",
    "pricePerWatt": 44.00,
    "pricePerWattRange": "Rs 44.00 / W",
    "unitPriceMin": 33880,
    "unitPriceMax": 33880,
    "trend": "up",
    "trendPercent": "+Rs 0.15/W",
    "efficiency": "24.2%",
    "warranty": "15 Yrs Product / 30 Yrs Performance",
    "badge": "770W Flagship",
    "description": "Massive 770W capacity Aiko ABC module engineered for industrial rooftop and large commercial setups at Rs 44.00/W.",
    "popular": true
  },

  // ---------------- JINKO SOLAR ----------------
  {
    "id": "panel-jinko-585",
    "category": "panel",
    "brand": "Jinko",
    "model": "Jinko Tiger Neo 72HL4-BDV (585W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "585W",
    "pricePerWatt": 40.00,
    "pricePerWattRange": "Rs 40.00 / W",
    "unitPriceMin": 23400,
    "unitPriceMax": 23400,
    "trend": "up",
    "trendPercent": "+Rs 2.00/W",
    "efficiency": "22.65%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock",
    "description": "Pakistan's most popular N-Type solar panel with SMBB technology and exceptional high-temperature yield. Ready Stock rate Rs 40.00/W.",
    "popular": true
  },
  {
    "id": "panel-jinko-645",
    "category": "panel",
    "brand": "Jinko",
    "model": "Jinko Tiger Neo 78HL4-BDV 645W BF",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "645W",
    "pricePerWatt": 40.75,
    "pricePerWattRange": "Rs 40.75 / W",
    "unitPriceMin": 26284,
    "unitPriceMax": 26284,
    "trend": "up",
    "trendPercent": "+Rs 0.65/W",
    "efficiency": "22.85%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock",
    "description": "645W large format Tiger Neo bifacial module. Ready Stock rate Rs 40.75/W.",
    "popular": true
  },
  {
    "id": "panel-jinko-x20-645",
    "category": "panel",
    "brand": "Jinko",
    "model": "Jinko X-20 645W BF",
    "type": "N-Type | Bifacial",
    "capacity": "645W",
    "pricePerWatt": 39.90,
    "pricePerWattRange": "Rs 39.90 / W",
    "unitPriceMin": 25736,
    "unitPriceMax": 25736,
    "trend": "new",
    "trendPercent": "Rs 39.90/W",
    "efficiency": "23.1%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "A-Grade | Documented",
    "description": "Jinko X-20 645 Watt N-Type Bifacial A-Grade Documented solar panel. Ready Stock rate Rs 39.90/W (Rs 25,736 per plate).",
    "popular": true
  },

  // ---------------- LONGI SOLAR ----------------
  {
    "id": "panel-longi-x10-645",
    "category": "panel",
    "brand": "Longi",
    "model": "Longi Hi-MO X10 BF (645W)",
    "type": "HPBC 2.0 High Efficiency Bifacial",
    "capacity": "645W",
    "pricePerWatt": 42.65,
    "pricePerWattRange": "Rs 42.65 / W",
    "unitPriceMin": 27509,
    "unitPriceMax": 27509,
    "trend": "down",
    "trendPercent": "-Rs 0.10/W",
    "efficiency": "24.8%",
    "warranty": "15 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Longi latest Hi-MO X10 HPBC 2.0 bifacial panel with TaiRay wafer technology and anti-dust accumulation coating. Ready Stock rate Rs 42.65/W.",
    "popular": true
  },
  {
    "id": "panel-longi-himo7-585",
    "category": "panel",
    "brand": "Longi",
    "model": "Longi Hi-MO 7 (585W)",
    "type": "N-Type TOPCon Double Glass Bifacial",
    "capacity": "585W",
    "pricePerWatt": 40.50,
    "pricePerWattRange": "Rs 40.50 / W",
    "unitPriceMin": 23693,
    "unitPriceMax": 23693,
    "trend": "stable",
    "trendPercent": "Ready Stock",
    "efficiency": "22.8%",
    "warranty": "15 Yrs Product / 30 Yrs Linear",
    "badge": "Tier-1 Best Seller",
    "description": "Longi HPDC dual-cell N-type technology with ultra-low degradation and verified field reliability.",
    "popular": true
  },

  // ---------------- INVEREX SOLAR PANELS ----------------
  {
    "id": "panel-inverex-620",
    "category": "panel",
    "brand": "Inverex",
    "model": "Inverex 620W Mustang (N-Type & Bifacial)",
    "type": "N-Type & Bifacial (A-Grade with Documents)",
    "capacity": "620W",
    "pricePerWatt": 42.00,
    "pricePerWattRange": "Rs 42.00 / W",
    "unitPriceMin": 26040,
    "unitPriceMax": 26040,
    "trend": "stable",
    "trendPercent": "Rs 42.00/W",
    "efficiency": "22.9%",
    "warranty": "A-Grade with Documents",
    "badge": "Ready Stock (Mustang)",
    "description": "Inverex 620W Mustang N-Type Bifacial A-Grade solar panel with official documents and ready stock delivery.",
    "popular": true
  },
  {
    "id": "panel-inverex-625-warrior",
    "category": "panel",
    "brand": "Inverex",
    "model": "Inverex Warrior 625W (Hail Proof)",
    "type": "Hail Proof | N-Type & Bifacial",
    "capacity": "625W",
    "pricePerWatt": 42.00,
    "pricePerWattRange": "Rs 42.00 / W",
    "unitPriceMin": 26250,
    "unitPriceMax": 26250,
    "trend": "new",
    "trendPercent": "Rs 42.00/W",
    "efficiency": "23.1%",
    "warranty": "Official Warranty Card Included",
    "badge": "Hail Proof",
    "description": "Inverex Warrior 625W Hail Proof reinforced N-Type Bifacial solar module engineered for severe weather durability at Rs 42.00/W.",
    "popular": true
  },
  {
    "id": "panel-inverex-625-jollywood",
    "category": "panel",
    "brand": "Inverex",
    "model": "Inverex 625W Jollywood (N-Type & Bifacial)",
    "type": "N-Type & Bifacial (A-Grade with Documents)",
    "capacity": "625W",
    "pricePerWatt": 42.00,
    "pricePerWattRange": "Rs 42.00 / W",
    "unitPriceMin": 26250,
    "unitPriceMax": 26250,
    "trend": "new",
    "trendPercent": "Rs 42.00/W",
    "efficiency": "23.0%",
    "warranty": "A-Grade with Documents",
    "badge": "Ready Stock (Jollywood)",
    "description": "Inverex 625W Jollywood N-Type Bifacial A-Grade solar panel with official documents in ready stock.",
    "popular": true
  },
  {
    "id": "panel-inverex-720-mustang",
    "category": "panel",
    "brand": "Inverex",
    "model": "Inverex 720W Mustang (N-Type & Bifacial)",
    "type": "N-Type & Bifacial (A-Grade with Documents)",
    "capacity": "720W",
    "pricePerWatt": 42.50,
    "pricePerWattRange": "Rs 42.50 / W",
    "unitPriceMin": 30600,
    "unitPriceMax": 30600,
    "trend": "new",
    "trendPercent": "Rs 42.50/W",
    "efficiency": "23.2%",
    "warranty": "A-Grade with Documents",
    "badge": "Ready Stock (720W Mustang)",
    "description": "Inverex 720W Mustang high-power N-Type Bifacial A-Grade solar panel with official documents in ready stock.",
    "popular": true
  },

  // ---------------- JA SOLAR ----------------
  {
    "id": "panel-ja-585",
    "category": "panel",
    "brand": "JA Solar",
    "model": "JA Solar DeepBlue 4.0 Pro (585W)",
    "type": "Bycium+ N-Type TOPCon Bifacial",
    "capacity": "585W",
    "pricePerWatt": 38.50,
    "pricePerWattRange": "Rs 38.50 / W",
    "unitPriceMin": 22523,
    "unitPriceMax": 22523,
    "trend": "hot",
    "trendPercent": "Rs 38.50/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock 585W",
    "description": "JA Solar DeepBlue 4.0 Pro 585W Bycium+ N-Type TOPCon bifacial module with 16BB rectangular wafer technology. Verified ready stock rate Rs 38.50/W.",
    "popular": true
  },
  {
    "id": "panel-ja-605",
    "category": "panel",
    "brand": "JA Solar",
    "model": "JA Solar DeepBlue 4.0 Pro (605W)",
    "type": "Bycium+ N-Type TOPCon Bifacial",
    "capacity": "605W",
    "pricePerWatt": 39.75,
    "pricePerWattRange": "Rs 39.75 / W",
    "unitPriceMin": 24049,
    "unitPriceMax": 24049,
    "trend": "hot",
    "trendPercent": "Stable Trade",
    "efficiency": "22.7%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Islamabad Ready Stock",
    "description": "JA Solar Bycium+ 16BB rectangular wafer technology with lower degradation rate and high bifacial gain.",
    "popular": true
  },
  {
    "id": "panel-ja-625",
    "category": "panel",
    "brand": "JA Solar",
    "model": "JA Solar DeepBlue 4.0 Pro 625W (N-Type Bifacial)",
    "type": "Bycium+ N-Type TOPCon Bifacial",
    "capacity": "625W",
    "pricePerWatt": 37.10,
    "pricePerWattRange": "Rs 37.10 / W",
    "unitPriceMin": 23188,
    "unitPriceMax": 23188,
    "trend": "down",
    "trendPercent": "-Rs 0.15/W",
    "efficiency": "22.8%",
    "warranty": "A Grade Documented",
    "badge": "Ready Stock",
    "description": "JA Solar 625W N-Type Bifacial, A Grade documented. Ready Stock at Rs 37.10/W.",
    "popular": true
  },

  // ---------------- ASTRONERGY / ASTRO ----------------
  {
    "id": "panel-astro-590",
    "category": "panel",
    "brand": "Astronergy",
    "model": "Astronergy ASTRO N5s (590W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "590W",
    "pricePerWatt": 38.00,
    "pricePerWattRange": "Rs 38.00 / W",
    "unitPriceMin": 22420,
    "unitPriceMax": 22420,
    "trend": "stable",
    "trendPercent": "Rs 38.00/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Delivery from G-13",
    "description": "Solid Tier-1 brand backed by CHINT group. Delivery from G-13 at Rs 38.00/W.",
    "popular": true
  },
  {
    "id": "panel-astro-620",
    "category": "panel",
    "brand": "Astronergy",
    "model": "Astronergy N-Type BF (620W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "620W",
    "pricePerWatt": 37.25,
    "pricePerWattRange": "Rs 37.25 / W",
    "unitPriceMin": 23095,
    "unitPriceMax": 23095,
    "trend": "down",
    "trendPercent": "-Rs 0.25/W",
    "efficiency": "22.7%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock",
    "description": "620W high efficiency N-Type Bifacial module with non-destructive cutting technology reducing micro-crack risks. Ready Stock rate: Rs 37.25/W.",
    "popular": true
  },
  {
    "id": "panel-astro-625",
    "category": "panel",
    "brand": "Astronergy",
    "model": "Astronergy ASTRO N5s (625W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "625W",
    "pricePerWatt": 37.25,
    "pricePerWattRange": "Rs 37.25 / W",
    "unitPriceMin": 23281,
    "unitPriceMax": 23281,
    "trend": "up",
    "trendPercent": "+Rs 0.25/W",
    "efficiency": "22.8%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock",
    "description": "Astronergy 625W dual-glass N-Type bifacial panel with SMBB high output and CHINT Tier-1 reliability. Ready Stock rate Rs 37.25/W.",
    "popular": false
  },
  {
    "id": "panel-astro-720",
    "category": "panel",
    "brand": "Astronergy",
    "model": "Astronergy N-Type BF (720W)",
    "type": "N-Type TOPCon Large Format Bifacial",
    "capacity": "720W",
    "pricePerWatt": 38.25,
    "pricePerWattRange": "Rs 38.25 / W",
    "unitPriceMin": 27540,
    "unitPriceMax": 27540,
    "trend": "down",
    "trendPercent": "-Rs 0.25/W",
    "efficiency": "23.2%",
    "warranty": "12 Yrs Product / 30 Yrs Power",
    "badge": "Ready Stock",
    "description": "Astronergy 720W high-power N-Type Bifacial commercial module engineered for high ROI utility and industrial rooftops. Ready Stock rate Rs 38.25/W.",
    "popular": true
  },

  // ---------------- RISEN ----------------
  {
    "id": "panel-risen-740-hjt",
    "category": "panel",
    "brand": "Risen",
    "model": "Risen Titan HJT Hyper-ion (740W)",
    "type": "Heterojunction (HJT) Dual-Glass Bifacial",
    "capacity": "740W",
    "pricePerWatt": 41.00,
    "pricePerWattRange": "Rs 41.00 / W",
    "unitPriceMin": 30340,
    "unitPriceMax": 30340,
    "trend": "hot",
    "trendPercent": "HJT Technology",
    "efficiency": "23.6%",
    "warranty": "15 Yrs Product / 30 Yrs Performance",
    "badge": "740W HJT Ultra",
    "description": "State-of-the-art Heterojunction (HJT) module with ultra-low temperature coefficient (-0.24%/°C) and 85%+ bifaciality.",
    "popular": true
  },

  // ---------------- KOREAN SOLAR ----------------
  {
    "id": "panel-korean-585",
    "category": "panel",
    "brand": "Korean",
    "model": "Korean Solar N-Type (585W)",
    "type": "N-Type TOPCon Bifacial Dual Glass",
    "capacity": "585W",
    "pricePerWatt": 35.00,
    "pricePerWattRange": "Rs 35.00 / W",
    "unitPriceMin": 20475,
    "unitPriceMax": 20475,
    "trend": "stable",
    "trendPercent": "Rs 35.00/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 25 Yrs Linear",
    "badge": "Ready Stock",
    "description": "High performance 585W dual-glass panel providing budget-friendly alternative without compromising on generation. Ready Stock rate Rs 35.00/W.",
    "popular": false
  },
  {
    "id": "panel-korean-645-abc",
    "category": "panel",
    "brand": "Korean",
    "model": "Korean Solar ABC High Efficiency (645W)",
    "type": "ABC All-Back-Contact Dual-Glass Bifacial",
    "capacity": "645W",
    "pricePerWatt": 39.00,
    "pricePerWattRange": "Rs 39.00 / W",
    "unitPriceMin": 25155,
    "unitPriceMax": 25155,
    "trend": "hot",
    "trendPercent": "Rs 39.00/W",
    "efficiency": "23.5%",
    "warranty": "15 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Korean Solar 645W ABC (All-Back-Contact) high efficiency bifacial solar module with gridless front design. Ready Stock rate Rs 39.00/W.",
    "popular": true
  },
  {
    "id": "panel-korean-715",
    "category": "panel",
    "brand": "Korean",
    "model": "Korean Solar High Output (715W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "715W",
    "pricePerWatt": 38.50,
    "pricePerWattRange": "Rs 38.50 / W",
    "unitPriceMin": 27528,
    "unitPriceMax": 27528,
    "trend": "stable",
    "trendPercent": "Rs 38.50/W",
    "efficiency": "22.9%",
    "warranty": "12 Yrs Product / 25 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Large format 715W solar panel ideal for commercial setups and tube-well agricultural projects at Rs 38.50/W. Ready Stock.",
    "popular": false
  },

  // ---------------- OSDA ----------------
  {
    "id": "panel-osda-585",
    "category": "panel",
    "brand": "OSDA",
    "model": "OSDA Solar N-Type (585W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "585W",
    "pricePerWatt": 34.50,
    "pricePerWattRange": "Rs 34.50 / W",
    "unitPriceMin": 20183,
    "unitPriceMax": 20183,
    "trend": "down",
    "trendPercent": "-Rs 0.25/W",
    "efficiency": "22.5%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Cost-effective Tier-1 module in ready stock at Rs 34.50/W, perfect for high ROI residential and commercial installs.",
    "popular": true
  },
  {
    "id": "panel-osda-615",
    "category": "panel",
    "brand": "OSDA",
    "model": "OSDA Solar N-Type (615W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "615W",
    "pricePerWatt": 34.50,
    "pricePerWattRange": "Rs 34.50 / W",
    "unitPriceMin": 21218,
    "unitPriceMax": 21218,
    "trend": "down",
    "trendPercent": "-Rs 0.25/W",
    "efficiency": "22.7%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "OSDA 615W N-Type bifacial panel ready stock at Rs 34.50/W.",
    "popular": true
  },
  {
    "id": "panel-trina-590",
    "category": "panel",
    "brand": "Trina",
    "model": "Trina Solar Vertex N-Type (590W)",
    "type": "N-Type i-TOPCon Dual-Glass Bifacial",
    "capacity": "590W",
    "pricePerWatt": 34.50,
    "pricePerWattRange": "Rs 34.50 / W",
    "unitPriceMin": 20355,
    "unitPriceMax": 20355,
    "trend": "new",
    "trendPercent": "Rs 34.50/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Trina Solar 590W Vertex N-Type i-TOPCon bifacial module ready stock at Rs 34.50/W.",
    "popular": true
  },
  {
    "id": "panel-trox-590",
    "category": "panel",
    "brand": "Trox",
    "model": "Trox Solar N-Type (590W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "590W",
    "pricePerWatt": 34.50,
    "pricePerWattRange": "Rs 34.50 / W",
    "unitPriceMin": 20355,
    "unitPriceMax": 20355,
    "trend": "down",
    "trendPercent": "-Rs 0.50/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 25 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Trox 590W N-Type bifacial module available in ready stock at Rs 34.50/W.",
    "popular": true
  },
  {
    "id": "panel-yingli-630",
    "category": "panel",
    "brand": "Yingli",
    "model": "Yingli Panda N-Type (630W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "630W",
    "pricePerWatt": 36.75,
    "pricePerWattRange": "Rs 36.75 / W",
    "unitPriceMin": 23153,
    "unitPriceMax": 23153,
    "trend": "up",
    "trendPercent": "+Rs 0.50/W",
    "efficiency": "22.9%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Yingli 630W N-Type bifacial panel ready stock at Rs 36.75/W.",
    "popular": true
  },

  // ---------------- LEFN ----------------
  {
    "id": "panel-lefn-640",
    "category": "panel",
    "brand": "LEFN",
    "model": "LEFN Solar N-Type (640W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "640W",
    "pricePerWatt": 34.50,
    "pricePerWattRange": "Rs 34.50 / W",
    "unitPriceMin": 22080,
    "unitPriceMax": 22080,
    "trend": "up",
    "trendPercent": "+Rs 1.00/W",
    "efficiency": "22.65%",
    "warranty": "12 Yrs Product / 25 Yrs Linear",
    "badge": "Ready Stock",
    "description": "Heavy-duty 640W module offering premium wattage output at an economical Rs 34.50/W trade rate. Ready stock container arrival.",
    "popular": true
  },
  {
    "id": "panel-lefn-630",
    "category": "panel",
    "brand": "LEFN",
    "model": "LEFN Solar N-Type (630W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "630W",
    "pricePerWatt": 36.00,
    "pricePerWattRange": "Rs 36.00 / W",
    "unitPriceMin": 22680,
    "unitPriceMax": 22680,
    "trend": "up",
    "trendPercent": "+Rs 1.50/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 25 Yrs Linear",
    "badge": "Ready Stock",
    "description": "High-efficiency 630W LEFN N-Type dual-glass solar module ready stock at Rs 36.00/W trade rate.",
    "popular": true
  },

  // ---------------- JESKO / JESCO ----------------
  {
    "id": "panel-jesco-585",
    "category": "panel",
    "brand": "JESKO",
    "model": "JESKO N-Type Bifacial (585W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "585W",
    "pricePerWatt": 35.75,
    "pricePerWattRange": "Rs 35.75 / W",
    "unitPriceMin": 20914,
    "unitPriceMax": 20914,
    "trend": "down",
    "trendPercent": "Rs 35.75/W",
    "efficiency": "22.6%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "N-Type BF Ready Stock",
    "description": "JESKO 585W N-Type bifacial solar module providing economical high efficiency output at Rs 35.75/W.",
    "popular": true
  },
  {
    "id": "panel-jesko-740",
    "category": "panel",
    "brand": "JESKO",
    "model": "JESKO HJT Bifacial (740W)",
    "type": "Heterojunction (HJT) Dual-Glass Bifacial",
    "capacity": "740W",
    "pricePerWatt": 36.50,
    "pricePerWattRange": "Rs 36.50 / W",
    "unitPriceMin": 27010,
    "unitPriceMax": 27010,
    "trend": "new",
    "trendPercent": "Rs 36.50/W HJT",
    "efficiency": "23.6%",
    "warranty": "15 Yrs Product / 30 Yrs Linear",
    "badge": "HJT 740W Ready Stock",
    "description": "JESKO 740W high-output HJT bifacial solar panel offering superior temperature performance and utility-grade yield at Rs 36.50/W.",
    "popular": true
  },

  // ---------------- TCL SOLAR ----------------
  {
    "id": "panel-tcl-615",
    "category": "panel",
    "brand": "TCL",
    "model": "TCL Solar N-Type BF (615W)",
    "type": "N-Type TOPCon Dual-Glass Bifacial",
    "capacity": "615W",
    "pricePerWatt": 36.50,
    "pricePerWattRange": "Rs 36.50 / W",
    "unitPriceMin": 22448,
    "unitPriceMax": 22448,
    "trend": "down",
    "trendPercent": "Rs 36.50/W",
    "efficiency": "22.8%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "TCL Solar 615W",
    "description": "TCL Solar 615W N-Type Bifacial TOPCon module with excellent temperature coefficient and heavy duty dual-glass build at Rs 36.50/W.",
    "popular": true
  },
  {
    "id": "panel-tcl-720",
    "category": "panel",
    "brand": "TCL",
    "model": "TCL Solar Commercial Bifacial (720W)",
    "type": "N-Type TOPCon Large Format Bifacial",
    "capacity": "720W",
    "pricePerWatt": 38.00,
    "pricePerWattRange": "Rs 38.00 / W",
    "unitPriceMin": 27360,
    "unitPriceMax": 27360,
    "trend": "new",
    "trendPercent": "Rs 38.00/W High Output",
    "efficiency": "23.2%",
    "warranty": "12 Yrs Product / 30 Yrs Linear",
    "badge": "Ready Stock",
    "description": "TCL Solar 720W large format bifacial panel engineered for commercial, industrial, and agricultural installations. Ready Stock rate Rs 38.00/W.",
    "popular": true
  },
  // ---------------- ITEL INVERTERS ----------------
  {
    "id": "inv-itel-1-6kw",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 1.6kw PV-3200 Hybrid IP-54",
    "type": "Hybrid IP-54 (Works on single source as well)",
    "capacity": "1.6 kW (PV 3200)",
    "unitPriceMin": 43000,
    "unitPriceMax": 43000,
    "trend": "up",
    "trendPercent": "+1.2%",
    "efficiency": "97.0%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Single Source Ready",
    "description": "Itel Hybrid IP-54 with PV-3200 input. Ready stock. Works on single source as well with 3-Year official replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-3kw-pro",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 3KW Pro PV-4500 Hybrid IP-54",
    "type": "Hybrid IP-54 Pro",
    "capacity": "3.0 kW (PV 4500)",
    "unitPriceMin": 64000,
    "unitPriceMax": 64000,
    "trend": "drop",
    "trendPercent": "-5.9%",
    "efficiency": "97.5%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Best Value 3kW",
    "description": "Itel 3KW Pro Hybrid IP-54 with PV-4500 input. Ready stock. Works on single source as well with 3-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-4kw-pro",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 4KW Pro PV-6000 Hybrid IP-54",
    "type": "Hybrid IP-54 Pro",
    "capacity": "4.0 kW (PV 6000)",
    "unitPriceMin": 98000,
    "unitPriceMax": 98000,
    "trend": "drop",
    "trendPercent": "-3.9%",
    "efficiency": "97.6%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "4KW PV-6000",
    "description": "Itel 4KW Pro Hybrid IP-54 with PV-6000 support. Ready stock. Works on single source as well with 3-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-6kw-pro",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 6KW Pro PV-8000 Hybrid IP-54",
    "type": "Hybrid IP-54 Pro",
    "capacity": "6.0 kW (PV 8000)",
    "unitPriceMin": 125000,
    "unitPriceMax": 125000,
    "trend": "drop",
    "trendPercent": "-1.6%",
    "efficiency": "97.8%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "6KW Best Seller",
    "description": "Itel 6KW Pro Hybrid IP-54 with massive PV-8000 input. Ready stock. Works on single source as well with 3-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-8kw-ip54",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 8KW Pro PV-16000 Hybrid IP-54",
    "type": "Hybrid IP-54 Pro (Single Source)",
    "capacity": "8.0 kW (PV 16000)",
    "unitPriceMin": 171000,
    "unitPriceMax": 171000,
    "trend": "drop",
    "trendPercent": "Rs 171,000",
    "efficiency": "98.0%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "8KW Pro IP-54",
    "description": "Itel 8KW Pro Hybrid IP-54 with high PV-16000 capacity. Ready stock. Works on single source as well, 3-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-12kw-ip54",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 12KW PV-16000 Hybrid IP-54",
    "type": "Hybrid IP-54 Commercial",
    "capacity": "12.0 kW (PV 16000)",
    "unitPriceMin": null,
    "unitPriceMax": null,
    "trend": "stable",
    "trendPercent": "Rs. N/A",
    "efficiency": "98.2%",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Rs. N/A",
    "description": "Itel 12KW Hybrid IP-54 with dual/triple string PV-16000 input. Latest trade sheet status: Rs. N/A. Works on single source as well, 3-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-6-6kw-ip66",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 6.6KW PV-13000 Single Phase IP-66",
    "type": "Hybrid IP-66 Single Phase",
    "capacity": "6.6 kW (PV 13000)",
    "unitPriceMin": 168000,
    "unitPriceMax": 168000,
    "trend": "drop",
    "trendPercent": "-2.3%",
    "efficiency": "98.0%",
    "warranty": "06-Year Replacement + 06-Year Service = 12 Years",
    "badge": "12-Year Total Warranty",
    "description": "Itel Hybrid IP-66 waterproof design with PV-13000 single phase input. Ready stock. 6-Year replacement + 6-Year service warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-12kw-ip66",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 12KW PV-24000 S/P Hybrid IP-66",
    "type": "Hybrid IP-66 Single Phase",
    "capacity": "12.0 kW S/P (PV 24000)",
    "unitPriceMin": 308000,
    "unitPriceMax": 308000,
    "trend": "drop",
    "trendPercent": "-0.6%",
    "efficiency": "98.4%",
    "warranty": "Official Itel IP-66 Warranty",
    "badge": "IP-66 S/P PV-24000",
    "description": "Itel 12KW PV-24000 Single Phase (S/P) IP-66 waterproof hybrid solar inverter ready stock for heavy residential and commercial loads.",
    "popular": true
  },
  {
    "id": "inv-itel-8kw-3p-ip66",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 8KW PV-16000 3-Phase IP-66",
    "type": "Hybrid IP-66 3-Phase",
    "capacity": "8.0 kW (PV 16000)",
    "unitPriceMin": 380000,
    "unitPriceMax": 380000,
    "trend": "stable",
    "trendPercent": "Official Rate",
    "efficiency": "98.4%",
    "warranty": "5-Year Replacement Warranty",
    "badge": "IP-66 3-Phase",
    "description": "Itel 8KW 3-Phase Hybrid IP-66 with PV-16000 support, outdoor dust/water sealed, 5-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "inv-itel-50kw-3p-ip66",
    "category": "inverter",
    "brand": "Itel",
    "model": "Itel 50KW Hybrid Inverter - 03 Phase IP-66",
    "type": "Commercial Hybrid IP-66 3-Phase",
    "capacity": "50.0 kW (3-Phase)",
    "unitPriceMin": 1290000,
    "unitPriceMax": 1290000,
    "trend": "hot",
    "trendPercent": "New 50kW Flagship",
    "efficiency": "98.8%",
    "warranty": "05 Years Replacement + 05 Years Service Warranty",
    "badge": "50kW IP-66 Flagship",
    "description": "Itel 50KW 3-Phase commercial hybrid inverter with IP-66 rating. Heavy commercial industrial capacity with 05 Years Replacement + 05 Years Service Warranty.",
    "popular": true
  },

  // ---------------- INVEREX ----------------
  {
    "id": "inv-inverex-veyron-ip21",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Veyron 1.6kW / 2.6kW / 4.2kW / 6kW IP21",
    "type": "Hybrid Inverter IP21 Series",
    "capacity": "1.6kW / 2.6kW / 4.2kW / 6kW",
    "unitPriceMin": 75000,
    "unitPriceMax": 155000,
    "trend": "hot",
    "trendPercent": "Rs 75k – 155k",
    "efficiency": "95.0%",
    "warranty": "Official Inverex Warranty",
    "badge": "Veyron IP21 Series",
    "description": "Inverex Veyron IP21 hybrid series: 1.6kW (Rs 75,000), 2.6kW (Rs 93,000), 4.2kW (Rs 142,000), and 6kW (Rs 155,000) for home backup and solar savings.",
    "popular": true
  },
  {
    "id": "inv-inverex-yukon-5-6kw",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Yukon 5.6kW Hybrid Series",
    "type": "Hybrid Yukon Series Inverter",
    "capacity": "5.6 kW",
    "unitPriceMin": 95000,
    "unitPriceMax": 95000,
    "trend": "new",
    "trendPercent": "Rs 95,000",
    "efficiency": "95.5%",
    "warranty": "Official Inverex Warranty",
    "badge": "Yukon 5.6kW",
    "description": "Inverex Yukon Series 5.6kW high-value solar hybrid inverter for 5-marla and 10-marla homes with smart battery management.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-3-6kw",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 3.6kW Single Phase IP65",
    "type": "Hybrid Single Phase IP65",
    "capacity": "3.6 kW",
    "unitPriceMin": 195000,
    "unitPriceMax": 195000,
    "trend": "new",
    "trendPercent": "Rs 195,000",
    "efficiency": "97.6%",
    "warranty": "5 Years Replacement",
    "badge": "Nitrox 3.6kW IP65",
    "description": "Inverex Nitrox 3.6kW Single Phase IP65 waterproof hybrid inverter with dual MPPT, net metering support, and lithium BMS compatibility.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-6kw",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 6kW Single Phase IP65",
    "type": "Hybrid Single Phase IP65 (Net Metering Ready)",
    "capacity": "6.0 kW",
    "unitPriceMin": null,
    "unitPriceMax": null,
    "trend": "stable",
    "trendPercent": "Rs. N/A",
    "efficiency": "97.6%",
    "warranty": "5 Years Replacement",
    "badge": "Rs. N/A",
    "description": "Inverex Nitrox 6kW Single Phase IP65 hybrid inverter. Latest trade sheet status: Rs. N/A (call verified dealers for stock allocation).",
    "popular": false
  },
  {
    "id": "inv-inverex-nitrox-6-6kw",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 6.6kW Single Phase IP65",
    "type": "Hybrid Single Phase IP65 (Net Metering Ready)",
    "capacity": "6.6 kW",
    "unitPriceMin": 247000,
    "unitPriceMax": 247000,
    "trend": "hot",
    "trendPercent": "Rs 247,000",
    "efficiency": "97.8%",
    "warranty": "5 Years Replacement",
    "badge": "Nitrox 6.6kW IP65",
    "description": "Upgraded Inverex Nitrox 6.6kW Single Phase IP65 waterproof hybrid inverter with high PV input and dual MPPT net metering.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-8kw-sp",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 8kW Single Phase IP65",
    "type": "Hybrid Single Phase IP65",
    "capacity": "8.0 kW",
    "unitPriceMin": 350000,
    "unitPriceMax": 350000,
    "trend": "hot",
    "trendPercent": "Rs 350,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Replacement",
    "badge": "Nitrox 8kW SP IP65",
    "description": "High-capacity Inverex Nitrox 8kW Single Phase IP65 outdoor hybrid inverter engineered for heavy single-phase home loads.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-10kw",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 10kW Single Phase IP65",
    "type": "Hybrid Single Phase IP65",
    "capacity": "10.0 kW (1-Phase)",
    "unitPriceMin": 415000,
    "unitPriceMax": 415000,
    "trend": "hot",
    "trendPercent": "Rs 415,000",
    "efficiency": "98.2%",
    "warranty": "5 Years Replacement",
    "badge": "Nitrox 10kW SP IP65",
    "description": "Inverex Nitrox 10kW Single Phase IP65 outdoor hybrid solar inverter with smart load management and full lithium BMS sync.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-8kw-3p",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 8kW / 13kW Three Phase Hybrid",
    "type": "Hybrid 3 Phase Inverter",
    "capacity": "8kW (455k) / 13kW (605k)",
    "unitPriceMin": 455000,
    "unitPriceMax": 605000,
    "trend": "hot",
    "trendPercent": "Rs 455k – 605k",
    "efficiency": "98.3%",
    "warranty": "5 Years Replacement",
    "badge": "Nitrox 3P 8kW–13kW",
    "description": "Inverex Nitrox Three Phase Hybrid series: 8kW (Rs 455,000) and 13kW (Rs 605,000) with unbalanced phase output and net metering.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-16kw-20kw-3p",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox 16kW / 20kW Three Phase Hybrid",
    "type": "Hybrid 3 Phase Commercial Inverter",
    "capacity": "16kW (705k) / 20kW (905k)",
    "unitPriceMin": 705000,
    "unitPriceMax": 905000,
    "trend": "new",
    "trendPercent": "Rs 705k – 905k",
    "efficiency": "98.5%",
    "warranty": "5 Years Warranty",
    "badge": "Nitrox 3P 16kW–20kW",
    "description": "Commercial-grade Inverex Nitrox 16kW (Rs 705,000) and 20kW (Rs 905,000) Three Phase Hybrid inverters for 1–2 Kanal homes and offices.",
    "popular": true
  },
  {
    "id": "inv-inverex-nitrox-hv-backup",
    "category": "inverter",
    "brand": "Inverex",
    "model": "Inverex Nitrox High Voltage 30kW / 50kW / 80kW (With Backup)",
    "type": "High Voltage Hybrid (With Battery Backup)",
    "capacity": "30kW+30kWh to 80kW+80kWh",
    "unitPriceMin": 2930000,
    "unitPriceMax": 6930000,
    "trend": "new",
    "trendPercent": "Rs 2.93M – 6.93M",
    "efficiency": "98.8%",
    "warranty": "Official Inverex HV Warranty",
    "badge": "HV With Backup",
    "description": "Industrial High Voltage Nitrox Hybrid packages with integrated HV backup: 30kW+30kWh (Rs 2,930,000), 50kW+50kWh (Rs 4,430,000), 80kW+80kWh (Rs 6,930,000).",
    "popular": false
  },
  {
    "id": "inv-knox-ongrid-10kw",
    "category": "inverter",
    "brand": "Knox",
    "model": "Knox 10kW On-Grid Inverter G4",
    "type": "Grid-Tied 3-Phase (Net Metering)",
    "capacity": "10.0 kW",
    "unitPriceMin": 167000,
    "unitPriceMax": 198000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "98.5%",
    "warranty": "5 Years Standard",
    "badge": "Budget On-Grid",
    "description": "Affordable on-grid inverter approved for net-metering green meter installation in all DISCOs (LESCO, IESCO, K-Electric, FESCO).",
    "popular": false
  },
  {
    "id": "inv-fronus-pv9200",
    "category": "inverter",
    "brand": "Fronus",
    "model": "Fronus 8.2kW Hybrid PV9200",
    "type": "Hybrid Dual Output MPPT",
    "capacity": "8.2 kW",
    "unitPriceMin": 233000,
    "unitPriceMax": 262000,
    "trend": "drop",
    "trendPercent": "-1.0%",
    "efficiency": "97.2%",
    "warranty": "2 Years Warranty",
    "badge": "Dual AC Output",
    "description": "High capacity hybrid inverter with dual output ports to smartly shed non-critical loads during power failure.",
    "popular": true
  },
  {
    "id": "inv-fronus-pv42",
    "category": "inverter",
    "brand": "Fronus",
    "model": "Fronus Platinum PV 4200 / 5200 (4.2kW - 5.2kW)",
    "type": "Solar Hybrid Inverter 24V/48V",
    "capacity": "4.2kW – 5.2kW",
    "unitPriceMin": 112000,
    "unitPriceMax": 140000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "95.0%",
    "warranty": "2 Years Warranty",
    "badge": "Economy Pick",
    "description": "Compact and reliable solar inverter for running fans, lights, refrigerator, and 1 inverter AC.",
    "popular": false
  },
  {
    "id": "inv-daewoo-10kw-sp-ip65",
    "category": "inverter",
    "brand": "Daewoo",
    "model": "Daewoo 10KW Hybrid SP IP65 Inverter",
    "type": "Hybrid Single Phase IP65",
    "capacity": "10.0 kW (Single Phase IP65)",
    "unitPriceMin": 350000,
    "unitPriceMax": 350000,
    "trend": "new",
    "trendPercent": "Rs 350,000",
    "efficiency": "97.8%",
    "warranty": "Official Daewoo Warranty",
    "badge": "N-Tech I-11 • 10kW IP65",
    "description": "Daewoo 10KW Single Phase IP65 outdoor hybrid solar inverter with dual MPPT and smart LiFePO4 BMS support. Available at N-Tech I-11, Islamabad.",
    "popular": true
  },
  {
    "id": "inv-growatt-10kw-ongrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt 10kW On-Grid (MOD 10KTL3-X 3-Phase)",
    "type": "On-Grid Grid-Tied (Net Metering)",
    "capacity": "10.0 kW (3-Phase)",
    "unitPriceMin": 157000,
    "unitPriceMax": 165000,
    "trend": "drop",
    "trendPercent": "-9.8%",
    "efficiency": "98.6%",
    "warranty": "5 Years Warranty",
    "badge": "On-Grid 10kW",
    "description": "Leading international 3-phase on-grid solar inverter with OLED touch display, Type II SPD, and high conversion efficiency.",
    "popular": true
  },
  {
    "id": "inv-growatt-15kw-ongrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt 15kW On-Grid (3-Phase)",
    "type": "On-Grid Grid-Tied (3-Phase)",
    "capacity": "15.0 kW (3-Phase)",
    "unitPriceMin": 191000,
    "unitPriceMax": 198000,
    "trend": "new",
    "trendPercent": "Rs 191,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Warranty",
    "badge": "On-Grid 15kW",
    "description": "Growatt 15kW three-phase net-metering on-grid inverter engineered for large homes and light commercial solar plants.",
    "popular": true
  },
  {
    "id": "inv-growatt-33kw-ongrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt 33kW On-Grid (3-Phase)",
    "type": "Commercial On-Grid (3-Phase)",
    "capacity": "33.0 kW (3-Phase)",
    "unitPriceMin": 355000,
    "unitPriceMax": 365000,
    "trend": "new",
    "trendPercent": "Rs 355,000",
    "efficiency": "98.7%",
    "warranty": "5 Years Warranty",
    "badge": "On-Grid 33kW",
    "description": "Commercial 33kW three-phase Growatt on-grid string inverter with multi-MPPT tracking and AFCI protection.",
    "popular": false
  },
  {
    "id": "inv-growatt-40kw-ongrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt 40kW On-Grid (3-Phase)",
    "type": "Commercial On-Grid (3-Phase)",
    "capacity": "40.0 kW (3-Phase)",
    "unitPriceMin": 450000,
    "unitPriceMax": 465000,
    "trend": "new",
    "trendPercent": "Rs 450,000",
    "efficiency": "98.8%",
    "warranty": "5 Years Warranty",
    "badge": "On-Grid 40kW",
    "description": "High-yield 40kW three-phase Growatt commercial on-grid inverter ideal for factories, cold storages, and plazas.",
    "popular": false
  },
  {
    "id": "inv-growatt-spe-6kw-ip21",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPE 6KW IP21 (5Y)",
    "type": "Hybrid Single Phase IP21 (5Y Warranty)",
    "capacity": "6.0 kW (Single Phase IP21)",
    "unitPriceMin": 128000,
    "unitPriceMax": 128000,
    "trend": "new",
    "trendPercent": "Rs 128,000",
    "efficiency": "97.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "SPE 6KW IP21 • 5Y",
    "description": "Growatt SPE 6KW single-phase IP21 hybrid inverter with 5-year official warranty and lithium battery BMS support.",
    "popular": true
  },
  {
    "id": "inv-growatt-6kw-ip65-hybrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPM 6KW IP66 (Single Phase)",
    "type": "Hybrid Single Phase IP66",
    "capacity": "6.0 kW (Single Phase IP66)",
    "unitPriceMin": 188000,
    "unitPriceMax": 188000,
    "trend": "up",
    "trendPercent": "+Rs 3,000",
    "efficiency": "97.8%",
    "warranty": "5 Years Warranty",
    "badge": "SPM 6KW IP66",
    "description": "Outdoor IP66 weatherproof 6kW single-phase Growatt SPM hybrid solar inverter with lithium battery BMS support.",
    "popular": true
  },
  {
    "id": "inv-growatt-spm-6kw-hu2-ip66",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPM 6KW-HU2 IP66",
    "type": "Hybrid Single Phase HU2 IP66",
    "capacity": "6.0 kW (Single Phase IP66)",
    "unitPriceMin": 180000,
    "unitPriceMax": 180000,
    "trend": "new",
    "trendPercent": "Rs 180,000",
    "efficiency": "97.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "SPM 6KW-HU2 IP66",
    "description": "Growatt SPM 6KW-HU2 IP66 single-phase hybrid inverter engineered for dusty and humid environments.",
    "popular": true
  },
  {
    "id": "inv-growatt-sph-10kw-ip66",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPH 10KW IP66",
    "type": "Hybrid Single Phase IP66",
    "capacity": "10.0 kW (Single Phase IP66)",
    "unitPriceMin": 353000,
    "unitPriceMax": 353000,
    "trend": "new",
    "trendPercent": "Rs 353,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "SPH 10KW IP66",
    "description": "Growatt SPH 10KW single-phase IP66 hybrid solar inverter supporting heavy AC loads and dual MPPT inputs.",
    "popular": true
  },
  {
    "id": "inv-growatt-spe-12kw-ip21",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPE 12KW IP21 (5Y)",
    "type": "Hybrid Single Phase IP21 (5Y Warranty)",
    "capacity": "12.0 kW (Single Phase IP21)",
    "unitPriceMin": 276000,
    "unitPriceMax": 276000,
    "trend": "new",
    "trendPercent": "Rs 276,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "SPE 12KW IP21 • 5Y",
    "description": "High-power Growatt SPE 12KW single-phase IP21 hybrid inverter with 5-year warranty.",
    "popular": true
  },
  {
    "id": "inv-growatt-10kw-hybrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt WIT 10KW (3-Phase Hybrid)",
    "type": "Hybrid 3-Phase IP65",
    "capacity": "10.0 kW (3-Phase)",
    "unitPriceMin": 400000,
    "unitPriceMax": 400000,
    "trend": "stable",
    "trendPercent": "Rs 400,000",
    "efficiency": "98.2%",
    "warranty": "5 Years Extendable",
    "badge": "WIT 10KW 3P Hybrid",
    "description": "Top-tier 3-phase WIT 10KW hybrid energy storage inverter with seamless UPS switchover (<10ms) and generator support.",
    "popular": true
  },
  {
    "id": "inv-growatt-15kw-hybrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt WIT 15KW (3-Phase Hybrid)",
    "type": "Hybrid 3-Phase Inverter",
    "capacity": "15.0 kW (3-Phase)",
    "unitPriceMin": 485000,
    "unitPriceMax": 485000,
    "trend": "down",
    "trendPercent": "-Rs 10,000",
    "efficiency": "98.2%",
    "warranty": "5 Years Warranty",
    "badge": "WIT 15KW 3P Hybrid",
    "description": "Growatt WIT 15KW three-phase hybrid inverter designed for heavy residential and commercial backup with lithium batteries.",
    "popular": true
  },
  {
    "id": "inv-growatt-spe-15kw-3p",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt SPE 15KW (5Y) (3-Phase)",
    "type": "Hybrid 3-Phase Inverter (5Y Warranty)",
    "capacity": "15.0 kW (3-Phase)",
    "unitPriceMin": 395000,
    "unitPriceMax": 395000,
    "trend": "new",
    "trendPercent": "Rs 395,000",
    "efficiency": "98.1%",
    "warranty": "5 Years Official Warranty",
    "badge": "SPE 15KW 3P • 5Y",
    "description": "Growatt SPE 15KW three-phase hybrid inverter with 5-year official warranty for residential villas and commercial setups.",
    "popular": true
  },
  {
    "id": "inv-growatt-20kw-hybrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt WIT 20KW (3-Phase Hybrid)",
    "type": "Commercial Hybrid 3-Phase",
    "capacity": "20.0 kW (3-Phase)",
    "unitPriceMin": 650000,
    "unitPriceMax": 650000,
    "trend": "down",
    "trendPercent": "-Rs 5,000",
    "efficiency": "98.4%",
    "warranty": "5 Years Warranty",
    "badge": "WIT 20KW 3P Hybrid",
    "description": "Commercial 20kW three-phase Growatt WIT hybrid energy storage inverter supporting parallel expansion and smart load management.",
    "popular": false
  },
  {
    "id": "inv-growatt-25kw-hybrid",
    "category": "inverter",
    "brand": "Growatt",
    "model": "Growatt 25kW Hybrid (3-Phase)",
    "type": "Commercial Hybrid 3-Phase",
    "capacity": "25.0 kW (3-Phase)",
    "unitPriceMin": 730000,
    "unitPriceMax": 750000,
    "trend": "stable",
    "trendPercent": "Rs 730,000",
    "efficiency": "98.4%",
    "warranty": "5 Years Warranty",
    "badge": "25kW 3P Hybrid",
    "description": "Heavy-duty 25kW three-phase Growatt hybrid inverter for farmhouses, offices, and commercial backup systems.",
    "popular": false
  },
  {
    "id": "inv-huawei-sun2000-10ktl",
    "category": "inverter",
    "brand": "Huawei",
    "model": "Huawei SUN2000-10KTL-M1 (10kW Three Phase)",
    "type": "Smart String On-Grid / Battery Ready",
    "capacity": "10.0 kW",
    "unitPriceMin": 323000,
    "unitPriceMax": 363000,
    "trend": "hot",
    "trendPercent": "High Demand",
    "efficiency": "98.6%",
    "warranty": "5 / 10 Years Warranty",
    "badge": "AI Powered Smart",
    "description": "AI-powered arc fault circuit protection (AFCI), battery ready for Huawei LUNA storage, whisper quiet natural cooling.",
    "popular": true
  },
  {
    "id": "inv-huawei-sun2000-20ktl",
    "category": "inverter",
    "brand": "Huawei",
    "model": "Huawei SUN2000-20KTL-M2 (20kW Three Phase)",
    "type": "Commercial Smart String",
    "capacity": "20.0 kW",
    "unitPriceMin": 440000,
    "unitPriceMax": 490000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "98.65%",
    "warranty": "5 Years Warranty",
    "badge": "Commercial King",
    "description": "High efficiency three-phase inverter with 4 MPPT inputs and smart I-V curve diagnosis.",
    "popular": false
  },
  // ---------------- LCD SERIES INVERTERS ----------------
  {
    "id": "inv-lcd-6kw",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "6KW LCD Hybrid Inverter",
    "type": "Single Phase Hybrid LCD Series",
    "capacity": "6.0 kW",
    "unitPriceMin": 195000,
    "unitPriceMax": 195000,
    "trend": "hot",
    "trendPercent": "Rs 195,000",
    "efficiency": "97.5%",
    "warranty": "Official Warranty",
    "badge": "6KW LCD Screen",
    "description": "LCD Series 6KW solar hybrid inverter featuring bright multi-function LCD status display and smart MPPT.",
    "popular": true
  },
  {
    "id": "inv-lcd-8kw",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "8KW LCD Hybrid Inverter",
    "type": "Dual MPPT Hybrid LCD Series",
    "capacity": "8.0 kW",
    "unitPriceMin": 297000,
    "unitPriceMax": 297000,
    "trend": "hot",
    "trendPercent": "Rs 297,000",
    "efficiency": "97.8%",
    "warranty": "Official Warranty",
    "badge": "8KW LCD Screen",
    "description": "LCD Series 8KW dual-MPPT hybrid inverter with high surge tolerance and clear LCD interface.",
    "popular": true
  },
  {
    "id": "inv-lcd-10kw",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "10KW LCD Hybrid Inverter",
    "type": "High Power Hybrid LCD Series",
    "capacity": "10.0 kW",
    "unitPriceMin": 372000,
    "unitPriceMax": 372000,
    "trend": "hot",
    "trendPercent": "Rs 372,000",
    "efficiency": "98.0%",
    "warranty": "Official Warranty",
    "badge": "10KW LCD Screen",
    "description": "10KW high performance LCD Series hybrid solar inverter with comprehensive load management.",
    "popular": true
  },
  {
    "id": "inv-lcd-12kw-sp",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "12KW LCD SP Hybrid Inverter",
    "type": "Single Phase (SP) High Capacity Hybrid",
    "capacity": "12.0 kW Single Phase",
    "unitPriceMin": 410000,
    "unitPriceMax": 410000,
    "trend": "hot",
    "trendPercent": "Rs 410,000",
    "efficiency": "98.0%",
    "warranty": "Official Warranty",
    "badge": "12KW Single Phase SP",
    "description": "12KW Single Phase (SP) LCD Series inverter designed for high residential loads requiring single-phase supply.",
    "popular": true
  },
  {
    "id": "inv-lcd-12kw-3p",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "12KW 3-PHASE LCD Solar Inverter",
    "type": "Three Phase Hybrid Commercial LCD",
    "capacity": "12.0 kW (3-Phase)",
    "unitPriceMin": 475000,
    "unitPriceMax": 475000,
    "trend": "hot",
    "trendPercent": "Rs 475,000",
    "efficiency": "98.2%",
    "warranty": "Official Warranty",
    "badge": "12KW 3-Phase LCD",
    "description": "12KW Three-Phase commercial LCD hybrid inverter with balanced phase output and grid export support.",
    "popular": true
  },
  {
    "id": "inv-lcd-15kw-3p",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "15KW 3-PHASE LCD Solar Inverter",
    "type": "Three Phase Commercial LCD Inverter",
    "capacity": "15.0 kW (3-Phase)",
    "unitPriceMin": 575000,
    "unitPriceMax": 575000,
    "trend": "hot",
    "trendPercent": "Rs 575,000",
    "efficiency": "98.4%",
    "warranty": "Official Warranty",
    "badge": "15KW 3-Phase LCD",
    "description": "15KW Three-Phase commercial LCD solar inverter engineered for high-yield factories and commercial plazas.",
    "popular": true
  },
  {
    "id": "inv-lcd-20kw-3p",
    "category": "inverter",
    "brand": "LCD Series",
    "model": "20KW 3-PHASE LCD Solar Inverter",
    "type": "Commercial Heavy 3-Phase LCD Inverter",
    "capacity": "20.0 kW (3-Phase)",
    "unitPriceMin": 745000,
    "unitPriceMax": 745000,
    "trend": "hot",
    "trendPercent": "Rs 745,000",
    "efficiency": "98.6%",
    "warranty": "Official Warranty",
    "badge": "20KW 3-Phase LCD",
    "description": "Heavy commercial 20KW Three-Phase LCD Series inverter with multiple MPPT inputs and robust protection.",
    "popular": true
  },

  // ---------------- SOLIS PLUS HYBRID INVERTERS ----------------
  {
    "id": "inv-solis-plus-6kw",
    "category": "inverter",
    "brand": "Solis",
    "model": "SOLIS 06KW PLUS Hybrid Inverter",
    "type": "Single Phase Dual MPPT Hybrid (Plus)",
    "capacity": "6.0 kW Plus",
    "unitPriceMin": 190000,
    "unitPriceMax": 190000,
    "trend": "down",
    "trendPercent": "-Rs 17,000",
    "efficiency": "97.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "Solis 6KW Plus",
    "description": "Solis 6KW Plus hybrid inverter with enhanced DC oversizing, rapid backup transfer, and verified official warranty.",
    "popular": true
  },
  {
    "id": "inv-solis-plus-8kw",
    "category": "inverter",
    "brand": "Solis",
    "model": "SOLIS 08KW PLUS Hybrid Inverter",
    "type": "Dual MPPT High Yield Hybrid (Plus)",
    "capacity": "8.0 kW Plus",
    "unitPriceMin": 295000,
    "unitPriceMax": 295000,
    "trend": "down",
    "trendPercent": "-Rs 13,000",
    "efficiency": "97.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "Solis 8KW Plus",
    "description": "Solis 8KW Plus hybrid inverter providing high efficiency power conversion and smart generator compatibility.",
    "popular": true
  },
  {
    "id": "inv-solis-plus-10kw",
    "category": "inverter",
    "brand": "Solis",
    "model": "SOLIS 10KW PLUS Hybrid Inverter",
    "type": "High Surge Hybrid Inverter (Plus)",
    "capacity": "10.0 kW Plus",
    "unitPriceMin": 340000,
    "unitPriceMax": 340000,
    "trend": "down",
    "trendPercent": "-Rs 24,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "Solis 10KW Plus",
    "description": "Solis 10KW Plus top-tier hybrid inverter with industrial-grade reliability and high surge output capability.",
    "popular": true
  },
  {
    "id": "inv-solis-15kw-3p-lv",
    "category": "inverter",
    "brand": "Solis",
    "model": "SOLIS 15-KW (3-Phase Hybrid L/V)",
    "type": "3-Phase Hybrid L/V Inverter",
    "capacity": "15.0 kW (3-Phase LV)",
    "unitPriceMin": 580000,
    "unitPriceMax": 580000,
    "trend": "new",
    "trendPercent": "Rs 580,000",
    "efficiency": "98.2%",
    "warranty": "5 Years Official Warranty",
    "badge": "3-Phase Hybrid L/V",
    "description": "Solis 15kW three-phase low-voltage (48V) hybrid solar inverter built for 48V/51.2V lithium battery banks.",
    "popular": true
  },
  {
    "id": "inv-solis-18kw-3p-lv",
    "category": "inverter",
    "brand": "Solis",
    "model": "SOLIS 18KW (3-Phase Hybrid L/V)",
    "type": "3-Phase Hybrid L/V Inverter",
    "capacity": "18.0 kW (3-Phase LV)",
    "unitPriceMin": 715000,
    "unitPriceMax": 715000,
    "trend": "new",
    "trendPercent": "Rs 715,000",
    "efficiency": "98.4%",
    "warranty": "5 Years Official Warranty",
    "badge": "3-Phase Hybrid L/V",
    "description": "Solis 18kW three-phase low-voltage (48V) hybrid inverter for large homes and commercial battery backup.",
    "popular": true
  },

  // ---------------- SOFAR HYBRID INVERTERS ----------------
  {
    "id": "inv-sofar-6kw-1p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 6KW Single Phase Hybrid Inverter",
    "type": "Single Phase Hybrid Inverter",
    "capacity": "6.0 kW (1-Phase)",
    "unitPriceMin": 195000,
    "unitPriceMax": 195000,
    "trend": "new",
    "trendPercent": "Rs 195,000",
    "efficiency": "97.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 1P Hybrid",
    "description": "Sofar 6kW single-phase hybrid inverter with dual MPPT, smart battery management, and net-metering support.",
    "popular": true
  },
  {
    "id": "inv-sofar-8kw-1p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 8KW Single Phase Hybrid Inverter",
    "type": "Single Phase Hybrid Inverter",
    "capacity": "8.0 kW (1-Phase)",
    "unitPriceMin": 275000,
    "unitPriceMax": 275000,
    "trend": "new",
    "trendPercent": "Rs 275,000",
    "efficiency": "97.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 1P Hybrid",
    "description": "Sofar 8kW single-phase hybrid inverter engineered for heavy residential loads with lithium & tubular battery compatibility.",
    "popular": true
  },
  {
    "id": "inv-sofar-10kw-1p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 10KW Single Phase Hybrid Inverter",
    "type": "Single Phase Hybrid Inverter",
    "capacity": "10.0 kW (1-Phase)",
    "unitPriceMin": 350000,
    "unitPriceMax": 350000,
    "trend": "new",
    "trendPercent": "Rs 350,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 1P Hybrid",
    "description": "Sofar 10kW single-phase hybrid inverter featuring high PV input capacity and fast UPS transfer.",
    "popular": true
  },
  {
    "id": "inv-sofar-12kw-1p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 12KW Single Phase Hybrid Inverter",
    "type": "Single Phase Hybrid Inverter",
    "capacity": "12.0 kW (1-Phase)",
    "unitPriceMin": 390000,
    "unitPriceMax": 390000,
    "trend": "new",
    "trendPercent": "Rs 390,000",
    "efficiency": "98.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 1P Hybrid",
    "description": "Sofar 12kW high-capacity single-phase hybrid inverter supporting dual battery banks and full home backup.",
    "popular": true
  },
  {
    "id": "inv-sofar-12kw-3p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 12KW 3-Phase Hybrid Inverter",
    "type": "Three Phase Hybrid Inverter",
    "capacity": "12.0 kW (3-Phase)",
    "unitPriceMin": 480000,
    "unitPriceMax": 480000,
    "trend": "new",
    "trendPercent": "Rs 480,000",
    "efficiency": "98.2%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 3P Hybrid",
    "description": "Sofar 12kW 3-phase hybrid inverter ideal for 1-kanal residences and WAPDA three-phase green net metering.",
    "popular": true
  },
  {
    "id": "inv-sofar-15kw-3p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 15KW 3-Phase Hybrid Inverter",
    "type": "Three Phase Hybrid Inverter",
    "capacity": "15.0 kW (3-Phase)",
    "unitPriceMin": 550000,
    "unitPriceMax": 550000,
    "trend": "new",
    "trendPercent": "Rs 550,000",
    "efficiency": "98.4%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 3P Hybrid",
    "description": "Sofar 15kW 3-phase hybrid inverter delivering unbalanced phase output and reliable commercial solar backup.",
    "popular": true
  },
  {
    "id": "inv-sofar-20kw-3p",
    "category": "inverter",
    "brand": "Sofar",
    "model": "Sofar 20KW 3-Phase Hybrid Inverter",
    "type": "Three Phase Hybrid Inverter",
    "capacity": "20.0 kW (3-Phase)",
    "unitPriceMin": 690000,
    "unitPriceMax": 690000,
    "trend": "new",
    "trendPercent": "Rs 690,000",
    "efficiency": "98.5%",
    "warranty": "5 Years Official Warranty",
    "badge": "Sofar 3P Hybrid",
    "description": "Sofar 20kW heavy-duty 3-phase commercial hybrid inverter with parallel capability and smart grid compliance.",
    "popular": true
  },

  // ---------------- PAWA HYBRID INVERTERS ----------------
  {
    "id": "inv-pawa-4kw-pro-pv5600",
    "category": "inverter",
    "brand": "PAWA",
    "model": "PAWA 4KW PRO PV5600 Hybrid Inverter",
    "type": "Single Phase PRO Hybrid Inverter",
    "capacity": "4.0 kW (PV5600)",
    "unitPriceMin": 102000,
    "unitPriceMax": 102000,
    "trend": "new",
    "trendPercent": "Rs 102,000",
    "efficiency": "97.2%",
    "warranty": "Official Warranty",
    "badge": "PAWA PRO PV5600",
    "description": "PAWA 4KW PRO PV5600 compact single-phase hybrid solar inverter offering 5600W PV support at an economical Rs 102,000 rate.",
    "popular": true
  },

  {
    "id": "inv-solis-s6-6kw",
    "category": "inverter",
    "brand": "Solis",
    "model": "Solis S6-EH1P6K-L-PRO (6kW Hybrid 48V)",
    "type": "Single Phase Hybrid (IP66)",
    "capacity": "6.0 kW",
    "unitPriceMin": 224000,
    "unitPriceMax": 254000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "97.5%",
    "warranty": "5 Years Warranty",
    "badge": "IP66 Rated",
    "description": "Solis next-generation S6 series with 16A DC input per string, 10-second 200% surge overload capability.",
    "popular": true
  },
  {
    "id": "inv-sungrow-10kw",
    "category": "inverter",
    "brand": "Sungrow",
    "model": "Sungrow SG10RT (10kW Three Phase)",
    "type": "On-Grid Multi-MPPT",
    "capacity": "10.0 kW",
    "unitPriceMin": 187000,
    "unitPriceMax": 212000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "98.5%",
    "warranty": "5 Years Warranty",
    "badge": "Global Leader",
    "description": "World leading inverter manufacturer with built-in PID recovery and rapid shutdown support.",
    "popular": false
  },
  // ---------------- ASW & XEROX G4 ON-GRID SOLAR INVERTERS ----------------
  {
    "id": "inv-asw-5000-t-pv7-5kw",
    "category": "inverter",
    "brand": "ASW",
    "model": "ASW 5000-T PV7.5kW",
    "type": "On-Grid Solar Inverter",
    "capacity": "5.0 kW (PV 7.5kW)",
    "unitPriceMin": 120000,
    "unitPriceMax": 120000,
    "trend": "new",
    "trendPercent": "Rs 120,000",
    "efficiency": "98.3%",
    "warranty": "5 Years Official Warranty",
    "badge": "On-Grid 5kW",
    "description": "ASW 5000-T On-Grid Solar Inverter supporting up to 7.5kW PV input with high conversion efficiency and net-metering compatibility.",
    "popular": true
  },
  {
    "id": "inv-asw-6000-t-pv9kw",
    "category": "inverter",
    "brand": "ASW",
    "model": "ASW 6000-T PV9kW",
    "type": "On-Grid Solar Inverter",
    "capacity": "6.0 kW (PV 9kW)",
    "unitPriceMin": 125000,
    "unitPriceMax": 125000,
    "trend": "new",
    "trendPercent": "Rs 125,000",
    "efficiency": "98.4%",
    "warranty": "5 Years Official Warranty",
    "badge": "On-Grid 6kW",
    "description": "ASW 6000-T On-Grid Solar Inverter with 9kW PV oversizing capacity for residential net-metering setups.",
    "popular": true
  },
  {
    "id": "inv-asw-8k-lt-g2-pv12kw",
    "category": "inverter",
    "brand": "ASW",
    "model": "ASW 8K-LT-G2 PV12kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "8.0 kW (PV 12kW)",
    "unitPriceMin": 130000,
    "unitPriceMax": 130000,
    "trend": "new",
    "trendPercent": "Rs 130,000",
    "efficiency": "98.5%",
    "warranty": "5 Years Official Warranty",
    "badge": "On-Grid 8kW",
    "description": "ASW 8K-LT-G2 three-phase on-grid inverter supporting 12kW PV array for efficient home and commercial grid export.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-10kw-pv15kw",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 10kW PV15kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "10.0 kW (PV 15kW)",
    "unitPriceMin": 150000,
    "unitPriceMax": 150000,
    "trend": "hot",
    "trendPercent": "Rs 150,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 On-Grid 10kW",
    "description": "XEROX G4 10kW three-phase on-grid solar inverter with 15kW PV input capacity, ideal for 1 Kanal net-metering homes.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-pro-10-2-pv17kw",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 10.2 PV17kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "10.2 kW (PV 17kW)",
    "unitPriceMin": 169000,
    "unitPriceMax": 169000,
    "trend": "hot",
    "trendPercent": "Rs 169,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 10.2kW",
    "description": "XEROX G4 Pro 10.2kW on-grid inverter supporting up to 17kW PV oversizing for maximum daily unit generation.",
    "popular": true
  },
  {
    "id": "inv-asw-12k-lt-g2-pv18kw",
    "category": "inverter",
    "brand": "ASW",
    "model": "ASW 12K-LT-G2 PV18kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "12.0 kW (PV 18kW)",
    "unitPriceMin": 178000,
    "unitPriceMax": 178000,
    "trend": "new",
    "trendPercent": "Rs 178,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "On-Grid 12kW",
    "description": "ASW 12K-LT-G2 12kW three-phase on-grid inverter with 18kW PV array capacity and dual MPPT tracking.",
    "popular": true
  },
  {
    "id": "inv-asw-13k-lt-g2-pv19-5kw",
    "category": "inverter",
    "brand": "ASW",
    "model": "ASW 13K-LT-G2 PV19.5kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "13.0 kW (PV 19.5kW)",
    "unitPriceMin": 188000,
    "unitPriceMax": 188000,
    "trend": "new",
    "trendPercent": "Rs 188,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "On-Grid 13kW",
    "description": "ASW 13K-LT-G2 13kW three-phase on-grid solar inverter supporting 19.5kW PV input for larger villas and offices.",
    "popular": false
  },
  {
    "id": "inv-xerox-g4-pro-15-2-pv23kw",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 15.2 PV23kW",
    "type": "Three-Phase On-Grid Solar Inverter",
    "capacity": "15.2 kW (PV 23kW)",
    "unitPriceMin": 200000,
    "unitPriceMax": 200000,
    "trend": "hot",
    "trendPercent": "Rs 200,000",
    "efficiency": "98.6%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 15.2kW",
    "description": "XEROX G4 Pro 15.2kW on-grid inverter with 23kW PV input capacity for commercial and large residential net metering.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-pro-20-2-pv30kw",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 20.2 PV30kW",
    "type": "Commercial On-Grid Solar Inverter",
    "capacity": "20.2 kW (PV 30kW)",
    "unitPriceMin": 250000,
    "unitPriceMax": 250000,
    "trend": "hot",
    "trendPercent": "Rs 250,000",
    "efficiency": "98.7%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 20.2kW",
    "description": "XEROX G4 Pro 20.2kW commercial three-phase on-grid inverter supporting up to 30kW PV input.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-pro-25-2-pv38kw",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 25.2 PV38kW",
    "type": "Commercial On-Grid Solar Inverter",
    "capacity": "25.2 kW (PV 38kW)",
    "unitPriceMin": 280000,
    "unitPriceMax": 280000,
    "trend": "new",
    "trendPercent": "Rs 280,000",
    "efficiency": "98.7%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 25.2kW",
    "description": "XEROX G4 Pro 25.2kW commercial on-grid inverter with 38kW PV capacity for plazas and commercial buildings.",
    "popular": false
  },
  {
    "id": "inv-xerox-g4-pro-30k-45kpv",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 30k/45kpV",
    "type": "Commercial On-Grid Solar Inverter",
    "capacity": "30.0 kW (PV 45kW)",
    "unitPriceMin": 325000,
    "unitPriceMax": 325000,
    "trend": "hot",
    "trendPercent": "Rs 325,000",
    "efficiency": "98.7%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 30kW",
    "description": "XEROX G4 Pro 30kW three-phase commercial on-grid inverter supporting 45kW PV array with multi-MPPT tracking.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-pro-45k-60kpv",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 45k/60kpV",
    "type": "Industrial On-Grid Solar Inverter",
    "capacity": "45.0 kW (PV 60kW)",
    "unitPriceMin": 415000,
    "unitPriceMax": 415000,
    "trend": "new",
    "trendPercent": "Rs 415,000",
    "efficiency": "98.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 45kW",
    "description": "XEROX G4 Pro 45kW industrial three-phase on-grid solar inverter with 60kW PV input capacity.",
    "popular": false
  },
  {
    "id": "inv-xerox-g4-pro-50k-75kpv",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 50k/75kpV",
    "type": "Industrial On-Grid Solar Inverter",
    "capacity": "50.0 kW (PV 75kW)",
    "unitPriceMin": 430000,
    "unitPriceMax": 430000,
    "trend": "hot",
    "trendPercent": "Rs 430,000",
    "efficiency": "98.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 50kW",
    "description": "XEROX G4 Pro 50kW industrial on-grid inverter supporting 75kW PV input for factories, cold storages, and tube-wells.",
    "popular": true
  },
  {
    "id": "inv-xerox-g4-pro-60k-90kpv",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 60k/90kpV",
    "type": "Industrial On-Grid Solar Inverter",
    "capacity": "60.0 kW (PV 90kW)",
    "unitPriceMin": 465000,
    "unitPriceMax": 465000,
    "trend": "new",
    "trendPercent": "Rs 465,000",
    "efficiency": "98.8%",
    "warranty": "5 Years Official Warranty",
    "badge": "G4 Pro 60kW",
    "description": "XEROX G4 Pro 60kW heavy-duty industrial on-grid solar inverter supporting 90kW PV array.",
    "popular": false
  },
  {
    "id": "inv-xerox-g4-pro-125k-187-5kpv-afci",
    "category": "inverter",
    "brand": "XEROX",
    "model": "XEROX G4 Pro 125k/187.5kpV with AFCI",
    "type": "Heavy Industrial On-Grid Inverter with AFCI",
    "capacity": "125.0 kW (PV 187.5kW)",
    "unitPriceMin": 970000,
    "unitPriceMax": 970000,
    "trend": "hot",
    "trendPercent": "Rs 970,000",
    "efficiency": "99.0%",
    "warranty": "5 Years Official Warranty",
    "badge": "125kW On-Grid + AFCI",
    "description": "XEROX G4 Pro 125kW flagship industrial on-grid solar inverter with 187.5kW PV support and integrated AFCI arc-fault protection.",
    "popular": true
  },
  // ---------------- ITEL LITHIUM BATTERIES ----------------
  {
    "id": "bat-itel-12v-100ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 12V 100Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "12V 100Ah (1.28 kWh)",
    "unitPriceMin": 54000,
    "unitPriceMax": 54000,
    "trend": "stable",
    "trendPercent": "Rs 54,000",
    "efficiency": "6000+ Cycles",
    "warranty": "5-Year Replacement Warranty",
    "badge": "5-Year Replacement",
    "description": "Itel IP-20 LiFePO4 battery pack, 12V 100Ah with built-in smart BMS and 5-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-25v-100ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 25V 100Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "25V 100Ah (2.56 kWh)",
    "unitPriceMin": 114000,
    "unitPriceMax": 114000,
    "trend": "drop",
    "trendPercent": "-1.7%",
    "efficiency": "6000+ Cycles",
    "warranty": "5-Year Replacement Warranty",
    "badge": "25V / 24V Ready",
    "description": "Itel IP-20 25.6V 100Ah lithium battery bank for 24V inverters. Ready stock with 5-Year official replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-25v-200ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 25V 200Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "25V 200Ah (5.12 kWh)",
    "unitPriceMin": 213000,
    "unitPriceMax": 213000,
    "trend": "drop",
    "trendPercent": "-0.9%",
    "efficiency": "6000+ Cycles",
    "warranty": "5-Year Replacement Warranty",
    "badge": "25V 200Ah 5-Yr Repl",
    "description": "Itel IP-20 25V 200Ah (5.12 kWh) lithium battery bank for 24V high-backup inverters. 5-Year official replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-51v-100ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 51V 100Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "51V 100Ah (5.12 kWh)",
    "unitPriceMin": 210000,
    "unitPriceMax": 210000,
    "trend": "stable",
    "trendPercent": "Rs 210,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "5-Year Replacement Warranty",
    "badge": "5.12kWh Best Value",
    "description": "Itel IP-20 51.2V 100Ah 5.12kWh lithium storage with CAN/RS485 communication, 5-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-51v-200ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 51V 200Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "51V 200Ah (10.24 kWh)",
    "unitPriceMin": 415000,
    "unitPriceMax": 415000,
    "trend": "drop",
    "trendPercent": "-1.4%",
    "efficiency": "6000+ Cycles",
    "warranty": "5-Year Replacement Warranty",
    "badge": "10.24kWh High Bank",
    "description": "Itel IP-20 51.2V 200Ah 10.24kWh large capacity battery ready stock for full home/villa backup, 5-Year replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-51v-314ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel IP-20 Lithium Battery 51V 314Ah",
    "type": "Lithium Iron Phosphate (LiFePO4) IP-20",
    "capacity": "51V 314Ah (16.08 kWh)",
    "unitPriceMin": 545000,
    "unitPriceMax": 545000,
    "trend": "drop",
    "trendPercent": "-2.3%",
    "efficiency": "6000+ Cycles",
    "warranty": "5-Year Replacement Warranty",
    "badge": "16kWh Commercial Bank",
    "description": "Itel IP-20 51.2V 314Ah ultra-high capacity lithium bank (16.08 kWh) ready stock with 5-Year official replacement warranty.",
    "popular": true
  },
  {
    "id": "bat-itel-hv-51v-100ah",
    "category": "battery",
    "brand": "Itel",
    "model": "Itel HV Battery (51.2V 100Ah High Voltage)",
    "type": "High Voltage Lithium (LiFePO4) HV Series",
    "capacity": "51.2V 100Ah High Voltage (5.12 kWh)",
    "unitPriceMin": 245000,
    "unitPriceMax": 245000,
    "trend": "new",
    "trendPercent": "High Voltage LiFePO4",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "05 Years Replacement + 05 Years Service Warranty",
    "badge": "HV High Voltage",
    "description": "Itel 51.2V 100Ah High Voltage (HV) battery module engineered for multi-unit high voltage stack integration. 05 Years Replacement + 05 Years Service Warranty.",
    "popular": true
  },

  // ---------------- LITHIUM STORAGE BATTERIES ----------------
  {
    "id": "bat-lithium-ip20-5kw",
    "category": "battery",
    "brand": "Lithium Storage",
    "model": "5KW LITHIUM IP-20 Battery",
    "type": "LiFePO4 Lithium IP-20 Modular",
    "capacity": "5.0 kW / 5.12 kWh (48V 100Ah)",
    "unitPriceMin": 257000,
    "unitPriceMax": 257000,
    "trend": "hot",
    "trendPercent": "Rs 257,000",
    "efficiency": "6000+ Cycles @ 80% DoD",
    "warranty": "5 Years Official Replacement",
    "badge": "5KW Lithium IP-20",
    "description": "5kW / 5.12kWh IP-20 LiFePO4 server rack lithium battery module with intelligent BMS and CAN/RS485 comms.",
    "popular": true
  },
  {
    "id": "bat-lithium-ip65-16kw",
    "category": "battery",
    "brand": "Lithium Storage",
    "model": "16KW LITHIUM IP-65 Battery",
    "type": "Heavy Duty Outdoor IP-65 LiFePO4",
    "capacity": "16.0 kW High Capacity Outdoor",
    "unitPriceMin": 720000,
    "unitPriceMax": 720000,
    "trend": "hot",
    "trendPercent": "Rs 720,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "5 Years Official Replacement",
    "badge": "16KW Lithium IP-65",
    "description": "16kW massive capacity outdoor IP-65 rated lithium energy storage system engineered for commercial and high-end residential setups.",
    "popular": true
  },

  // ---------------- GROWATT LITHIUM BATTERIES ----------------
  {
    "id": "bat-growatt-5kw",
    "category": "battery",
    "brand": "Growatt",
    "model": "Growatt 05KWh IP20 Lithium Battery (5.12kWh)",
    "type": "Indoor IP20 LiFePO4 Lithium Battery",
    "capacity": "5.0 kW / 5.12 kWh",
    "unitPriceMin": 205000,
    "unitPriceMax": 205000,
    "trend": "down",
    "trendPercent": "-Rs 2,000",
    "efficiency": "6000+ Cycles @ 80% DoD",
    "warranty": "5 Years Official Warranty",
    "badge": "05KWh IP20",
    "description": "Original Growatt 05kWh IP20 LiFePO4 lithium battery with smart BMS and seamless plug-and-play CAN/RS485 inverter sync.",
    "popular": true
  },
  {
    "id": "bat-growatt-16kw",
    "category": "battery",
    "brand": "Growatt",
    "model": "Growatt 16KW IP21 Lithium Battery (16kWh)",
    "type": "IP21 High Capacity LiFePO4 Battery",
    "capacity": "16.0 kW / 16.0 kWh",
    "unitPriceMin": 543000,
    "unitPriceMax": 543000,
    "trend": "down",
    "trendPercent": "-Rs 12,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "5 Years Official Warranty",
    "badge": "16KW IP21",
    "description": "High-capacity Growatt 16kW IP21 LiFePO4 energy storage module built for all-night AC backup and 3-phase hybrid inverters.",
    "popular": true
  },
  {
    "id": "bat-zetara-5kw-ip65",
    "category": "battery",
    "brand": "Zetara",
    "model": "Zetara 5KW IP65 Lithium Battery",
    "type": "Outdoor IP65 LiFePO4 Lithium Battery",
    "capacity": "5.12 kWh (51.2V 100Ah IP65)",
    "unitPriceMin": 230000,
    "unitPriceMax": 230000,
    "trend": "new",
    "trendPercent": "Rs 230,000",
    "efficiency": "6000+ Cycles @ 80% DoD",
    "warranty": "Official Replacement Warranty",
    "badge": "5KW IP65 Outdoor",
    "description": "Zetara 5kW IP65 weatherproof LiFePO4 lithium battery with smart BMS compatibility across leading hybrid inverters.",
    "popular": true
  },

  // ---------------- ZILO ENERGY (MADE IN PAKISTAN) ----------------
  {
    "id": "bat-zilo-nexa-2k5",
    "category": "battery",
    "brand": "Zilo Energy",
    "model": "Zilo Nexa 2.5kW LiFePO4 Battery",
    "type": "Nexa Series LiFePO4 Battery",
    "capacity": "2.5 kW / 2560Wh",
    "unitPriceMin": 135000,
    "unitPriceMax": 135000,
    "trend": "hot",
    "trendPercent": "Rs 135,000",
    "efficiency": "5000+ Cycles",
    "warranty": "Zilo Official Warranty",
    "badge": "Made in Pakistan 🇵🇰",
    "description": "Zilo Energy Nexa 2.5kW LiFePO4 battery — reliable local backup power solution designed and manufactured in Pakistan.",
    "popular": false
  },
  {
    "id": "bat-zilo-nexa-5k-smart",
    "category": "battery",
    "brand": "Zilo Energy",
    "model": "Zilo 5kW Nexa Smart LiFePO4 Battery",
    "type": "Nexa Series Smart LiFePO4",
    "capacity": "5.0 kW / 5120Wh (Smart BMS)",
    "unitPriceMin": 225000,
    "unitPriceMax": 225000,
    "trend": "hot",
    "trendPercent": "Rs 225,000",
    "efficiency": "6000+ Cycles @ 80% DoD",
    "warranty": "Zilo Official Warranty",
    "badge": "5kW Nexa Smart 🇵🇰",
    "description": "Zilo 5kW Nexa Smart LiFePO4 battery with intelligent smart BMS, LCD monitoring, and high temperature endurance. Made in Pakistan.",
    "popular": true
  },
  {
    "id": "bat-zilo-nexa-16k-smart",
    "category": "battery",
    "brand": "Zilo Energy",
    "model": "Zilo 16kW Nexa Smart LiFePO4 Battery",
    "type": "Nexa Series Commercial Smart LiFePO4",
    "capacity": "16.0 kW High Capacity Smart BMS",
    "unitPriceMin": 580000,
    "unitPriceMax": 580000,
    "trend": "hot",
    "trendPercent": "Rs 580,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "Zilo Official Warranty",
    "badge": "16kW Nexa Smart 🇵🇰",
    "description": "Zilo 16kW Nexa Smart high capacity commercial energy storage solution with integrated fire-suppression and cloud telemetry. Made in Pakistan.",
    "popular": true
  },
  {
    "id": "bat-zilo-nexa-cube-12v",
    "category": "battery",
    "brand": "Zilo Energy",
    "model": "Zilo 12V Nexa Cube (12.8V | 100Ah | 1280Wh)",
    "type": "Nexa Cube Series LiFePO4",
    "capacity": "12.8V | 100Ah | 1280Wh",
    "unitPriceMin": 65000,
    "unitPriceMax": 65000,
    "trend": "hot",
    "trendPercent": "Rs 65,000",
    "efficiency": "4000+ Cycles",
    "warranty": "Zilo Official Warranty",
    "badge": "12V 100Ah Cube 🇵🇰",
    "description": "Zilo 12V Cube Series 100Ah (1280Wh) lightweight drop-in lead-acid replacement LiFePO4 battery. Made in Pakistan.",
    "popular": true
  },
  {
    "id": "bat-zilo-nexa-cube-24v",
    "category": "battery",
    "brand": "Zilo Energy",
    "model": "Zilo 24V Nexa Cube (25.6V | 100Ah | 2560Wh)",
    "type": "Nexa Cube Series LiFePO4",
    "capacity": "25.6V | 100Ah | 2560Wh",
    "unitPriceMin": 108000,
    "unitPriceMax": 108000,
    "trend": "hot",
    "trendPercent": "Rs 108,000",
    "efficiency": "4000+ Cycles",
    "warranty": "Zilo Official Warranty",
    "badge": "24V 100Ah Cube 🇵🇰",
    "description": "Zilo 24V Cube Series 100Ah (2560Wh) compact modular LiFePO4 battery pack for 24V solar setups. Made in Pakistan.",
    "popular": true
  },

  // ---------------- JESKO LITHIUM BATTERIES ----------------
  {
    "id": "bat-jesko-5kwh",
    "category": "battery",
    "brand": "JESKO",
    "model": "JESKO 5kWh Lithium Battery",
    "type": "Lithium Iron Phosphate (LiFePO4)",
    "capacity": "5kWh (5.12 kWh)",
    "unitPriceMin": 210000,
    "unitPriceMax": 210000,
    "trend": "new",
    "trendPercent": "Rs 210,000",
    "efficiency": "6000+ Cycles @ 85% DoD",
    "warranty": "Official Replacement Warranty",
    "badge": "JESKO 5kWh",
    "description": "JESKO 5kWh LiFePO4 lithium battery with smart BMS and wide hybrid inverter compatibility at Rs 210,000.",
    "popular": true
  },
  {
    "id": "bat-jesko-10kwh",
    "category": "battery",
    "brand": "JESKO",
    "model": "JESKO 10kWh Lithium Battery",
    "type": "Lithium Iron Phosphate (LiFePO4)",
    "capacity": "10kWh (10.24 kWh)",
    "unitPriceMin": 420000,
    "unitPriceMax": 420000,
    "trend": "new",
    "trendPercent": "Rs 420,000",
    "efficiency": "6000+ Cycles @ 85% DoD",
    "warranty": "Official Replacement Warranty",
    "badge": "JESKO 10kWh",
    "description": "JESKO 10kWh high-capacity LiFePO4 storage battery pack built for overnight AC and whole-home solar backup at Rs 420,000.",
    "popular": true
  },
  {
    "id": "bat-jesko-16kwh",
    "category": "battery",
    "brand": "JESKO",
    "model": "JESKO 16kWh Lithium Battery",
    "type": "Lithium Iron Phosphate (LiFePO4)",
    "capacity": "16kWh (16.0 kWh)",
    "unitPriceMin": 550000,
    "unitPriceMax": 550000,
    "trend": "new",
    "trendPercent": "Rs 550,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "Official Replacement Warranty",
    "badge": "JESKO 16kWh",
    "description": "JESKO 16kWh commercial & residential LiFePO4 lithium battery offering deep cycle backup and rapid charging at Rs 550,000.",
    "popular": true
  },

  // ---------------- NARADA ----------------
  {
    "id": "bat-narada-npfc100",
    "category": "battery",
    "brand": "Narada",
    "model": "Narada NPFC100 (48V 100Ah / 5.12kWh)",
    "type": "Lithium Iron Phosphate (LiFePO4)",
    "capacity": "48V 100Ah (5.12 kWh)",
    "unitPriceMin": 238500,
    "unitPriceMax": 268500,
    "trend": "hot",
    "trendPercent": "High Demand",
    "efficiency": "6000+ Cycles @ 80% DoD",
    "warranty": "5 Years Official Warranty",
    "badge": "Top Lithium Pick",
    "description": "Smart BMS with CAN/RS485 communication for Inverex Nitrox, Knox, Growatt, and Solis inverters. 15+ years design life.",
    "popular": true
  },
  {
    "id": "bat-pylontech-fidus",
    "category": "battery",
    "brand": "Pylontech",
    "model": "Pylontech FIDUS 5.12kWh / US3000C (48V)",
    "type": "LiFePO4 Modular Rack / Wallmount",
    "capacity": "5.12 kWh (48V / 51.2V)",
    "unitPriceMin": 258000,
    "unitPriceMax": 287500,
    "trend": "hot",
    "trendPercent": "High Demand",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "10 Years Manufacturer Warranty",
    "badge": "10-Year Warranty",
    "description": "Tier-1 global energy storage module with high depth of discharge (90%) and seamless modular expansion.",
    "popular": true
  },
  {
    "id": "bat-inverex-lithium-1-2kwh",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 1.2kWh (12V 100Ah) IP20",
    "type": "Lithium-Ion Battery IP20",
    "capacity": "1.2 kWh (12V 100Ah)",
    "unitPriceMin": 69000,
    "unitPriceMax": 69000,
    "trend": "new",
    "trendPercent": "Rs 69,000",
    "efficiency": "6000 Cycles @ 80% DoD",
    "warranty": "Official Inverex Warranty",
    "badge": "Inverex IP20 12V",
    "description": "Inverex 12V 100Ah (1.2kWh) Lithium-Ion IP20 compact drop-in battery for 12V hybrid/UPS solar setups.",
    "popular": true
  },
  {
    "id": "bat-inverex-lithium-2-5kwh",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 2.5kWh (24V 100Ah) IP20",
    "type": "Lithium-Ion Battery IP20",
    "capacity": "2.5 kWh (24V 100Ah)",
    "unitPriceMin": 173000,
    "unitPriceMax": 173000,
    "trend": "new",
    "trendPercent": "Rs 173,000",
    "efficiency": "6000 Cycles @ 80% DoD",
    "warranty": "Official Inverex Warranty",
    "badge": "Inverex IP20 24V",
    "description": "Inverex 24V 100Ah (2.5kWh) Lithium-Ion IP20 battery module built for 24V Veyron and Yukon solar inverters.",
    "popular": false
  },
  {
    "id": "bat-inverex-powerwall-5k",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 5.1kWh (48V 100Ah) IP20",
    "type": "Lithium-Ion Battery IP20",
    "capacity": "48V 100Ah (5.1 kWh)",
    "unitPriceMin": 240000,
    "unitPriceMax": 240000,
    "trend": "hot",
    "trendPercent": "Rs 240,000",
    "efficiency": "6000 Cycles @ 80% DoD",
    "warranty": "Official Inverex Warranty",
    "badge": "IP20 5.1kWh",
    "description": "Inverex 5.1kWh (48V 100Ah) IP20 Lithium-Ion storage engineered to pair seamlessly with Inverex Nitrox and Veyron 48V inverters.",
    "popular": true
  },
  {
    "id": "bat-inverex-lithium-5-3kwh-ip65",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 5.3kWh (48V 100Ah) IP65",
    "type": "Lithium-Ion Battery IP65 Outdoor",
    "capacity": "48V 100Ah (5.3 kWh)",
    "unitPriceMin": 315000,
    "unitPriceMax": 315000,
    "trend": "new",
    "trendPercent": "Rs 315,000",
    "efficiency": "6000 Cycles @ 90% DoD",
    "warranty": "Official Inverex Warranty",
    "badge": "IP65 Weatherproof",
    "description": "Outdoor-rated IP65 Inverex 5.3kWh (48V 100Ah) Lithium-Ion battery with sealed chassis and smart BMS telemetry for Nitrox IP65 inverters.",
    "popular": true
  },
  {
    "id": "bat-inverex-powerwall-11k",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 11.8kWh (48V 230Ah) IP20",
    "type": "Lithium-Ion Battery IP20 Large Bank",
    "capacity": "48V 230Ah (11.8 kWh)",
    "unitPriceMin": 515000,
    "unitPriceMax": 515000,
    "trend": "drop",
    "trendPercent": "-8.7%",
    "efficiency": "6000 Cycles",
    "warranty": "Official Inverex Warranty",
    "badge": "11.8kWh All-Night AC",
    "description": "High capacity Inverex 11.8kWh (48V 230Ah) IP20 Lithium-Ion battery bank capable of running inverter ACs and household loads overnight.",
    "popular": true
  },
  {
    "id": "bat-inverex-lithium-16kwh",
    "category": "battery",
    "brand": "Inverex",
    "model": "Inverex Lithium-Ion 16kWh (48V 320Ah) IP20",
    "type": "Lithium-Ion Battery IP20 Heavy Bank",
    "capacity": "48V 320Ah (16.0 kWh)",
    "unitPriceMin": 690000,
    "unitPriceMax": 690000,
    "trend": "new",
    "trendPercent": "Rs 690,000",
    "efficiency": "6000 Cycles @ 90% DoD",
    "warranty": "Official Inverex Warranty",
    "badge": "16kWh Heavy Bank",
    "description": "Ultra-high capacity Inverex 16kWh (48V 320Ah) IP20 Lithium-Ion energy storage unit for 1–2 Kanal villas and commercial backup.",
    "popular": true
  },
  {
    "id": "bat-dyness-dl-5-0c-pro",
    "category": "battery",
    "brand": "Dyness",
    "model": "Dyness DL 5.0C Pro (51.2V 100Ah)",
    "type": "LiFePO4 Lithium Battery",
    "capacity": "51.2V 100Ah (5.12 kWh)",
    "unitPriceMin": 213000,
    "unitPriceMax": 213000,
    "trend": "stable",
    "trendPercent": "Rs 213,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "10 Years Official Warranty",
    "badge": "Ready Stock",
    "description": "Dyness DL 5.0C Pro 5.12kWh LiFePO4 Lithium Battery ready stock with smart BMS and wide hybrid inverter compatibility.",
    "popular": true
  },
  {
    "id": "bat-dyness-dl-5-0f",
    "category": "battery",
    "brand": "Dyness",
    "model": "Dyness DL 5.0F (51.2V 100Ah)",
    "type": "LiFePO4 Lithium Battery",
    "capacity": "51.2V 100Ah (5.12 kWh)",
    "unitPriceMin": 214000,
    "unitPriceMax": 214000,
    "trend": "stable",
    "trendPercent": "Rs 214,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "10 Years Official Warranty",
    "badge": "Ready Stock",
    "description": "Dyness DL 5.0F 5.12kWh LiFePO4 Lithium Battery ready stock engineered for residential and commercial hybrid inverters.",
    "popular": true
  },
  {
    "id": "bat-dyness-16kwh-ip20-power-brick-sc",
    "category": "battery",
    "brand": "Dyness",
    "model": "Dyness 16-Kwh IP20 Power brick SC",
    "type": "Indoor IP20 Power Brick SC LiFePO4 Battery",
    "capacity": "16.0 kWh (IP20 Power Brick SC)",
    "unitPriceMin": 574000,
    "unitPriceMax": 574000,
    "trend": "new",
    "trendPercent": "Rs 574,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "10 Years Official Warranty",
    "badge": "IP20 Power Brick SC",
    "description": "Dyness 16-KWh IP20 Power Brick SC LiFePO4 lithium battery bank ready stock for heavy residential and commercial backup.",
    "popular": true
  },
  {
    "id": "bat-dyness-16kwh-ip65",
    "category": "battery",
    "brand": "Dyness",
    "model": "Dyness 16-KWh IP65 Lithium Battery",
    "type": "Outdoor IP65 LiFePO4 Battery",
    "capacity": "16.0 kWh (51.2V 314Ah IP65)",
    "unitPriceMin": 585000,
    "unitPriceMax": 585000,
    "trend": "stable",
    "trendPercent": "Rs 585,000",
    "efficiency": "6000+ Cycles @ 90% DoD",
    "warranty": "10 Years Official Warranty",
    "badge": "IP65 • Ready Stock",
    "description": "Dyness 16-KWh IP65 waterproof heavy-duty LiFePO4 lithium battery bank ready stock for all-night villa and commercial backup.",
    "popular": true
  },
  {
    "id": "bat-dyness-a48100",
    "category": "battery",
    "brand": "Dyness",
    "model": "Dyness A48100 / Powerbox F-5.0 (48V 100Ah)",
    "type": "LiFePO4 Lithium Battery",
    "capacity": "48V 100Ah (4.8 - 5.12 kWh)",
    "unitPriceMin": 242000,
    "unitPriceMax": 272000,
    "trend": "drop",
    "trendPercent": "-1.1%",
    "efficiency": "6000 Cycles @ 80% DoD",
    "warranty": "10 Years Warranty",
    "badge": "Certified Safe",
    "description": "Compact modular battery certified to CE, UN38.3, and IEC62619 standards with wide inverter compatibility.",
    "popular": false
  },
  {
    "id": "bat-phoenix-tx2500",
    "category": "battery",
    "brand": "Phoenix",
    "model": "Phoenix TX 2500 Tubular Deep Cycle (230Ah)",
    "type": "Tall Tubular Deep Cycle Lead-Acid",
    "capacity": "12V 230Ah (27 Plates)",
    "unitPriceMin": 51500,
    "unitPriceMax": 55500,
    "trend": "hot",
    "trendPercent": "High Demand",
    "efficiency": "1500+ Cycles @ 50% DoD",
    "warranty": "1 Year Replacement",
    "badge": "Top Tubular Pick",
    "description": "Heavy duty antimony-free tubular battery engineered for long backups during frequent load shedding in Pakistan.",
    "popular": true
  },
  {
    "id": "bat-phoenix-tx1800",
    "category": "battery",
    "brand": "Phoenix",
    "model": "Phoenix TX 1800 Tubular Deep Cycle (185Ah)",
    "type": "Tall Tubular Deep Cycle",
    "capacity": "12V 185Ah (21 Plates)",
    "unitPriceMin": 41500,
    "unitPriceMax": 45000,
    "trend": "hot",
    "trendPercent": "High Demand",
    "efficiency": "1500 Cycles",
    "warranty": "1 Year Replacement",
    "badge": "Best Value Tubular",
    "description": "Standard tubular battery for 3kW - 5kW inverter setups (require 2 to 4 units for 24V/48V systems).",
    "popular": true
  },
  {
    "id": "bat-osaka-pro1800",
    "category": "battery",
    "brand": "Osaka",
    "model": "Osaka Pro 1800 / HT 2000 ProMax Tubular",
    "type": "Deep Cycle Tubular Battery",
    "capacity": "12V 185Ah – 200Ah",
    "unitPriceMin": 45000,
    "unitPriceMax": 49000,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "1400 Cycles",
    "warranty": "1 Year Warranty",
    "badge": "Reliable Tubular",
    "description": "Special alloy composition reduces water topping requirements and provides steady discharge for solar backup.",
    "popular": false
  },
  {
    "id": "bat-ags-sp-tall1200",
    "category": "battery",
    "brand": "AGS",
    "model": "AGS SP Tall 1200 / GX 165 (120Ah - 150Ah)",
    "type": "Deep Cycle Solar Battery",
    "capacity": "12V 120Ah – 150Ah",
    "unitPriceMin": 31500,
    "unitPriceMax": 38500,
    "trend": "drop",
    "trendPercent": "-0.7%",
    "efficiency": "1200 Cycles",
    "warranty": "1 Year Warranty",
    "badge": "Budget Deep Cycle",
    "description": "Trusted Pakistani brand with proven durability under high temperatures and varied power quality.",
    "popular": false
  },
  {
    "id": "bat-daewoo-dib200",
    "category": "battery",
    "brand": "Daewoo",
    "model": "Daewoo DIB-200 / DIB-225 Deep Cycle",
    "type": "Maintenance-Free Deep Cycle Tubular",
    "capacity": "12V 175Ah – 200Ah",
    "unitPriceMin": 47000,
    "unitPriceMax": 54500,
    "trend": "stable",
    "trendPercent": "Stable",
    "efficiency": "1400 Cycles",
    "warranty": "1 Year Warranty",
    "badge": "Low Maintenance",
    "description": "Special separator technology ensuring high cranking and deep discharge resilience for home UPS & solar.",
    "popular": false
  },
  {
    "id": "bat-narada-gel-200",
    "category": "battery",
    "brand": "Narada",
    "model": "Narada AcmeG / Polymer Gel 200Ah (12V)",
    "type": "VRLA Sealed Polymer Gel",
    "capacity": "12V 200Ah",
    "unitPriceMin": 75500,
    "unitPriceMax": 84000,
    "trend": "drop",
    "trendPercent": "-0.9%",
    "efficiency": "2000 Cycles @ 50% DoD",
    "warranty": "2 Years Warranty",
    "badge": "Sealed Gel Zero Fumes",
    "description": "Completely sealed gel battery with no acid fumes, ideal for indoor placement without electrolyte maintenance.",
    "popular": false
  },

  // ---------------- COMPLETE TURNKEY SOLAR SYSTEMS ----------------
  {
    "id": "sys-3kw-hybrid",
    "category": "complete_system",
    "brand": "Turnkey Packages",
    "model": "3.2kW Hybrid Residential Package",
    "type": "Complete Net-Metering / Backup System",
    "capacity": "3.2 kW (5-7 Units/Day)",
    "unitPriceMin": 395000,
    "unitPriceMax": 435000,
    "trend": "stable",
    "trendPercent": "High Demand",
    "efficiency": "97.5%",
    "warranty": "5 Yrs Inverter / 12 Yrs Panels",
    "badge": "3-5 Marla Home",
    "description": "Complete setup: 6x Tier-1 585W Bifacial panels, 3.2kW Hybrid Inverter, 2x Tubular Batteries, L2 GI structure, DC wires, installation.",
    "popular": true
  },
  {
    "id": "sys-5kw-hybrid",
    "category": "complete_system",
    "brand": "Turnkey Packages",
    "model": "5kW / 6kW Hybrid Home System",
    "type": "Net-Metering + Battery Backup Package",
    "capacity": "6.0 kW (22-26 Units/Day)",
    "unitPriceMin": 790000,
    "unitPriceMax": 920000,
    "trend": "hot",
    "trendPercent": "Best Seller",
    "efficiency": "98.0%",
    "warranty": "5 Yrs Inverter / 25 Yrs Panels",
    "badge": "5-10 Marla Home",
    "description": "Includes 9-10x 585W TOPCon panels, 6kW Hybrid IP65 Inverter (Nitrox/Knox), optional 5.12kWh Lithium Wallmount, GI structure, and wiring.",
    "popular": true
  },
  {
    "id": "sys-10kw-ongrid",
    "category": "complete_system",
    "brand": "Turnkey Packages",
    "model": "10kW Three-Phase On-Grid System",
    "type": "WAPDA / IESCO Net-Metering System",
    "capacity": "10.0 kW (40-48 Units/Day)",
    "unitPriceMin": 1080000,
    "unitPriceMax": 1220000,
    "trend": "hot",
    "trendPercent": "Zero Bill Target",
    "efficiency": "98.6%",
    "warranty": "10 Yrs Inverter / 25 Yrs Panels",
    "badge": "1 Kanal Home",
    "description": "16-17x 625W/585W panels, 10kW 3-Phase On-Grid Inverter, complete WAPDA green net-metering processing, elevated L3 frame, and protection DB.",
    "popular": true
  },
  {
    "id": "sys-15kw-commercial",
    "category": "complete_system",
    "brand": "Turnkey Packages",
    "model": "15kW Three-Phase Commercial Setup",
    "type": "Industrial & Large Villa Net-Metering",
    "capacity": "15.0 kW (60-72 Units/Day)",
    "unitPriceMin": 1550000,
    "unitPriceMax": 1720000,
    "trend": "stable",
    "trendPercent": "Heavy Saving",
    "efficiency": "98.5%",
    "warranty": "10 Yrs Inverter / 30 Yrs Panels",
    "badge": "Commercial / 2 Kanal",
    "description": "24x 645W/625W Tier-1 panels, 15kW 3-Phase Inverter, bi-directional net-meter, industrial GI structure, and complete commissioning.",
    "popular": false
  },
  {
    "id": "sys-20kw-commercial",
    "category": "complete_system",
    "brand": "Turnkey Packages",
    "model": "20kW Three-Phase Industrial System",
    "type": "Commercial Factory & Plaza Package",
    "capacity": "20.0 kW (80-95 Units/Day)",
    "unitPriceMin": 1980000,
    "unitPriceMax": 2250000,
    "trend": "stable",
    "trendPercent": "High ROI",
    "efficiency": "98.7%",
    "warranty": "10 Yrs Inverter / 30 Yrs Panels",
    "badge": "Plazas & Factories",
    "description": "32x 645W/715W panels, 20kW Three-Phase On-Grid Inverter, full balance of system, and turn-key net metering liaison.",
    "popular": true
  },
  {
    "id": "sys-zapher-30kw-20kwh",
    "category": "complete_system",
    "brand": "Knox Zapher",
    "model": "System-1: Zapher 30kW HV + 20kWh (1C)",
    "type": "1C Complete System (Zapher HV + Battery)",
    "capacity": "30kW HV Inverter + 20kWh 1C Battery",
    "unitPriceMin": 2140320,
    "unitPriceMax": 2140320,
    "trend": "new",
    "trendPercent": "Rs 2,140,320",
    "efficiency": "98.6% HV System",
    "warranty": "5-Yr Inverter / HV Battery Warranty",
    "badge": "1C HV System-1",
    "description": "1C Complete System-1 combining Zapher 30kW 3-Phase HV Inverter with 20kWh High Voltage 1C Lithium Battery Pack.",
    "popular": true
  },
  {
    "id": "sys-zapher-30kw-30kwh",
    "category": "complete_system",
    "brand": "Knox Zapher",
    "model": "System-2: Zapher 30kW HV + 30kWh (1C)",
    "type": "1C Complete System (Zapher HV + Battery)",
    "capacity": "30kW HV Inverter + 30kWh 1C Battery",
    "unitPriceMin": 2710700,
    "unitPriceMax": 2710700,
    "trend": "new",
    "trendPercent": "Rs 2,710,700",
    "efficiency": "98.6% HV System",
    "warranty": "5-Yr Inverter / HV Battery Warranty",
    "badge": "1C HV System-2",
    "description": "1C Complete System-2 combining Zapher 30kW 3-Phase HV Inverter with 30kWh High Voltage 1C Lithium Battery Pack.",
    "popular": true
  },
  {
    "id": "sys-zapher-50kw-50kwh",
    "category": "complete_system",
    "brand": "Knox Zapher",
    "model": "System-3: Zapher 50kW HV + 50kWh (1C)",
    "type": "1C Complete System (Zapher HV + Battery)",
    "capacity": "50kW HV Inverter + 50kWh 1C Battery",
    "unitPriceMin": 3950500,
    "unitPriceMax": 3950500,
    "trend": "new",
    "trendPercent": "Rs 3,950,500",
    "efficiency": "98.8% HV System",
    "warranty": "5-Yr Inverter / HV Battery Warranty",
    "badge": "1C HV System-3",
    "description": "1C Complete System-3 combining Zapher 50kW 3-Phase HV Inverter with 50kWh High Voltage 1C Lithium Battery Pack.",
    "popular": true
  },
  {
    "id": "sys-zapher-50kw-60kwh",
    "category": "complete_system",
    "brand": "Knox Zapher",
    "model": "System-4: Zapher 50kW HV + 60kWh (1C)",
    "type": "1C Complete System (Zapher HV + Battery)",
    "capacity": "50kW HV Inverter + 60kWh 1C Battery",
    "unitPriceMin": 4125600,
    "unitPriceMax": 4125600,
    "trend": "new",
    "trendPercent": "Rs 4,125,600",
    "efficiency": "98.8% HV System",
    "warranty": "5-Yr Inverter / HV Battery Warranty",
    "badge": "1C HV System-4",
    "description": "1C Complete System-4 combining Zapher 50kW 3-Phase HV Inverter with 60kWh High Voltage 1C Lithium Battery Pack.",
    "popular": false
  },

  // ---------------- STRUCTURE & ELECTRICAL ACCESSORIES ----------------
  {
    "id": "acc-l2-structure",
    "category": "structure_accessories",
    "brand": "Mounting",
    "model": "14-Gauge L2 / L3 GI Solar Mounting Frame (L2 700W & L3)",
    "type": "14 Gauge Hot-Dip GI Structure (L2 Rs 4,000 • L2 700W Rs 5,500 • L3 Rs 7,000)",
    "capacity": "2-3 Panels (Up to 720W)",
    "unitPriceMin": 4000,
    "unitPriceMax": 7000,
    "trend": "stable",
    "trendPercent": "Rs 4,000 – 7,000",
    "efficiency": "14-Gauge GI",
    "warranty": "10 Years Anti-Rust",
    "badge": "14-Gauge L2 & L3",
    "description": "Heavy-duty 14-gauge galvanized mounting frames: Standard L2 (Rs 4,000), 700W L2 Heavy Frame (Rs 5,500), and L3 3-panel frame (Rs 7,000).",
    "popular": true
  },
  {
    "id": "acc-steel-channels-girder",
    "category": "structure_accessories",
    "brand": "Elevated Steel",
    "model": "Mughal Girder (Rs 435/ft), C-Channels (14/16 SWG) & Square Pipe",
    "type": "C-Channel 11.5–15.5FT (Rs 2,300–3,800) • Pipe 1.5\"x1.5\" (Rs 2,300–2,900)",
    "capacity": "14 & 16 SWG Steel",
    "unitPriceMin": 435,
    "unitPriceMax": 3800,
    "trend": "stable",
    "trendPercent": "Girder Rs 435/ft",
    "efficiency": "14–18 SWG",
    "warranty": "Elevated Roof Spec",
    "badge": "Mughal Girder & C-Channel",
    "description": "Elevated structure fabrication steel: Mughal Girder Rs 435/ft, C-Channel 16 SWG (11.5ft Rs 2,300 / 15.5ft Rs 2,800), 14 SWG (11.5ft Rs 2,800 / 15.5ft Rs 3,800), Square Pipe 1.5\"x1.5\" (18 SWG Rs 2,300 / 16 SWG Rs 2,900), and Base/Top Plates (Rs 300–500).",
    "popular": true
  },
  {
    "id": "acc-clamps-rawlbolts-kit",
    "category": "structure_accessories",
    "brand": "Clamps & Fasteners",
    "model": "Mid/End Clamps (75mm U-Bolt), Rawlbolts M10/M12 & Cutting Discs",
    "type": "End Clamp Rs 140 • Mid Clamp Rs 170 • 75mm U-Bolt Rs 230 • Rawlbolts Rs 65–100",
    "capacity": "Hardware & Consumables",
    "unitPriceMin": 23,
    "unitPriceMax": 3400,
    "trend": "stable",
    "trendPercent": "Ready Trade Rates",
    "efficiency": "M10 / M12 Spec",
    "warranty": "Zinc & Aluminum",
    "badge": "Complete Hardware",
    "description": "Complete solar installation hardware: Nut+Bolt Sets (Rs 23), Rawlbolts M10/M12 & Power Anchors (Rs 65–100), End/Mid Clamps & 75mm U-Bolt Clamps (Rs 140–230), Cutting Disks 4\"–14\" (Rs 70–600), Welding Electrodes (Rs 1,100), Magic Epoxy (Rs 1,700), and Enamel Paint (Qtr Rs 800 / Gallon Rs 3,400).",
    "popular": false
  },
  {
    "id": "acc-earthing-lightning",
    "category": "structure_accessories",
    "brand": "Earthing & Safety",
    "model": "Lightning Arrestor (Rs 4,200) & 4ft Copper Earthing Rod (Rs 5,200)",
    "type": "Pure Copper 4ft Earthing Rod + Lightning Protection + Clamp (Rs 200)",
    "capacity": "4ft Copper Rod",
    "unitPriceMin": 4200,
    "unitPriceMax": 5200,
    "trend": "stable",
    "trendPercent": "Safety Mandatory",
    "efficiency": "Pure Copper",
    "warranty": "Verified Safety",
    "badge": "Earthing & Lightning",
    "description": "Essential solar safety hardware: Lightning Arrestor at Rs 4,200, 4ft Pure Copper Earthing Rod at Rs 5,200, and Heavy Clamp at Rs 200.",
    "popular": true
  },
  {
    "id": "acc-solar-cable-6mm",
    "category": "structure_accessories",
    "brand": "Cables & Wiring",
    "model": "6mm² / 4mm² Pure Copper DC Solar Cable (Per Meter)",
    "type": "Tinned Copper XLPE Double Insulated UV Proof",
    "capacity": "1500V DC Rating",
    "unitPriceMin": 320,
    "unitPriceMax": 420,
    "trend": "stable",
    "trendPercent": "Pure Copper",
    "efficiency": "99.99% Conductivity",
    "warranty": "25 Years UV Rating",
    "badge": "1500V DC Rated",
    "description": "TUV certified flexible tinned copper solar DC cable, flame retardant and weather-resistant for outdoor rooftop conditions.",
    "popular": true
  },
  {
    "id": "acc-protection-box",
    "category": "structure_accessories",
    "brand": "Protection DB",
    "model": "AC/DC Solar Distribution Box with SPD",
    "type": "IP65 Waterproof DB with Suntree/FEEO Breakers",
    "capacity": "Single & Three Phase",
    "unitPriceMin": 18500,
    "unitPriceMax": 32000,
    "trend": "hot",
    "trendPercent": "Safety Mandatory",
    "efficiency": "Class II Surge (40kA)",
    "warranty": "2 Years Replacement",
    "badge": "Surge Protected",
    "description": "Pre-wired distribution box containing DC circuit breakers, 1000V DC SPD lightning arrestors, and AC MCB for complete equipment safety.",
    "popular": true
  },
  {
    "id": "acc-green-meter",
    "category": "structure_accessories",
    "brand": "Net Metering",
    "model": "Three-Phase Bi-Directional Green Meter",
    "type": "WAPDA / DISCO Approved (MicroTech / Vertex)",
    "capacity": "3-Phase 10kW - 30kW",
    "unitPriceMin": 78000,
    "unitPriceMax": 95000,
    "trend": "stable",
    "trendPercent": "DISCO Approved",
    "efficiency": "Class 1.0 Accuracy",
    "warranty": "Tested & Calibrated",
    "badge": "WAPDA / IESCO Spec",
    "description": "Official 3-phase bidirectional energy meter with GSM/GPRS automated meter reading modem for DISCO net-metering grid connection.",
    "popular": false
  },

  // ---------------- ESS / ENERGY STORAGE SYSTEMS ----------------
  {
    "id": "ess-inverex-bess-125kw-256kwh",
    "category": "ess",
    "brand": "Inverex",
    "model": "Inverex BESS 125kW with 256kWh Battery",
    "type": "Industrial Commercial BESS Container / Cabinet",
    "capacity": "125kW Inverter + 256kWh Battery",
    "unitPriceMin": 13655000,
    "unitPriceMax": 13655000,
    "trend": "new",
    "trendPercent": "Rs 13.655M",
    "efficiency": "98.5% Integrated PCS",
    "warranty": "Official Inverex Commercial Warranty",
    "badge": "125kW / 256kWh BESS",
    "description": "Industrial-grade Inverex Battery Energy Storage System (BESS) pairing 125kW PCS inverter with 256kWh commercial lithium battery storage for factories and plazas.",
    "popular": false
  },
  {
    "id": "ess-itel-powertank-500w",
    "category": "ess",
    "brand": "Itel",
    "model": "Itel Power Tank 500W / 1KWh",
    "type": "Portable Solar Power Station & ESS",
    "capacity": "500W Inverter / 1kWh LiFePO4 Storage",
    "unitPriceMin": 66000,
    "unitPriceMax": 66000,
    "trend": "stable",
    "trendPercent": "Rs 66,000",
    "efficiency": "Pure Sine Wave AC Output",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Portable Power Tank",
    "description": "Plug-and-play portable ESS energy storage unit with built-in 500W pure sine wave inverter and 1000Wh lithium battery. Ideal for load-shedding, camping, and home emergency backup.",
    "popular": true
  },
  {
    "id": "ess-itel-power-rover",
    "category": "ess",
    "brand": "Itel",
    "model": "Itel Power Rover",
    "type": "Portable Solar Power Rover ESS",
    "capacity": "Portable Energy Storage",
    "unitPriceMin": 68000,
    "unitPriceMax": 68000,
    "trend": "new",
    "trendPercent": "Rs 68,000",
    "efficiency": "Pure Sine Wave AC Output",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Power Rover ESS",
    "description": "Itel Power Rover compact portable energy storage station engineered for home emergency, router/fan/laptop backup, and outdoor use.",
    "popular": true
  },
  {
    "id": "ess-itel-powertank-1000",
    "category": "ess",
    "brand": "Itel",
    "model": "Itel Power Tank 1000",
    "type": "High Capacity Portable Power Station ESS",
    "capacity": "1000W Portable ESS",
    "unitPriceMin": 124000,
    "unitPriceMax": 124000,
    "trend": "new",
    "trendPercent": "Rs 124,000",
    "efficiency": "Pure Sine Wave AC Output",
    "warranty": "3-Year Replacement Warranty",
    "badge": "Power Tank 1000",
    "description": "Itel Power Tank 1000 heavy-duty portable solar ESS station delivering 1000W pure sine wave backup power with built-in LiFePO4 battery.",
    "popular": true
  },
  {
    "id": "ess-itel-3-6kw-8kwh",
    "category": "ess",
    "brand": "Itel",
    "model": "Itel 3.6KW + 8KWh ESS All-in-One",
    "type": "All-in-One Home Energy Storage Cabinet",
    "capacity": "3.6kW Inverter + 8kWh Storage",
    "unitPriceMin": 325000,
    "unitPriceMax": 325000,
    "trend": "new",
    "trendPercent": "Call for Rate",
    "efficiency": "Integrated Hybrid ESS",
    "warranty": "5-Year Replacement Warranty",
    "badge": "All-in-One Cabinet",
    "description": "Integrated complete energy storage system combining 3.6kW hybrid inverter and 8kWh lithium battery in an aesthetic single cabinet. Zero wiring mess.",
    "popular": false
  },
  {
    "id": "ess-itel-bmu",
    "category": "ess",
    "brand": "Itel",
    "model": "Itel Battery Management Unit - BMU",
    "type": "High Voltage Master Control & BMS",
    "capacity": "HV Battery Management System",
    "unitPriceMin": 230000,
    "unitPriceMax": 230000,
    "trend": "new",
    "trendPercent": "Official Rate",
    "efficiency": "CAN/RS485 Dual Bus",
    "warranty": "05 Years Replacement + 05 Years Service Warranty",
    "badge": "HV Master Unit",
    "description": "Itel Battery Management Unit (BMU) master control controller for HV battery series clustering, safety isolation, and synchronized communication with 3-phase hybrid inverters.",
    "popular": true
  },
  {
    "id": "ess-solis-6kw-5kw-combo",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 6kw Hybrid IP65 + 5kw Battery IP66",
    "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal",
    "capacity": "6kW Hybrid IP65 + 5kW Battery IP66",
    "unitPriceMin": 425000,
    "unitPriceMax": 425000,
    "trend": "new",
    "trendPercent": "Rs 425,000",
    "efficiency": "IP65 Inverter + IP66 Battery",
    "warranty": "Official Solis + Battery Warranty",
    "badge": "Battery Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal pairing Solis 6kW IP65 Hybrid Inverter with 5kW IP66 Lithium Battery for reliable home backup.",
    "popular": true
  },
  {
    "id": "ess-solis-8kw-5kw-combo",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 8kw Hybrid IP65 + 5kw Battery IP66",
    "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal",
    "capacity": "8kW Hybrid IP65 + 5kW Battery IP66",
    "unitPriceMin": 525000,
    "unitPriceMax": 525000,
    "trend": "new",
    "trendPercent": "Rs 525,000",
    "efficiency": "IP65 Inverter + IP66 Battery",
    "warranty": "Official Solis + Battery Warranty",
    "badge": "Battery Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal pairing Solis 8kW IP65 Hybrid Inverter with 5kW IP66 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-10kw-5kw-combo",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 10kw Hybrid IP65 + 5kw Battery IP66",
    "type": "N-Tech Hybrid Inverter + Lithium Battery Combo Deal",
    "capacity": "10kW Hybrid IP65 + 5kW Battery IP66",
    "unitPriceMin": 585000,
    "unitPriceMax": 585000,
    "trend": "new",
    "trendPercent": "Rs 585,000",
    "efficiency": "IP65 Inverter + IP66 Battery",
    "warranty": "Official Solis + Battery Warranty",
    "badge": "Battery Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal pairing Solis 10kW IP65 Hybrid Inverter with 5kW IP66 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-6kw-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 6kw Hybrid IP65 + Pylontech 16kw Battery IP65",
    "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal",
    "capacity": "6kW Hybrid IP65 + Pylontech 16kW IP65",
    "unitPriceMin": 785000,
    "unitPriceMax": 785000,
    "trend": "new",
    "trendPercent": "Rs 785,000",
    "efficiency": "IP65 Outdoor Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "Pylontech Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal combining Solis 6kW IP65 Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-8kw-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 8kw Hybrid IP65 + Pylontech 16kw Battery IP65",
    "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal",
    "capacity": "8kW Hybrid IP65 + Pylontech 16kW IP65",
    "unitPriceMin": 890000,
    "unitPriceMax": 890000,
    "trend": "new",
    "trendPercent": "Rs 890,000",
    "efficiency": "IP65 Outdoor Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "Pylontech Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal combining Solis 8kW IP65 Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-10kw-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 10kw Hybrid IP65 + Pylontech 16kw Battery IP65",
    "type": "N-Tech Hybrid Inverter + Pylontech Lithium Combo Deal",
    "capacity": "10kW Hybrid IP65 + Pylontech 16kW IP65",
    "unitPriceMin": 950000,
    "unitPriceMax": 950000,
    "trend": "new",
    "trendPercent": "Rs 950,000",
    "efficiency": "IP65 Outdoor Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "Pylontech Combo Deal",
    "description": "N-Tech Power Solutions Battery Combo Deal combining Solis 10kW IP65 Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-12kw-3p-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 12kw LV 3P IP65 + Pylontech 16kw Battery IP65",
    "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal",
    "capacity": "12kW LV 3P IP65 + Pylontech 16kW IP65",
    "unitPriceMin": 1075000,
    "unitPriceMax": 1075000,
    "trend": "new",
    "trendPercent": "Rs 1,075,000",
    "efficiency": "3-Phase LV IP65 Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "3P Pylontech Combo",
    "description": "N-Tech Power Solutions 3-Phase Battery Combo Deal pairing Solis 12kW LV 3P IP65 Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-15kw-3p-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 15kw LV 3P + Pylontech 16kw Battery IP65",
    "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal",
    "capacity": "15kW LV 3P + Pylontech 16kW IP65",
    "unitPriceMin": 1185000,
    "unitPriceMax": 1185000,
    "trend": "new",
    "trendPercent": "Rs 1,185,000",
    "efficiency": "3-Phase LV Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "3P Pylontech Combo",
    "description": "N-Tech Power Solutions 3-Phase Battery Combo Deal pairing Solis 15kW LV 3P Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-solis-18kw-3p-pylontech-16kw",
    "category": "ess",
    "brand": "Solis",
    "model": "Solis 18kw LV 3P IP65 + Pylontech 16kw Battery IP65",
    "type": "N-Tech 3-Phase Hybrid + Pylontech Lithium Combo Deal",
    "capacity": "18kW LV 3P IP65 + Pylontech 16kW IP65",
    "unitPriceMin": 1280000,
    "unitPriceMax": 1280000,
    "trend": "new",
    "trendPercent": "Rs 1,280,000",
    "efficiency": "3-Phase LV IP65 Combo",
    "warranty": "Official Solis + Pylontech Warranty",
    "badge": "3P Pylontech Combo",
    "description": "N-Tech Power Solutions flagship 3-Phase Battery Combo Deal pairing Solis 18kW LV 3P IP65 Hybrid Inverter with Pylontech 16kW IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-6kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 6kW ES Uniq + Soluna Lyra 5kWh",
    "type": "GoodWe x Soluna ES Uniq Combo Deal",
    "capacity": "6kW Hybrid + Soluna Lyra 5kWh",
    "unitPriceMin": 395000,
    "unitPriceMax": 395000,
    "trend": "new",
    "trendPercent": "Rs 395,000",
    "efficiency": "ES Uniq + Soluna Lyra",
    "warranty": "Local Warranty",
    "badge": "GoodWe x Soluna",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 6kW ES Uniq Hybrid Inverter with Soluna Lyra 5kWh Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-8kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 8kW ES Uniq + Soluna Lyra 5kWh",
    "type": "GoodWe x Soluna ES Uniq Combo Deal",
    "capacity": "8kW Hybrid + Soluna Lyra 5kWh",
    "unitPriceMin": 490000,
    "unitPriceMax": 490000,
    "trend": "new",
    "trendPercent": "Rs 490,000",
    "efficiency": "ES Uniq + Soluna Lyra",
    "warranty": "Local Warranty",
    "badge": "GoodWe x Soluna",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 8kW ES Uniq Hybrid Inverter with Soluna Lyra 5kWh Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-10kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 10kW ES Uniq + Soluna Lyra 5kWh",
    "type": "GoodWe x Soluna ES Uniq Combo Deal",
    "capacity": "10kW Hybrid + Soluna Lyra 5kWh",
    "unitPriceMin": 555000,
    "unitPriceMax": 555000,
    "trend": "new",
    "trendPercent": "Rs 555,000",
    "efficiency": "ES Uniq + Soluna Lyra",
    "warranty": "Local Warranty",
    "badge": "GoodWe x Soluna",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 10kW ES Uniq Hybrid Inverter with Soluna Lyra 5kWh Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-12kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ES Uniq + Soluna Lyra 5kWh",
    "type": "GoodWe x Soluna ES Uniq Combo Deal",
    "capacity": "12kW Hybrid + Soluna Lyra 5kWh",
    "unitPriceMin": 585000,
    "unitPriceMax": 585000,
    "trend": "new",
    "trendPercent": "Rs 585,000",
    "efficiency": "ES Uniq + Soluna Lyra",
    "warranty": "Local Warranty",
    "badge": "GoodWe x Soluna",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 12kW ES Uniq Hybrid Inverter with Soluna Lyra 5kWh Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-8kw-16kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 8kW ES Uniq + Soluna 16kWh IP65",
    "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal",
    "capacity": "8kW Hybrid + Soluna 16kWh IP65",
    "unitPriceMin": 880000,
    "unitPriceMax": 880000,
    "trend": "new",
    "trendPercent": "Rs 880,000",
    "efficiency": "ES Uniq + Soluna 16kWh IP65",
    "warranty": "Local Warranty",
    "badge": "Soluna 16kWh IP65",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 8kW ES Uniq Hybrid Inverter with Soluna 16kWh IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-10kw-16kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 10kW ES Uniq + Soluna 16kWh IP65",
    "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal",
    "capacity": "10kW Hybrid + Soluna 16kWh IP65",
    "unitPriceMin": 950000,
    "unitPriceMax": 950000,
    "trend": "new",
    "trendPercent": "Rs 950,000",
    "efficiency": "ES Uniq + Soluna 16kWh IP65",
    "warranty": "Local Warranty",
    "badge": "Soluna 16kWh IP65",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 10kW ES Uniq Hybrid Inverter with Soluna 16kWh IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-12kw-16kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ES Uniq + Soluna 16kWh IP65",
    "type": "GoodWe x Soluna ES Uniq 16kWh Combo Deal",
    "capacity": "12kW Hybrid + Soluna 16kWh IP65",
    "unitPriceMin": 975000,
    "unitPriceMax": 975000,
    "trend": "new",
    "trendPercent": "Rs 975,000",
    "efficiency": "ES Uniq + Soluna 16kWh IP65",
    "warranty": "Local Warranty",
    "badge": "Soluna 16kWh IP65",
    "description": "GoodWe x Soluna Solar Combo Deal pairing GoodWe 12kW ES Uniq Hybrid Inverter with Soluna 16kWh IP65 Lithium Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-12kw-3p-16kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ET LV 3-Phase + Soluna 16kWh IP65",
    "type": "GoodWe x Soluna ET LV 3-Phase Combo Deal",
    "capacity": "12kW ET LV 3P + Soluna 16kWh IP65",
    "unitPriceMin": 1055000,
    "unitPriceMax": 1055000,
    "trend": "new",
    "trendPercent": "Rs 1,055,000",
    "efficiency": "ET LV 3P + Soluna 16kWh IP65",
    "warranty": "Local Warranty",
    "badge": "ET LV 3-Phase",
    "description": "GoodWe x Soluna ET LV Combo Deal pairing GoodWe 12kW ET LV 3-Phase Inverter with Soluna 16kWh IP65 Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-soluna-15kw-3p-16kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 15kW ET LV 3-Phase + Soluna 16kWh IP65",
    "type": "GoodWe x Soluna ET LV 3-Phase Combo Deal",
    "capacity": "15kW ET LV 3P + Soluna 16kWh IP65",
    "unitPriceMin": 1155000,
    "unitPriceMax": 1155000,
    "trend": "new",
    "trendPercent": "Rs 1,155,000",
    "efficiency": "ET LV 3P + Soluna 16kWh IP65",
    "warranty": "Local Warranty",
    "badge": "ET LV 3-Phase",
    "description": "GoodWe x Soluna ET LV Combo Deal pairing GoodWe 15kW ET LV 3-Phase Inverter with Soluna 16kWh IP65 Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-lynx-6kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 6kW ES Uniq 1-Phase + 5kWh Lynx A G3",
    "type": "GoodWe Official 5kWh Battery Combo Deal",
    "capacity": "6kW IP66 + 5kWh Lynx A G3 (IP20)",
    "unitPriceMin": 425000,
    "unitPriceMax": 425000,
    "trend": "new",
    "trendPercent": "Rs 425,000",
    "efficiency": "IP66 Inverter + IP20 Lynx A G3",
    "warranty": "10 Years Replacement Warranty",
    "badge": "10-Yr Replacement",
    "description": "Official GoodWe 5kWh Battery Combo pairing GoodWe 6kW ES Uniq 1-Phase IP66 Inverter with Lynx A G3 (LX A5.0-30) LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-lynx-8kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 8kW ES Uniq 1-Phase + 5kWh Lynx A G3",
    "type": "GoodWe Official 5kWh Battery Combo Deal",
    "capacity": "8kW IP66 + 5kWh Lynx A G3 (IP20)",
    "unitPriceMin": 520000,
    "unitPriceMax": 520000,
    "trend": "new",
    "trendPercent": "Rs 520,000",
    "efficiency": "IP66 Inverter + IP20 Lynx A G3",
    "warranty": "10 Years Replacement Warranty",
    "badge": "10-Yr Replacement",
    "description": "Official GoodWe 5kWh Battery Combo pairing GoodWe 8kW ES Uniq 1-Phase IP66 Inverter with Lynx A G3 (LX A5.0-30) LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-lynx-10kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 10kW ES Uniq 1-Phase + 5kWh Lynx A G3",
    "type": "GoodWe Official 5kWh Battery Combo Deal",
    "capacity": "10kW IP66 + 5kWh Lynx A G3 (IP20)",
    "unitPriceMin": 597000,
    "unitPriceMax": 597000,
    "trend": "new",
    "trendPercent": "Rs 597,000",
    "efficiency": "IP66 Inverter + IP20 Lynx A G3",
    "warranty": "10 Years Replacement Warranty",
    "badge": "10-Yr Replacement",
    "description": "Official GoodWe 5kWh Battery Combo pairing GoodWe 10kW ES Uniq 1-Phase IP66 Inverter with Lynx A G3 (LX A5.0-30) LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-lynx-12kw-5kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ES Uniq 1-Phase + 5kWh Lynx A G3",
    "type": "GoodWe Official 5kWh Battery Combo Deal",
    "capacity": "12kW IP66 + 5kWh Lynx A G3 (IP20)",
    "unitPriceMin": 627000,
    "unitPriceMax": 627000,
    "trend": "new",
    "trendPercent": "Rs 627,000",
    "efficiency": "IP66 Inverter + IP20 Lynx A G3",
    "warranty": "10 Years Replacement Warranty",
    "badge": "10-Yr Replacement",
    "description": "Official GoodWe 5kWh Battery Combo pairing GoodWe 12kW ES Uniq 1-Phase IP66 Inverter with Lynx A G3 (LX A5.0-30) LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-bat-8kw-14kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 8kW ES Uniq 1-Phase + 14.3kWh BAT Series",
    "type": "GoodWe Official 14.3kWh Battery Combo Deal",
    "capacity": "8kW IP66 + 14.3kWh GW14.3-BAT-LV-G10",
    "unitPriceMin": 860000,
    "unitPriceMax": 860000,
    "trend": "new",
    "trendPercent": "Rs 860,000",
    "efficiency": "IP66 Inverter + 14.3kWh LFP",
    "warranty": "10 Years Replacement Warranty",
    "badge": "14.3kWh Combo",
    "description": "Official GoodWe 14.3kWh Battery Combo pairing GoodWe 8kW ES Uniq 1-Phase IP66 Inverter with GW14.3-BAT-LV-G10 LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-bat-10kw-14kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 10kW ES Uniq 1-Phase + 14.3kWh BAT Series",
    "type": "GoodWe Official 14.3kWh Battery Combo Deal",
    "capacity": "10kW IP66 + 14.3kWh GW14.3-BAT-LV-G10",
    "unitPriceMin": 930000,
    "unitPriceMax": 930000,
    "trend": "new",
    "trendPercent": "Rs 930,000",
    "efficiency": "IP66 Inverter + 14.3kWh LFP",
    "warranty": "10 Years Replacement Warranty",
    "badge": "14.3kWh Combo",
    "description": "Official GoodWe 14.3kWh Battery Combo pairing GoodWe 10kW ES Uniq 1-Phase IP66 Inverter with GW14.3-BAT-LV-G10 LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-bat-12kw-14kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ES Uniq 1-Phase + 14.3kWh BAT Series",
    "type": "GoodWe Official 14.3kWh Battery Combo Deal",
    "capacity": "12kW IP66 + 14.3kWh GW14.3-BAT-LV-G10",
    "unitPriceMin": 980000,
    "unitPriceMax": 980000,
    "trend": "up",
    "trendPercent": "Rs 980,000",
    "efficiency": "IP66 Inverter + 14.3kWh LFP",
    "warranty": "10 Years Replacement Warranty",
    "badge": "14.3kWh Combo",
    "description": "Official GoodWe 14.3kWh Battery Combo pairing GoodWe 12kW ES Uniq 1-Phase IP66 Inverter with GW14.3-BAT-LV-G10 LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-bat-12kw-3p-14kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 12kW ET LV 3-Phase + 14.3kWh BAT Series",
    "type": "GoodWe Official 3-Phase 14.3kWh Combo Deal",
    "capacity": "12kW 3P IP66 + 14.3kWh GW14.3-BAT-LV-G10",
    "unitPriceMin": 1055000,
    "unitPriceMax": 1055000,
    "trend": "new",
    "trendPercent": "Rs 1,055,000",
    "efficiency": "3P IP66 + 14.3kWh LFP",
    "warranty": "10 Years Replacement Warranty",
    "badge": "3P 14.3kWh Combo",
    "description": "Official GoodWe 3-Phase 14.3kWh Battery Combo pairing GoodWe 12kW ET LV 3-Phase IP66 Inverter with GW14.3-BAT-LV-G10 LFP Battery.",
    "popular": true
  },
  {
    "id": "ess-goodwe-bat-15kw-3p-14kwh",
    "category": "ess",
    "brand": "GoodWe",
    "model": "GoodWe 15kW ET LV 3-Phase + 14.3kWh BAT Series",
    "type": "GoodWe Official 3-Phase 14.3kWh Combo Deal",
    "capacity": "15kW 3P IP66 + 14.3kWh GW14.3-BAT-LV-G10",
    "unitPriceMin": 1135000,
    "unitPriceMax": 1135000,
    "trend": "new",
    "trendPercent": "Rs 1,135,000",
    "efficiency": "3P IP66 + 14.3kWh LFP",
    "warranty": "10 Years Replacement Warranty",
    "badge": "3P 14.3kWh Combo",
    "description": "Official GoodWe 3-Phase 14.3kWh Battery Combo pairing GoodWe 15kW ET LV 3-Phase IP66 Inverter with GW14.3-BAT-LV-G10 LFP Battery.",
    "popular": true
  }
];

export const CUSTOM_DAILY_RATES_STORAGE_KEY = 'sellsolar_custom_daily_rates';

/**
 * Get active benchmark rates merging default ISLAMABAD_DAILY_SHEETS with any admin-customized
 * or globally synced live rates.
 */
export function getActiveDailyRates(sheetDateKey = 'today') {
  const baseSheet = ISLAMABAD_DAILY_SHEETS[sheetDateKey]
    || ISLAMABAD_DAILY_SHEETS['today']
    || ISLAMABAD_DAILY_SHEETS['31-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['29-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['28-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['24-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['21-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['15-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['14-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['11-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['04-Dec-2026']
    || ISLAMABAD_DAILY_SHEETS['23-Nov-2026']
    || ISLAMABAD_DAILY_SHEETS['17-Nov-2026']
    || ISLAMABAD_DAILY_SHEETS['10-Nov-2026']
    || ISLAMABAD_DAILY_SHEETS['05-Oct-2026']
    || Object.values(ISLAMABAD_DAILY_SHEETS)[0];
  if (typeof window === 'undefined') {
    return baseSheet;
  }
  try {
    const raw = localStorage.getItem(CUSTOM_DAILY_RATES_STORAGE_KEY);
    if (raw) {
      const overrides = JSON.parse(raw);
      if (overrides && typeof overrides === 'object') {
        const repoPublishedMs = Date.parse(RAW_BASE_DAILY_SHEET?.publishedIso || '2026-11-23T00:00:00+05:00') || 0;
        const overridePublishedMs = Date.parse(overrides.publishedAt || overrides.publishedIso || '') || 0;
        const sameRepoVersion = !baseSheet?.sheetVersion || overrides.sheetVersion === baseSheet.sheetVersion;
        const newerGlobalAdmin = Boolean(overrides.isGlobalAdminOverride && overridePublishedMs >= repoPublishedMs);

        if (sameRepoVersion || newerGlobalAdmin) {
          return {
            ...baseSheet,
            ...overrides,
            rates: overrides.rates || baseSheet.rates,
            inverterRates: overrides.inverterRates || baseSheet.inverterRates,
            batteryRates: overrides.batteryRates || baseSheet.batteryRates,
            essRates: overrides.essRates || baseSheet.essRates,
            cableRates: overrides.cableRates || baseSheet.cableRates,
            accessoriesRates: overrides.accessoriesRates || baseSheet.accessoriesRates,
            systemRates: overrides.systemRates || baseSheet.systemRates,
            structureRates: overrides.structureRates || baseSheet.structureRates,
          };
        } else {
          localStorage.removeItem(CUSTOM_DAILY_RATES_STORAGE_KEY);
        }
      }
    }
  } catch (err) {
    console.warn('Error reading custom daily rates:', err);
  }
  return baseSheet;
}

/**
 * Sync SOLAR_PRICES_DATA panel items with active daily sheet so catalog cards always match the daily sheet.
 */
export function getSyncedSolarCatalog(baseCatalog = SOLAR_PRICES_DATA, activeSheet = null) {
  const sheet = activeSheet || getActiveDailyRates('today');
  const panelRates = Array.isArray(sheet?.rates) ? sheet.rates : [];
  const structureRates = Array.isArray(sheet?.structureRates) ? sheet.structureRates : [];
  if (!panelRates.length && !structureRates.length) return baseCatalog;

  return baseCatalog.map((catItem) => {
    if (catItem.id === 'acc-l2-structure' && structureRates.length) {
      const l2Std = structureRates.find((s) => /14-gauge l2 solar mounting frame(?!.*700w)/i.test(s.model || ''))?.rate;
      const l2Heavy = structureRates.find((s) => /14-gauge l2.*700w/i.test(s.model || ''))?.rate;
      const l3Std = structureRates.find((s) => /14-gauge l3 solar mounting frame/i.test(s.model || ''))?.rate;
      if (l2Std && l2Heavy && l3Std) {
        const minP = Math.min(l2Std, l2Heavy, l3Std);
        const maxP = Math.max(l2Std, l2Heavy, l3Std);
        return {
          ...catItem,
          type: `14 Gauge Hot-Dip GI Structure (L2 Rs ${l2Std.toLocaleString()} • L2 700W Rs ${l2Heavy.toLocaleString()} • L3 Rs ${l3Std.toLocaleString()})`,
          unitPriceMin: minP,
          unitPriceMax: maxP,
          trendPercent: `Rs ${minP.toLocaleString()} – ${maxP.toLocaleString()}`,
          description: `Heavy-duty 14-gauge galvanized mounting frames: Standard L2 (Rs ${l2Std.toLocaleString()}), 700W L2 Heavy Frame (Rs ${l2Heavy.toLocaleString()}), and L3 3-panel frame (Rs ${l3Std.toLocaleString()}).`,
        };
      }
    }
    if (catItem.category !== 'panel') return catItem;
    const wattMatch = String(catItem.capacity || catItem.model || '').match(/(\d{3,4})\s*w/i);
    if (!wattMatch) return catItem;
    const watt = wattMatch[1];
    const catBrand = String(catItem.brand || '').toLowerCase().replace(/\s*solar$/i, '').trim();
    const catModelNorm = String(catItem.model || '').toLowerCase();

    const matched = panelRates.find((r) => {
      const rBrand = String(r.brand || '').toLowerCase().replace(/\s*solar$/i, '').trim();
      const brandOk = rBrand === catBrand || rBrand.includes(catBrand) || catBrand.includes(rBrand);
      if (!brandOk) return false;
      const rModel = String(r.model || '').toLowerCase();
      if (!rModel.includes(watt)) return false;
      if (catModelNorm.includes('hjt') && !rModel.includes('hjt')) return false;
      if (rModel.includes('hjt') && !catModelNorm.includes('hjt')) return false;
      if (catModelNorm.includes('jollywood') && !rModel.includes('jollywood')) return false;
      if (rModel.includes('jollywood') && !catModelNorm.includes('jollywood')) return false;
      if (catModelNorm.includes('warrior') && !rModel.includes('warrior')) return false;
      if (rModel.includes('warrior') && !catModelNorm.includes('warrior')) return false;
      return true;
    });

    if (!matched || typeof matched.rate !== 'number') return catItem;
    const wattsNum = Number(watt) || 585;
    const piecePrice = Math.round(matched.rate * wattsNum);
    const rateLabel = `Rs ${Number(matched.rate).toFixed(2)}`;
    return {
      ...catItem,
      pricePerWatt: matched.rate,
      pricePerWattRange: `${rateLabel} / W`,
      unitPriceMin: piecePrice,
      unitPriceMax: piecePrice,
      trend: matched.change > 0 ? 'up' : matched.change < 0 ? 'down' : 'stable',
      trendPercent: `${rateLabel}/W`,
      badge: matched.badge || catItem.badge,
      isCarriedForward: Boolean(matched.isCarriedForward),
      rateSource: matched.rateSource,
    };
  });
}

/**
 * Save updated benchmark rates locally and broadcast live update event across components.
 */
export function saveCustomDailyRates(updatedSheetData) {
  if (typeof window === 'undefined') return;
  try {
    const versionedPayload = {
      ...updatedSheetData,
      publishedAt: updatedSheetData?.publishedAt || new Date().toISOString(),
      sheetVersion: updatedSheetData?.sheetVersion || RAW_BASE_DAILY_SHEET?.sheetVersion || ISLAMABAD_DAILY_SHEETS['today']?.sheetVersion,
      isGlobalAdminOverride: true,
    };
    localStorage.setItem(CUSTOM_DAILY_RATES_STORAGE_KEY, JSON.stringify(versionedPayload));
    window.dispatchEvent(new CustomEvent('sellsolar_daily_rates_updated', { detail: versionedPayload }));
    return versionedPayload;
  } catch (err) {
    console.error('Failed to persist custom daily rates:', err);
  }
}

export function getCategorySearchKeywords(category) {
  switch (category) {
    case 'ess':
      return 'ess energy storage battery storage power station bess';
    case 'panel':
      return 'panel panels solar plate plates pv module modules';
    case 'inverter':
      return 'inverter inverters invertor solar inverter';
    case 'battery':
      return 'battery batteries battries storage';
    case 'cables_wiring':
      return 'cable cables wire wiring taar';
    case 'solar_accessories':
      return 'accessory accessories protection bos switchgear breaker spd fuse db';
    case 'complete_system':
      return 'system systems complete package packages turnkey setup';
    case 'structure_accessories':
      return 'structure structures mount mounts mounting hardware girder frame';
    default:
      return '';
  }
}

const RATE_QUERY_SYNONYMS = {
  plate: ['panel'],
  plates: ['panel'],
  panel: ['plate'],
  panels: ['plate', 'panel'],
  invertor: ['inverter'],
  invertors: ['inverter'],
  battry: ['battery'],
  battries: ['battery'],
  bateri: ['battery'],
  wire: ['cable'],
  taar: ['cable', 'wire'],
  guage: ['gauge', 'g'],
  gauge: ['guage', 'g'],
  bf: ['bifacial'],
  bifacial: ['bf'],
  lfp: ['lithium', 'lifepo4'],
  lifepo4: ['lithium', 'lfp'],
  ongrid: ['grid'],
  spd: ['surge'],
  mcb: ['breaker'],
  mccb: ['breaker'],
  bess: ['ess', 'storage'],
  jesko: ['jesco'],
  jesco: ['jesko'],
  himo: ['hi', 'mo'],
};

const preparedRateQueryCache = new Map();

function buildTokenVariants(tok) {
  const variants = new Set([tok]);
  if (tok.length > 4 && tok.endsWith('ies')) {
    variants.add(`${tok.slice(0, -3)}y`);
  } else if (tok.length > 3 && tok.endsWith('es')) {
    variants.add(tok.slice(0, -1));
    variants.add(tok.slice(0, -2));
  } else if (tok.length > 3 && tok.endsWith('s')) {
    variants.add(tok.slice(0, -1));
  }
  const syns = RATE_QUERY_SYNONYMS[tok];
  if (syns) {
    for (let i = 0; i < syns.length; i += 1) {
      variants.add(syns[i]);
    }
  }
  return Array.from(variants);
}

/**
 * Parse and cache a search query once so filtering hundreds of items never re-runs regexes per item.
 */
export function prepareRateSearchQuery(query) {
  const rawKey = String(query || '').trim().toLowerCase();
  if (!rawKey) return { empty: true, phrase: '', compactPhrase: '', tokens: [] };

  const cached = preparedRateQueryCache.get(rawKey);
  if (cached) return cached;

  const cleanTerms = rawKey
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8);

  const compiled =
    cleanTerms.length === 0
      ? { empty: true, phrase: '', compactPhrase: '', tokens: [] }
      : {
          empty: false,
          phrase: cleanTerms.join(' '),
          compactPhrase: cleanTerms.join(''),
          tokens: cleanTerms.map((t) => ({
            raw: t,
            variants: buildTokenVariants(t),
          })),
        };

  if (preparedRateQueryCache.size > 64) {
    const firstKey = preparedRateQueryCache.keys().next().value;
    preparedRateQueryCache.delete(firstKey);
  }
  preparedRateQueryCache.set(rawKey, compiled);
  return compiled;
}

/**
 * Build a normalized, regex-normalized search index object once per rate item.
 */
export function compileRateSearchIndex(rawParts) {
  const rawText = Array.isArray(rawParts)
    ? rawParts.filter(Boolean).join(' ')
    : String(rawParts || '');
  const lower = rawText
    .toLowerCase()
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/\b(\d+)\s*[-\s]*(?:gauge|guage)\b/gi, '$1g $1 gauge');
  const spaced = lower.replace(/[^a-z0-9]+/g, ' ').trim();
  const compact = lower.replace(/[^a-z0-9]+/g, '');
  const compactClean = lower.replace(/\.0+(?=\s*(kw|kwh|w|ah|v)\b)/gi, '').replace(/[^a-z0-9]+/g, '');
  return { spaced, compact, compactClean };
}

/**
 * Fast token check against an already-compiled index object ({ spaced, compact, compactClean }).
 */
export function matchesCompiledRateSearch(compiledIdx, queryOrPrepared) {
  const pq =
    queryOrPrepared && typeof queryOrPrepared === 'object' && 'tokens' in queryOrPrepared
      ? queryOrPrepared
      : prepareRateSearchQuery(queryOrPrepared);
  if (pq.empty) return true;
  if (!compiledIdx) return false;

  const { spaced, compact, compactClean } = compiledIdx;
  const tokens = pq.tokens;
  for (let i = 0; i < tokens.length; i += 1) {
    const variants = tokens[i].variants;
    let matched = false;
    for (let j = 0; j < variants.length; j += 1) {
      const v = variants[j];
      if (spaced.includes(v) || compact.includes(v) || compactClean.includes(v)) {
        matched = true;
        break;
      }
    }
    if (!matched) return false;
  }
  return true;
}

/**
 * Relevance score for ranking matched rate items (higher = stronger word/brand/model/phrase hit).
 */
export function scoreRateSearchMatch(exactIdx, fullIdx, queryOrPrepared, isSheetSource = false) {
  const pq =
    queryOrPrepared && typeof queryOrPrepared === 'object' && 'tokens' in queryOrPrepared
      ? queryOrPrepared
      : prepareRateSearchQuery(queryOrPrepared);
  if (pq.empty) return isSheetSource ? 1 : 0;

  let score = isSheetSource ? 4 : 0;
  const exactPadded = exactIdx ? ` ${exactIdx.spaced} ` : '';
  const fullPadded = fullIdx ? ` ${fullIdx.spaced} ` : '';

  if (exactIdx) {
    if (pq.phrase && exactIdx.spaced === pq.phrase) score += 120;
    else if (pq.phrase && exactIdx.spaced.startsWith(pq.phrase)) score += 70;
    else if (pq.phrase && exactPadded.includes(` ${pq.phrase} `)) score += 55;
    else if (pq.phrase && exactIdx.spaced.includes(pq.phrase)) score += 36;
    else if (pq.compactPhrase && exactIdx.compactClean.includes(pq.compactPhrase)) score += 32;

    let exactWordHits = 0;
    for (let i = 0; i < pq.tokens.length; i += 1) {
      const variants = pq.tokens[i].variants;
      let tokenBest = 0;
      for (let j = 0; j < variants.length; j += 1) {
        const v = variants[j];
        const synPenalty = j === 0 ? 1 : 0.75;
        if (exactPadded.includes(` ${v} `)) {
          tokenBest = Math.max(tokenBest, Math.round(28 * synPenalty));
          exactWordHits += 1;
          break;
        }
        if (exactPadded.includes(` ${v}`)) {
          tokenBest = Math.max(tokenBest, Math.round(16 * synPenalty));
        } else if (exactIdx.spaced.includes(v) || exactIdx.compactClean.includes(v)) {
          tokenBest = Math.max(tokenBest, Math.round(4 * synPenalty));
        }
      }
      score += tokenBest;
    }
    if (exactWordHits === pq.tokens.length) score += 26;
  }

  if (fullIdx) {
    if (pq.phrase && fullPadded.includes(` ${pq.phrase} `)) score += 34;
    else if (pq.phrase && fullIdx.spaced.includes(pq.phrase)) score += 16;
    else if (pq.compactPhrase && fullIdx.compactClean.includes(pq.compactPhrase)) score += 12;

    for (let i = 0; i < pq.tokens.length; i += 1) {
      const variants = pq.tokens[i].variants;
      for (let j = 0; j < variants.length; j += 1) {
        const v = variants[j];
        if (fullPadded.includes(` ${v} `)) {
          score += j === 0 ? 14 : 10;
          break;
        }
        if (fullPadded.includes(` ${v}`)) {
          score += j === 0 ? 7 : 5;
          break;
        }
      }
    }
  }
  return score;
}

export function matchesRateSearchQuery(rawParts, query) {
  const pq =
    query && typeof query === 'object' && 'tokens' in query
      ? query
      : prepareRateSearchQuery(query);
  if (pq.empty) return true;
  if (rawParts && typeof rawParts === 'object' && !Array.isArray(rawParts) && 'spaced' in rawParts) {
    return matchesCompiledRateSearch(rawParts, pq);
  }
  return matchesCompiledRateSearch(compileRateSearchIndex(rawParts), pq);
}
