// C&G 2079 Sample Question Papers 6-7 (40 questions)
// correct: null = not marked yet. Replace with 0-3 (0 = a, 1 = b, 2 = c, 3 = d)
const questions = [
    // ===== Paper 6 =====
    {
        question: "Which of the following local atmospheres is likely to contribute most to condenser failure",
        answers: ["rural", "urban", "lake side", "seaside"],
        correct: null
    },
    {
        question: "Which of the following is most likely to cause the outdoor heat exchanger of an air to air heat pump in the heating mode to ‘freeze solid’?",
        answers: ["refrigerant undercharge", "refrigerant overcharge", "high ambient temperature", "low ambient temperature"],
        correct: null
    },
    {
        question: "One feature of a thermostatic expansion valve is that",
        answers: ["pressures do not equalise during the off-cycle", "pressures do equalise during the off-cycle", "systems can be directly charged by pressure only", "systems can be directly charged by temperature only"],
        correct: null
    },
    {
        question: "The ozone layer protects the earth from an excess of",
        answers: ["alpha radiation", "ultraviolet radiation", "infrared radiation", "beta radiation"],
        correct: null
    },
    {
        question: "When using an oxy-acetylene set, an important safety procedure is",
        answers: ["coiling unwanted hose around cylinders to reduce the trip hazard", "opening the cylinder valves fully before opening the regulator", "opening the cylinder valve half to one full turn before opening the regulator", "fixing hoses together using soft, non-abrasive ties"],
        correct: null
    },
    {
        question: "Which of the following refrigeration hazards is associated with coughing, choking and retching",
        answers: ["asphyxiation", "thermal decomposition", "central nervous system effect", "cardiac sensitisation"],
        correct: null
    },
    {
        question: "When the Allowable Pressure (Ps) for a refrigerant is 14 bar g. then the safest Nitrogen Pressure regulator to use for strength testing to the maximum permitted by BSEN 378 is",
        answers: ["10 bar g", "20 bar g", "30 bar g", "40 bar g"],
        correct: null
    },
    // P6 Q8 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown a two phase mix is found at point",
        answers: ["3", "5", "6", "4"],
        correct: null
    },
    {
        question: "A reasonable condensing temperature for an air cooled condenser is",
        answers: ["air off condenser + 15 K", "air on to condenser + 15 K", "air off condenser + 30 K", "air on to condenser + 30 K"],
        correct: null
    },
    {
        question: "A zeotropic blended refrigerant as supplied in a cylinder has",
        answers: ["equal concentrations of each of its component parts", "correct component concentrations at all conditions", "correct vapour but incorrect liquid composition", "correct liquid but incorrect vapour composition"],
        correct: null
    },
    {
        question: "The refrigerant entering the evaporator should be",
        answers: ["mainly saturated liquid with some vapour present", "mainly saturated vapour with some liquid present", "subcooled liquid", "saturated vapour"],
        correct: null
    },
    {
        question: "The function of the evaporator is to",
        answers: ["increase pressure and circulate refrigerant", "decrease pressure and regulate refrigerant flow", "reject latent heat and change vapour to liquid", "absorb latent heat and change liquid to vapour"],
        correct: null
    },
    {
        question: "Which of the following category certificate holders would be required to charge a refrigeration system containing 6.3 kg of R404A",
        answers: ["category 1", "category 2", "category 3", "category 4"],
        correct: null
    },
    {
        question: "When using a vacuum pump to remove non-condensable gases and moisture from a system the pressure should be reduced to",
        answers: ["below 2 torr", "29 inch vacuum", "29 mm of mercury", "below zero on the compound gauge"],
        correct: null
    },
    {
        question: "A dirty condenser on an air conditioning system leads to",
        answers: ["higher discharge pressure and higher efficiency", "lower discharge pressure and lower efficiency", "higher discharge pressure and lower efficiency", "lower discharge pressure and higher efficiency"],
        correct: null
    },
    {
        question: "The function of an expansion device is to",
        answers: ["regulate refrigerant flow and maintain high and low side pressure differences", "prevent excess liquid refrigerant ‘backing up’ in the condenser", "maintain a constant pressure in the evaporator", "ensure the high and low side pressures equalise when the compressor stops"],
        correct: null
    },
    {
        question: "In a low pressure control, the cut out value is found from",
        answers: ["cut out = cut in – differential", "cut out = cut in + differential", "cut out = differential – cut in", "cut out = differential + cut in"],
        correct: null
    },
    {
        question: "For a cooling system fitted with automatic leak detection, the minimum interval between leak checks is",
        answers: ["halved", "doubled", "discretionary", "annually"],
        correct: null
    },
    {
        question: "Which of the following categories relates to waste refrigerant recovered from a system for disposal",
        answers: ["Controlled non-hazardous waste", "Controlled hazardous waste", "Registered non-hazardous waste", "Registered hazardous waste"],
        correct: null
    },
    {
        question: "Which of the following faults is most likely to lead to compressor motor failure and refrigerant losses associated with its replacement?",
        answers: ["non-condensable gases only in the system", "incorrect refrigerant composition in the system", "air and water vapour in the system", "thermostat bulb loses gas charge"],
        correct: null
    },

    // ===== Paper 7 =====
    {
        question: "Frosting on the suction line from the evaporator to the compressor indicates that the",
        answers: ["system is undercharged with refrigerant", "system is overcharged with refrigerant", "evaporating temperature is 0°C", "suction line temperature is below 0°C"],
        correct: null
    },
    {
        question: "The function of a capillary tube restrictor is to control refrigerant flow to the evaporator by",
        answers: ["resistance", "superheat", "subcooling", "pressure"],
        correct: null
    },
    {
        question: "Which of the following thermostatic expansion valve superheat settings is likely to cause liquid refrigerant damage to the compressor",
        answers: ["0 K", "5 K", "10 K", "15 K"],
        correct: null
    },
    {
        question: "Which of the following hazards is not likely in a room into which a 20% refrigerant vapour concentration has developed because of leakage",
        answers: ["asphyxiation", "thermal decomposition", "central nervous system effect", "cardiac sensitisation"],
        correct: null
    },
    {
        question: "Oxygen is not used for pressure testing refrigeration pipework systems because it is described as",
        answers: ["inert", "dormant", "reactive", "proactive"],
        correct: null
    },
    // P7 Q6 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown, the system discharge pressure is indicated by line",
        answers: ["1,2 and 3", "2,3 and 4", "3,4 and 5", "4,5 and 6"],
        correct: null
    },
    {
        question: "A cylinder 50% full of R22 is at a pressure of 7 bar (gauge) when the temperature is 15°C. if the temperature was 25°C and the pressure was 7 bar (g), the refrigerant would be a",
        answers: ["superheated vapour", "subcooled liquid", "saturated vapour", "two-phase mixture"],
        correct: null
    },
    {
        question: "Which of the following terms describes density",
        answers: ["volume per unit mass", "mass per unit volume", "heat content per unit mass", "heat content per unit volume"],
        correct: null
    },
    {
        question: "A refrigerant is subcooled when",
        answers: ["the indicating sight glass shows green", "the temperature at the expansion valve inlet is lower than the condensing temperature", "condensation is visible on the suction line", "the inlet to the expansion valve is clear and the outlet is frost covered"],
        correct: null
    },
    {
        question: "Which of the following contributes the most greenhouse gas emissions while providing electrical energy to a refrigeration system?",
        answers: ["solar power generation", "wind power generation", "tidal flow power generation", "gas fired power generation"],
        correct: null
    },
    {
        question: "the leak test requirements for a non hermetic cooling system containing 450 ETCO₂ refrigerant are every",
        answers: ["3 months", "6 months", "9 months", "12 months"],
        correct: null
    },
    {
        question: "The allowable pressure (Ps) used to establish pressure testing values for a heat pump with an air cooled condenser is found at a temperature of",
        answers: ["55°C", "43°C", "Ambient", "Ambient + 15°C"],
        correct: null
    },
    {
        question: "Which of the following is most likely to indicate the site of a refrigerant leak?",
        answers: ["bubbles in the sight glass", "lower than normal suction pressure", "sweating suction line", "oil residues at a mechanical joint"],
        correct: null
    },
    {
        question: "Which one of the following is the correct method for transporting recovered waste compressor oil back to the company premises?",
        answers: ["record oil type and weight and secure it in vehicle", "record oil quantity and wedge it in vehicle with a toolbox", "record oil quantity, sign it over to your company and secure it in vehicle", "record oil colour, sign it over to your company and wedge it in vehicle"],
        correct: null
    },
    {
        question: "Which of the following symptoms describes the effect on the compressor of the liquid line drier becoming partially blocked with swarf?",
        answers: ["discharge pressure rises, suction pressure rises", "discharge pressure rises, suction pressure falls", "discharge pressure falls, suction pressure rises", "discharge pressure falls, suction pressure falls"],
        correct: null
    },
    {
        question: "Which of the following condenser types would run with the highest condensing temperature for the same application?",
        answers: ["natural convection air cooled", "forced convection air cooled", "water cooled", "evaporative"],
        correct: null
    },
    {
        question: "Which of the following condenser cleaning methods is most likely to cause refrigerant leakage from a finned air cooled condenser?",
        answers: ["brushing with a soft brush", "blowing through with nitrogen", "spraying with a proprietary condenser cleaning fluid", "spraying with an acid based cleaning fluid"],
        correct: null
    },
    {
        question: "The main function of a TEV is to",
        answers: ["maintain a constant evaporating pressure", "ensure pressure equalisation before compressor start up", "maintain a constant evaporating temperature", "ensure superheated vapour at evaporator outlet"],
        correct: null
    },
    {
        question: "If and air cooled condenser for an air conditioning system is to be mounted on brackets fixed to a brick wall, which of the following would ensure the best performance in cooling mode?",
        answers: ["south facing wall", "east facing wall", "north facing wall", "west facing wall"],
        correct: null
    },
    {
        question: "Which of the following systems would indicate that an expansion valve orifice was too small",
        answers: ["clear sight glass, correct superheat", "bubbles in the sight glass, too much superheat", "clear sight glass, too much superheat", "bubbles in the sight glass, correct superheat"],
        correct: null
    }
];
