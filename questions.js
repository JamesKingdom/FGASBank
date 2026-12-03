// C&G 2079 Sample Question Papers 1-5 (100 questions)
// Diagram questions are flagged with comments: refer to the p-h diagram on the paper by the point numbers
const questions = [
    // ===== Paper 1 =====
    {
        question: "Which of the following statements is used to determine pressure?",
        answers: ["Mass / Volume", "Volume / Mass", "Area / Force", "Force / Area"],
        correct: 3
    },
    {
        question: "Which of the following is the S.I. unit of force?",
        answers: ["Kelvin", "Newton", "Joule", "Farad"],
        correct: 1
    },
    {
        question: "Which of the following refrigerants has the lowest global warming impact?",
        answers: ["R22", "R134a", "R290", "R404a"],
        correct: 2
    },
    {
        question: "Which of the following contributes the most greenhouse gas emissions while providing electrical energy to an air conditioning system?",
        answers: ["Solar powered generation", "Wind power generation", "Tidal flow power generation", "Gas fired power generation"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants is not subject to control under the Kyoto Protocol?",
        answers: ["R22", "R134a", "R404a", "R410a"],
        correct: 0
    },
    {
        question: "The leak test requirements for a non hermetic cooling system containing 45 ETCO₂ Refrigerant are every?",
        answers: ["3 months", "6 months", "9 months", "12 months"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants has the highest Global Warming Potential?",
        answers: ["R717", "R744", "R290", "R134a"],
        correct: 3
    },
    {
        question: "As the difference between condensing temperature and evaporating temperature increases, work done",
        answers: ["decreases and discharge temperature decreases", "decreases and discharge temperature increases", "increases and discharge temperature decreases", "increases and discharge temperature increase"],
        correct: 3
    },
    {
        question: "Which of the following formulas is used to work out the Nitrogen pressure for tightness testing air conditioning systems to BS EN 378?",
        answers: ["0.75 x Ps", "1 x Ps", "1.3 x Ps", "1.5 x Ps"],
        correct: 1
    },
    {
        question: "Which of the following is likely to leak the least refrigerant to the atmosphere?",
        answers: ["Brazed pipework joints, semi-hermetic compressor", "Flared pipework joints, semi-hermetic compressor", "Brazed pipework joints, hermetic compressor", "Flared pipework joints, hermetic compressor"],
        correct: 2
    },
    {
        question: "Which of the following is likely to leak most refrigerant to the atmosphere?",
        answers: ["Brazed pipework joints, semi-hermetic compressor", "Flared pipework joints, semi-hermetic compressor", "Brazed pipework joints, hermetic compressor", "Flared pipework joints, hermetic compressor"],
        correct: 1
    },
    {
        question: "Which of the following refrigerants has the lowest Ozone Depleting Potential?",
        answers: ["R22", "R408a", "R409a", "R717"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants is not flammable?",
        answers: ["R290", "R600a", "R717", "R134a"],
        correct: 3
    },
    {
        question: "Which of the following refrigerant hazards is associated with engineers suffering from a lack of oxygen in leakage situations?",
        answers: ["Asphyxiation", "Thermal decomposition", "Central Nervous System Effect", "Cardiac sensitisation"],
        correct: 0
    },
    {
        question: "Which of the following international agreements is responsible for the ongoing phase out of R22?",
        answers: ["Lisbon treaty", "Mastrict treaty", "Kyoto protocol", "Montreal protocol"],
        correct: 3
    },
    {
        question: "Which of the following has the lowest global warming potential?",
        answers: ["R22", "R407c", "R410a", "R134a"],
        correct: 3
    },
    {
        question: "Which of the following statements is correct?",
        answers: ["Increasing condensing temperature decreases cooling capacity", "Increasing condensing temperature increases cooling capacity", "Maintaining constant condensing temperature decreases cooling capacity", "Maintaining constant condensing temperature increases cooling capacity"],
        correct: 0
    },
    {
        question: "Which of the following refrigerants is subject to control under the Kyoto Protocol?",
        answers: ["HC", "CFC", "HCFC", "HFC"],
        correct: 3
    },
    {
        question: "Which of the following has the lowest global warming potential?",
        answers: ["R134a", "R404a", "R407c", "R410a"],
        correct: 0
    },
    {
        question: "The coefficient of performance of a cooling system is found from?",
        answers: ["refrigeration effect x compressor work done", "condenser heat rejected x compressor work done", "refrigeration effect / compressor work done", "condenser heat rejected / compressor work done"],
        correct: 2
    },
    // ===== Paper 2 =====
    {
        question: "A buffer cylinder used during refrigerant recovery must have?",
        answers: ["a yellow top", "both a liquid and a vapour valve", "a minimum of 23 Kg capacity", "a red liquid valve"],
        correct: 1
    },
    {
        question: "When recovering refrigerant from a cooling system, the function of a buffer cylinder is to",
        answers: ["intercept liquid before it reaches the recovery machine", "store refrigerant before it is sent for destruction", "keep refrigerant for later site use", "receive liquid from the recovery machine self purge process"],
        correct: 0
    },
    {
        question: "The Ozone Depletion Potential of R22 is?",
        answers: ["0", "0.05", "0.5", "1.0"],
        correct: 1
    },
    {
        question: "Which of the following refrigerants is subject to controls because of EC Regulation 2037/2000",
        answers: ["R134a", "R143a", "R32", "R22"],
        correct: 3
    },
    {
        question: "Which of the following hazards is most likely when entering an office which is contaminated with R410a vapour?",
        answers: ["Cold burns", "Hot burns", "Asphyxiation", "Poisoning"],
        correct: 2
    },
    {
        question: "The units of specific volume are?",
        answers: ["m³/kg", "kg/m³", "kJ/kg", "kg/kJ"],
        correct: 0
    },
    // P2 Q7 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown, line 3 to 4 represents",
        answers: ["Suction line superheat", "Refrigeration effect", "Compressor work done", "Liquid line subcooling"],
        correct: 3
    },
    {
        question: "An externally equalised thermostatic expansion valve is used",
        answers: ["Only on air cooled evaporators", "Always when a distributor is fitted", "Only on low temperature systems", "Always when reverse cycle defrost is fitted"],
        correct: 1
    },
    {
        question: "Adding heat to a saturated vapour will cause it to",
        answers: ["continue changing to vapour", "become a superheated vapour", "start boiling to vapour", "start condensing to liquid"],
        correct: 1
    },
    {
        question: "A reasonable evaporating temperature for a frozen food store with an air temperature of -18°C is",
        answers: ["0°C", "-8°C", "-18°C", "-28°C"],
        correct: 3
    },
    {
        question: "The function of a liquid receiver is to allow only",
        answers: ["low pressure liquid into the evaporator inlet", "high pressure liquid into the evaporator inlet", "low pressure liquid into the liquid line", "high pressure liquid into the liquid line"],
        correct: 3
    },
    {
        question: "The S.I. unit of pressure is the Pascal (Pa) which of the following is the correct number of Pascals in one bar?",
        answers: ["1000", "10000", "100000", "1000000"],
        correct: 2
    },
    // P2 Q13 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown a superheated vapour is found at point",
        answers: ["2", "3", "4", "5"],
        correct: 0
    },
    {
        question: "The function of the compressor is to",
        answers: ["increase pressure and circulate refrigerant", "decrease pressure and regulate refrigerant flow", "reject latent heat and change vapour to liquid", "absorb latent heat and change liquid to vapour"],
        correct: 0
    },
    {
        question: "A subcooled liquid will normally be present in the",
        answers: ["discharge line", "liquid line", "expansion line", "suction line"],
        correct: 1
    },
    {
        question: "A reasonable value for the condensing pressure for a cooling system with an air cooled condenser is",
        answers: ["four time the suction pressure", "refrigerant saturation pressure at 15K above ambient temperature", "refrigerant saturation pressure at ambient temperature", "75% of maximum working pressure"],
        correct: 1
    },
    {
        question: "Which of the following has the lowest global warming potential?",
        answers: ["R290", "R600a", "R744", "R717"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants is not subject to control under the Montreal Protocol",
        answers: ["R134a", "R408a", "R22", "R409a"],
        correct: 0
    },
    {
        question: "The leak test requirements for a non-hermetic cooling system containing 450 ETCO₂ refrigerant, fitted with automatic leak detection systems, are every?",
        answers: ["3 months", "6 months", "9 months", "12 months"],
        correct: 3
    },
    {
        question: "Which of the following has the lowest global warming potential?",
        answers: ["R134a", "R407c", "R410a", "R744"],
        correct: 3
    },
    // ===== Paper 3 =====
    {
        question: "Which one of the following absolute vacuum levels should be achieved before charging a new system with a refrigerant?",
        answers: ["More than 29 inches of mercury", "More than 30 inches of mercury", "Less than 10000 microns", "Less than 2000 microns"],
        correct: 3
    },
    {
        question: "Which of the following saturation temperatures satisfies the BS EN 378 requirement for pressure testing the high side of systems fitted with water cooled condensers?",
        answers: ["32°C", "43°C", "55°C", "63°C"],
        correct: 1
    },
    {
        question: "Which of the following faults will not lead to refrigerant emissions through a pressure relief valve?",
        answers: ["Failed condenser fan", "Blocked evaporator fins", "Dirty condenser fins", "High ambient temperature"],
        correct: 1
    },
    {
        question: "Which of the following is the most likely place for refrigerant leakage through a flare joint?",
        answers: ["Compressor suction", "Compressor discharge", "Expansion valve inlet", "Expansion valve outlet"],
        correct: 3
    },
    {
        question: "Which of the following categories relates to waste compressor oil removed from a system for disposal?",
        answers: ["controlled non-hazardous waste", "controlled hazardous waste", "registered non-hazardous waste", "registered hazardous waste"],
        correct: 1
    },
    {
        question: "An evaporative condenser is one which?",
        answers: ["is used on reverse cycle heat pump systems", "uses both air and water as cooling media", "combines the functions of both evaporator and condenser", "uses neither air or water as cooling media"],
        correct: 1
    },
    {
        question: "Which of the following is the correct procedure for disposal of compressor oil from a de-commissioned air conditioning system? Label the container and:-",
        answers: ["carefully place it in a rubbish skip", "leave it on-site for other to dispose of", "take it to a civic amenity site", "sign it over to a licensed waste manager"],
        correct: 3
    },
    {
        question: "Which of the following describes the condition of refrigerant entering the compression process in a hermetically sealed compressor?",
        answers: ["low pressure vapour with no superheat", "low pressure vapour with substantial superheat", "high pressure vapour with no superheat", "high pressure vapour with substantial superheat"],
        correct: 1
    },
    {
        question: "The function of an evaporator is to?",
        answers: ["circulate the refrigerant and increase pressure", "control refrigerant flow and decrease pressure", "reject latent heat to cause a change of state", "absorb latent heat to cause a change of state"],
        correct: 3
    },
    {
        question: "the function of a TEV is to?",
        answers: ["maintain a constant evaporating pressure", "ensure pressure equalisation before compressor start up", "maintain constant evaporating temperature", "ensure superheated vapour at the evaporator outlet"],
        correct: 3
    },
    {
        question: "The ozone depletion potential of R407c is?",
        answers: ["0", "0.05", "0.5", "1.0"],
        correct: 0
    },
    {
        question: "Before connecting a vacuum pump to the system pipework it is essential to ensure the?",
        answers: ["manifold valves are open", "the pressure reads zero on the pressure gauge", "valves on the outdoor unit are open", "remote control is set on auto"],
        correct: 1
    },
    {
        question: "Which one of the following actions reduces the risk of fire when flame brazing on site?",
        answers: ["keep a fire extinguisher available", "only braze outside the premises", "use approved working practices", "use compression fittings for all joints"],
        correct: 2
    },
    {
        question: "Which of the following refrigerant hazards is associated with arrhythmia or irregular heartbeat?",
        answers: ["Asphyxiation", "Thermal decomposition", "Central nervous system effect", "Cardiac sensitisation"],
        correct: 3
    },
    {
        question: "When the allowable pressure (Ps) for a refrigerant is 33 bar g then the safest nitrogen regulator to use for strength testing to the maximum permitted by BS EN 378 is?",
        answers: ["20 bar g", "30 bar g", "40 bar g", "50 bar g"],
        correct: 3
    },
    // P3 Q16 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown, process line 1 to 2 represents?",
        answers: ["suction line superheat", "refrigeration effect", "compressor work done", "liquid line sub-cooling"],
        correct: 2
    },
    {
        question: "Subcooled refrigerant is found in the?",
        answers: ["liquid receiver", "condenser inlet", "liquid line", "expansion line"],
        correct: 2
    },
    {
        question: "The function of an air cooled condenser is to?",
        answers: ["gain latent heat to cause a change of state", "lose latent heat to cause a change of state", "lose both sensible and latent heat to cause a change of state", "gain both sensible and latent heat to cause a change of state"],
        correct: 2
    },
    {
        question: "A reasonable evaporating temperature for a forced air convection air cooling evaporator is?",
        answers: ["air off evaporator + 10 K", "air on to evaporator + 10 K", "air off evaporator – 10 K", "air on to evaporator – 10 K"],
        correct: 3
    },
    {
        question: "Refrigerant loss through a pressure relief valve is permitted when the system -",
        answers: ["is overcharged and needs less refrigerant", "is undercharged and needs more refrigerant", "has a fault which causes a dangerous high pressure", "has a fault which causes a dangerous low pressure"],
        correct: 2
    },
    // ===== Paper 4 =====
    // P4 Q1 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown, line 6 to 1 represents?",
        answers: ["suction line superheat", "refrigeration effect", "compressor work done", "liquid line subcooling"],
        correct: 0
    },
    {
        question: "Adding heat to a saturated liquid causes it to?",
        answers: ["become a subcooled liquid", "become a superheated vapour", "start boiling to vapour", "start condensing to liquid"],
        correct: 2
    },
    {
        question: "Which of the following is the S.I. unit of temperature?",
        answers: ["Kelvin", "Newton", "Joule", "Farad"],
        correct: 0
    },
    {
        question: "The function of a compressor is to?",
        answers: ["increase pressure, reduce volume and circulate refrigerant vapour", "increase pressure, reduce volume and circulate refrigerant liquid", "reduce pressure, increase volume and circulate refrigerant vapour", "reduce pressure, increase volume and circulate refrigerant liquid"],
        correct: 0
    },
    {
        question: "The most efficient operating temperatures for a chill cold room designed to maintain a space temperature of +2°C with ‘air on’ to the condenser at 32°C are?",
        answers: ["evaporating at -12°C and condensing at + 48°C", "evaporating at -10°C and condensing at +48°C", "evaporating at -8°C and condensing at +48°C", "evaporating at -6°C and condensing at +48°C"],
        correct: 2
    },
    {
        question: "The function of a high pressure receiver is to provide?",
        answers: ["a two phase mixture to the liquid line", "saturated vapour to the liquid line", "saturated liquid to the liquid line", "subcooled vapour to the liquid line"],
        correct: 2
    },
    {
        question: "Which of the following has the highest Global Warming Potential?",
        answers: ["R717", "R744", "R134a", "R404a"],
        correct: 3
    },
    {
        question: "The coefficient of performance of a heat pump system is found from?",
        answers: ["refrigeration effect x compressor work done", "condenser heat rejected x compressor work done", "refrigeration effect / compressor work done", "condenser heat rejected / compressor work done"],
        correct: 3
    },
    {
        question: "Which of the following international agreements concerns control of greenhouse gases?",
        answers: ["Lisbon treaty", "Vienna convention", "Montreal protocol", "Kyoto protocol"],
        correct: 3
    },
    {
        question: "Which of the following has the lowest global warming potential?",
        answers: ["R134a", "R407c", "R410a", "R744"],
        correct: 3
    },
    {
        question: "Which of the following statements is correct?",
        answers: ["Increasing evaporating temperature decreases cooling capacity", "Increasing evaporating temperature increases cooling capacity", "Maintaining constant evaporating temperature decreases cooling capacity", "Maintaining constant evaporating temperature increases cooling capacity"],
        correct: 1
    },
    {
        question: "Which of the following vacuum levels must be achieved before charging refrigerants into a newly installed system, less than?",
        answers: ["2 torr", "5 torr", "10 torr", "15 torr"],
        correct: 0
    },
    {
        question: "Which of the following faults is most likely to lead to refrigerant emissions through a pressure relief valve?",
        answers: ["reduced evaporator air flow", "increased evaporator air flow", "refrigerant undercharge", "refrigerant overcharge"],
        correct: 3
    },
    {
        question: "Which of the following is most likely to cause refrigerant leakage potential from an air conditioning system, Excessive?",
        answers: ["expansion valve superheat", "liquid line subcooling", "discharge vapour superheat", "expansion line subcooling"],
        correct: 2
    },
    {
        question: "Which of the following describes the effect on the compressor of the condenser fins becoming blocked over time?",
        answers: ["Discharge pressure rises, discharge temperature falls", "Discharge pressure falls, discharge temperature rises", "Discharge pressure falls, discharge temperature falls", "Discharge pressure rises, discharge temperature rises"],
        correct: 3
    },
    {
        question: "Which of the following faults is most likely to lead to compressor motor failure and refrigerant losses associated with its replacement, Cycling on?",
        answers: ["room thermostat", "high pressure switch", "low pressure switch", "thermal overload"],
        correct: 3
    },
    {
        question: "Refrigerant entering a condenser will be?",
        answers: ["saturated vapour", "superheated vapour", "saturated two phase mix", "subcooled liquid"],
        correct: 1
    },
    {
        question: "Which of the following is the correct action to take if a refrigeration system is ‘tripping’ by the ‘HP’ switch?",
        answers: ["increase the cut-out setting until the system runs normally", "decrease the cut-out setting until the system runs normally", "investigate the condenser electrical connections and test them", "investigate the cause of the fault and rectify it"],
        correct: 3
    },
    {
        question: "For every one degree Celsius that the evaporating temperature is lower than it needs to be, cooling capacity?",
        answers: ["increases by 3% and energy use increases by 3%", "increases by 3% and energy use decreases by 3%", "decreases by 3% and energy use increases by 3%", "decreases by 3% and energy use decreases by 3%"],
        correct: 2
    },
    {
        question: "Which of the following is most likely to cause the evaporator of an air conditioning system to ‘freeze solid’?",
        answers: ["refrigerant undercharge", "refrigerant overcharge", "excessive air flow", "reduced airflow"],
        correct: 3
    },
    // ===== Paper 5 =====
    {
        question: "When a thermostatic expansion valve bulb is not securely fixed to the evaporator outlet there will be?",
        answers: ["too much superheat, too much cooling", "no superheat, evaporating temperature too low", "too little superheat, too little cooling", "no superheat, evaporating temperature too high"],
        correct: 1
    },
    {
        question: "Which of the following has the lowest ozone depleting potential?",
        answers: ["R22", "R408a", "R409a", "R717"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants is subject to controls because of EC regulation 2037/2000?",
        answers: ["R134a", "R143a", "R32", "R22"],
        correct: 3
    },
    {
        question: "In order that PPE is deemed appropriate",
        answers: ["it must have a CE mark", "it must be listed in the risk assessment", "the user must ensure it fits correctly", "it must be mentioned in the method statement"],
        correct: 0
    },
    {
        question: "Which of the following pipe diameters is least likely to fail when strength tested with Oxygen free Nitrogen?",
        answers: ["1/4 inch", "½ inch", "1 1/8 inch", "2 1/4 inch"],
        correct: 0
    },
    {
        question: "Which of the following would be the safe way to transport an oxy-acetylene set in a service vehicle?",
        answers: ["regulator connected, cylinder valves closed, torch valves closed", "regulator connected, cylinder valves open, torch valves closed", "regulator disconnected, cylinder valves closed, cylinder secured laid down", "regulator disconnected, cylinder valves closed, cylinder secured upright"],
        correct: 3
    },
    {
        question: "The units of pressure are?",
        answers: ["N/m²", "kJ/m²", "kg/m²", "l/m"],
        correct: 0
    },
    {
        question: "Which of the following refrigerants has the lowest direct global warming impact?",
        answers: ["R22", "R134a", "R290", "R404a"],
        correct: 2
    },
    {
        question: "Which one of the following refrigerants is being phased out because of the Montreal protocol?",
        answers: ["R22", "R32", "R125", "R134a"],
        correct: 0
    },
    {
        question: "Which of the following hazards is most likely when entering a plant room which is contaminated with R404a vapour?",
        answers: ["Cold burns", "Hot burns", "Asphyxiation", "Poisoning"],
        correct: 2
    },
    {
        question: "Which of the following has the highest global warming potential?",
        answers: ["R134a", "R404a", "R407c", "R410a"],
        correct: 1
    },
    {
        question: "Which of the following has the highest global warming potential",
        answers: ["R717", "R744", "R290", "R134a"],
        correct: 3
    },
    {
        question: "Which of the following faults is most likely to lead to refrigerant emissions a pressure relief valve",
        answers: ["reduced condenser air flow", "increased condenser air flow", "refrigerant undercharge", "refrigerant overcharge"],
        correct: 0
    },
    {
        question: "A sub cooled liquid is a?",
        answers: ["cold liquid with one or two bubbles in it", "cold liquid which is at its saturation temperature", "warm liquid which is at its saturation temperature", "warm liquid which is below its saturation temperature"],
        correct: 3
    },
    {
        question: "Which of the following terms describes density?",
        answers: ["Volume per unit mass", "Mass per unit volume", "Heat content per unit mass", "Heat content per unit volume"],
        correct: 1
    },
    {
        question: "The function of a Direct expansion evaporator is to?",
        answers: ["absorb sensible heat to change liquid to vapour", "reject sensible heat to change liquid to vapour", "absorb latent heat to change liquid to vapour", "reject latent heat to change liquid to vapour"],
        correct: 2
    },
    {
        question: "One indication of a fully charged refrigeration system is",
        answers: ["condensing temperature 15 K above ambient", "condensation begins to appear on the suction line", "sight glass indicator turning green", "bubbles in the sight glass"],
        correct: 0
    },
    {
        question: "The function of a suction accumulator is to allow only",
        answers: ["high pressure vapour into the compressor suction", "low pressure vapour into the compressor suction", "high pressure liquid into the liquid line", "low pressure liquid into the liquid line"],
        correct: 1
    },
    // P5 Q19 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown the highest temperature is found at point",
        answers: ["1", "2", "3", "4"],
        correct: 1
    },
    {
        question: "A liquid line contains R22 at saturation conditions of 7 bar (gauge) and 15°C. If the pressure remained the same, but the temperature fell to 10°C, the condition of the refrigerant would be",
        answers: ["superheated vapour", "subcooled liquid", "saturated liquid", "two-phase mixture"],
        correct: 1
    },
    {
        question: "Which of the following local atmospheres is likely to contribute most to condenser failure",
        answers: ["rural", "urban", "lake side", "seaside"],
        correct: 3
    },
    {
        question: "Which of the following is most likely to cause the outdoor heat exchanger of an air to air heat pump in the heating mode to ‘freeze solid’?",
        answers: ["refrigerant undercharge", "refrigerant overcharge", "high ambient temperature", "low ambient temperature"],
        correct: 3
    },
    {
        question: "One feature of a thermostatic expansion valve is that",
        answers: ["pressures do not equalise during the off-cycle", "pressures do equalise during the off-cycle", "systems can be directly charged by pressure only", "systems can be directly charged by temperature only"],
        correct: 0
    },
    {
        question: "The ozone layer protects the earth from an excess of",
        answers: ["alpha radiation", "ultraviolet radiation", "infrared radiation", "beta radiation"],
        correct: 1
    },
    {
        question: "When using an oxy-acetylene set, an important safety procedure is",
        answers: ["coiling unwanted hose around cylinders to reduce the trip hazard", "opening the cylinder valves fully before opening the regulator", "opening the cylinder valve half to one full turn before opening the regulator", "fixing hoses together using soft, non-abrasive ties"],
        correct: 2
    },
    {
        question: "Which of the following refrigeration hazards is associated with coughing, choking and retching",
        answers: ["asphyxiation", "thermal decomposition", "central nervous system effect", "cardiac sensitisation"],
        correct: 0
    },
    {
        question: "When the Allowable Pressure (Ps) for a refrigerant is 14 bar g. then the safest Nitrogen Pressure regulator to use for strength testing to the maximum permitted by BSEN 378 is",
        answers: ["10 bar g", "20 bar g", "30 bar g", "40 bar g"],
        correct: 2
    },
    // P6 Q8 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown a two phase mix is found at point",
        answers: ["3", "5", "6", "4"],
        correct: 1
    },
    {
        question: "A reasonable condensing temperature for an air cooled condenser is",
        answers: ["air off condenser + 15 K", "air on to condenser + 15 K", "air off condenser + 30 K", "air on to condenser + 30 K"],
        correct: 1
    },
    {
        question: "A zeotropic blended refrigerant as supplied in a cylinder has",
        answers: ["equal concentrations of each of its component parts", "correct component concentrations at all conditions", "correct vapour but incorrect liquid composition", "correct liquid but incorrect vapour composition"],
        correct: 3
    },
    {
        question: "The refrigerant entering the evaporator should be",
        answers: ["mainly saturated liquid with some vapour present", "mainly saturated vapour with some liquid present", "subcooled liquid", "saturated vapour"],
        correct: 0
    },
    {
        question: "The function of the evaporator is to",
        answers: ["increase pressure and circulate refrigerant", "decrease pressure and regulate refrigerant flow", "reject latent heat and change vapour to liquid", "absorb latent heat and change liquid to vapour"],
        correct: 3
    },
    {
        question: "Which of the following category certificate holders would be required to charge a refrigeration system containing 6.3 kg of R404A",
        answers: ["category 1", "category 2", "category 3", "category 4"],
        correct: 0
    },
    {
        question: "When using a vacuum pump to remove non-condensable gases and moisture from a system the pressure should be reduced to",
        answers: ["below 2 torr", "29 inch vacuum", "29 mm of mercury", "below zero on the compound gauge"],
        correct: 0
    },
    {
        question: "A dirty condenser on an air conditioning system leads to",
        answers: ["higher discharge pressure and higher efficiency", "lower discharge pressure and lower efficiency", "higher discharge pressure and lower efficiency", "lower discharge pressure and higher efficiency"],
        correct: 2
    },
    {
        question: "The function of an expansion device is to",
        answers: ["regulate refrigerant flow and maintain high and low side pressure differences", "prevent excess liquid refrigerant ‘backing up’ in the condenser", "maintain a constant pressure in the evaporator", "ensure the high and low side pressures equalise when the compressor stops"],
        correct: 0
    },
    {
        question: "In a low pressure control, the cut out value is found from",
        answers: ["cut out = cut in – differential", "cut out = cut in + differential", "cut out = differential – cut in", "cut out = differential + cut in"],
        correct: 0
    },
    {
        question: "For a cooling system fitted with automatic leak detection, the minimum interval between leak checks is",
        answers: ["halved", "doubled", "discretionary", "annually"],
        correct: 1
    },
    {
        question: "Which of the following categories relates to waste refrigerant recovered from a system for disposal",
        answers: ["Controlled non-hazardous waste", "Controlled hazardous waste", "Registered non-hazardous waste", "Registered hazardous waste"],
        correct: 1
    },
    {
        question: "Which of the following faults is most likely to lead to compressor motor failure and refrigerant losses associated with its replacement?",
        answers: ["non-condensable gases only in the system", "incorrect refrigerant composition in the system", "air and water vapour in the system", "thermostat bulb loses gas charge"],
        correct: 2
    },

    // ===== Paper 7 =====
    {
        question: "Frosting on the suction line from the evaporator to the compressor indicates that the",
        answers: ["system is undercharged with refrigerant", "system is overcharged with refrigerant", "evaporating temperature is 0°C", "suction line temperature is below 0°C"],
        correct: 3
    },
    {
        question: "The function of a capillary tube restrictor is to control refrigerant flow to the evaporator by",
        answers: ["resistance", "superheat", "subcooling", "pressure"],
        correct: 0
    },
    {
        question: "Which of the following thermostatic expansion valve superheat settings is likely to cause liquid refrigerant damage to the compressor",
        answers: ["0 K", "5 K", "10 K", "15 K"],
        correct: 0
    },
    {
        question: "Which of the following hazards is not likely in a room into which a 20% refrigerant vapour concentration has developed because of leakage",
        answers: ["asphyxiation", "thermal decomposition", "central nervous system effect", "cardiac sensitisation"],
        correct: 1
    },
    {
        question: "Oxygen is not used for pressure testing refrigeration pipework systems because it is described as",
        answers: ["inert", "dormant", "reactive", "proactive"],
        correct: 2
    },
    // P7 Q6 - diagram question (see p-h diagram on paper)
    {
        question: "On the diagram shown, the system discharge pressure is indicated by line",
        answers: ["1,2 and 3", "2,3 and 4", "3,4 and 5", "4,5 and 6"],
        correct: 1
    },
    {
        question: "A cylinder 50% full of R22 is at a pressure of 7 bar (gauge) when the temperature is 15°C. if the temperature was 25°C and the pressure was 7 bar (g), the refrigerant would be a",
        answers: ["superheated vapour", "subcooled liquid", "saturated vapour", "two-phase mixture"],
        correct: 0
    },
    {
        question: "Which of the following terms describes density",
        answers: ["volume per unit mass", "mass per unit volume", "heat content per unit mass", "heat content per unit volume"],
        correct: 1
    },
    {
        question: "A refrigerant is subcooled when",
        answers: ["the indicating sight glass shows green", "the temperature at the expansion valve inlet is lower than the condensing temperature", "condensation is visible on the suction line", "the inlet to the expansion valve is clear and the outlet is frost covered"],
        correct: 1
    },
    {
        question: "Which of the following contributes the most greenhouse gas emissions while providing electrical energy to a refrigeration system?",
        answers: ["solar power generation", "wind power generation", "tidal flow power generation", "gas fired power generation"],
        correct: 3
    },
    {
        question: "the leak test requirements for a non hermetic cooling system containing 450 ETCO₂ refrigerant are every",
        answers: ["3 months", "6 months", "9 months", "12 months"],
        correct: 1
    },
    {
        question: "The allowable pressure (Ps) used to establish pressure testing values for a heat pump with an air cooled condenser is found at a temperature of",
        answers: ["55°C", "43°C", "Ambient", "Ambient + 15°C"],
        correct: 0
    },
    {
        question: "Which of the following is most likely to indicate the site of a refrigerant leak?",
        answers: ["bubbles in the sight glass", "lower than normal suction pressure", "sweating suction line", "oil residues at a mechanical joint"],
        correct: 3
    },
    {
        question: "Which one of the following is the correct method for transporting recovered waste compressor oil back to the company premises?",
        answers: ["record oil type and weight and secure it in vehicle", "record oil quantity and wedge it in vehicle with a toolbox", "record oil quantity, sign it over to your company and secure it in vehicle", "record oil colour, sign it over to your company and wedge it in vehicle"],
        correct: 2
    },
    {
        question: "Which of the following symptoms describes the effect on the compressor of the liquid line drier becoming partially blocked with swarf?",
        answers: ["discharge pressure rises, suction pressure rises", "discharge pressure rises, suction pressure falls", "discharge pressure falls, suction pressure rises", "discharge pressure falls, suction pressure falls"],
        correct: 1
    },
    {
        question: "Which of the following condenser types would run with the highest condensing temperature for the same application?",
        answers: ["natural convection air cooled", "forced convection air cooled", "water cooled", "evaporative"],
        correct: 0
    },
    {
        question: "Which of the following condenser cleaning methods is most likely to cause refrigerant leakage from a finned air cooled condenser?",
        answers: ["brushing with a soft brush", "blowing through with nitrogen", "spraying with a proprietary condenser cleaning fluid", "spraying with an acid based cleaning fluid"],
        correct: 3
    },
    {
        question: "The main function of a TEV is to",
        answers: ["maintain a constant evaporating pressure", "ensure pressure equalisation before compressor start up", "maintain a constant evaporating temperature", "ensure superheated vapour at evaporator outlet"],
        correct: 3
    },
    {
        question: "If and air cooled condenser for an air conditioning system is to be mounted on brackets fixed to a brick wall, which of the following would ensure the best performance in cooling mode?",
        answers: ["south facing wall", "east facing wall", "north facing wall", "west facing wall"],
        correct: 2
    },
    {
        question: "Which of the following systems would indicate that an expansion valve orifice was too small",
        answers: ["clear sight glass, correct superheat", "bubbles in the sight glass, too much superheat", "clear sight glass, too much superheat", "bubbles in the sight glass, correct superheat"],
        correct: 2
    }
];
