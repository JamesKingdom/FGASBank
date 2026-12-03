const questions = [
    {
        question: "Super heat on a cooling system using a zeotropic refrigerant and an externally equalised T.E.V. is the difference between the temperature at the thermal bulb and the",
        answers: ["refrigerant dew point temperature", "temperature at the equalising line connection", "refrigerant bubble point temperature", "temperature at the suction service valve"],
        correct: 0
    },
    {
        question: "which of the following provides access to system conditions with minimum refrigerant loss to atmosphere",
        answers: ["schraeder valve", "line tap valve", "service valve in the back seat position", "service valve in the front seat position"],
        correct: 2
    },
    {
        question: "which of the following faults could lead to physical damage to the evaporator of a low temperature refrigeration system",
        answers: ["refrigerant under-charge", "refrigerant overcharge", "defrost time initiation failure", "defrost time termination failure"],
        correct: 3
    },
    {
        question: "Which of the following defrost methods is most likely to lead to refrigerant leakages to atmosphere?",
        answers: ["hot gas", "saturated (cold) gas", "electric", "manual"],
        correct: 3
    },
    {
        question: "Heat addition which causes a change in temperature but not in phase is called",
        answers: ["latent heat", "sensible heat", "longwave radiation", "convective heat"],
        correct: 1
    },
    {
        question: "the standard unit of mass is",
        answers: ["kilojoule", "kilogramme", "kilocalorie", "kilonewton"],
        correct: 1
    },
    {
        question: "One feature of a capillary tube restrictor is that it will",
        answers: ["provide superheated vapour at evaporator outlet regardless of loading", "maintain a constant evaporating temperature regardless of loading", "equalise pressure during an off cycle to allow the use of low torque motors", "maintain a constant evaporating pressure regardless of loading"],
        correct: 2
    },
    {
        question: "Units of specific heat capacity are",
        answers: ["kJ/kgK", "°C/kgK", "kW/kg°C", "kN/m²"],
        correct: 0
    },
    {
        question: "A super heated vapour is 100% vapour",
        answers: ["at its saturation temperature", "heated above its saturation temperature", "cooled below its saturation temperature", "heated to a very high temperature"],
        correct: 1
    },
    {
        question: "As evaporating temperature decreases from 0 °C to -20 °C cooling capacity",
        answers: ["increases and the rate of frosting decreases", "increases and the rate of frosting increases", "decreases and the rate of frosting increases", "decreases and the rate of frosting decreases"],
        correct: 2
    },
    {
        question: "The refrigerant designated as R410a is",
        answers: ["an azeotropic blend", "a zeotropic blend", "an HCFC blend", "a CFC blend"],
        correct: 1
    },
    {
        question: "Heat addition which causes a change in phase but not in temperature is called?",
        answers: ["Latent heat", "Sensible heat", "Specific heat", "Convective heat"],
        correct: 0
    },
    {
        question: "The function of a thermostatic expansion valve is to",
        answers: ["Provide superheated vapour at evaporator outlet regardless of loading", "Maintain a constant evaporator temperature regardless of loading", "Equalise pressure during an off cycle to allow the use of low torque motors", "Maintain a constant evaporating pressure regardless of loading"],
        correct: 0
    },
    {
        question: "Which of the below is the correct ratio for calculating a safe fill weight for a recovery cylinder using the virgin weights stamped on the cylinder neck?",
        answers: ["60%", "70%", "80%", "90%"],
        correct: 2
    },
    {
        question: "Which of the following is a reasonable differential temperature for the indoor unit of a split A/C?",
        answers: ["5K", "10K", "15K", "20K"],
        correct: 1
    },
    {
        question: "Which of the following explains the process known as 'glide' associated with zeotropic refrigerant blends?",
        answers: ["Non turbulent flow in the evaporator.", "Temperature increase between start and end of evaporator.", "Method of discharge line oil separation.", "Flow through horizontal liquid line."],
        correct: 1
    },
    {
        question: "Which of the following refrigerants is subject to control under the Montreal Protocol?",
        answers: ["HC", "CFC", "HCFC", "HFC"],
        correct: 1
    },
    {
        question: "Which of the following refrigerants has the highest Global Warming Impact?",
        answers: ["R22", "R134a", "R290", "R404a"],
        correct: 3
    },
    {
        question: "Which of the following refrigerants has the lowest Global Warming Impact?",
        answers: ["R22", "R134a", "R290", "R404a"],
        correct: 2
    },
    {
        question: "What would cause a reduction in the efficiency of a cooling plant?",
        answers: ["High pressure ratio.", "Small clearance volume in the compressor.", "Low pressure ratio.", "Low suction flange temperature."],
        correct: 3
    },
    {
        question: "When the allowable pressure (Ps) for a refrigerant is 25 bar g then the safest nitrogen pressure regulator to use for strength testing to the maximum permitted by BS EN 378 is",
        answers: ["20 bar g", "30 bar g", "40 bar g", "50 bar g"],
        correct: 2
    },
    {
        question: "Fittings for acetylene hoses can be identified",
        answers: ["by right hand threads", "by their maroon marking", "by grooves on the nut faces", "because the nuts have 8 sides not 6"],
        correct: 2
    },
    {
        question: "Which of the following pipe sizes is most likely to fail when strength tested with oxygen free nitrogen",
        answers: ["¼ inch", "½ inch", "1 ¼ inch", "2 ¼ inch"],
        correct: 3
    },
    {
        question: "Which of the following faults could lead to physical damage to the evaporator during an electric defrost cycle?",
        answers: ["evaporator pressure regulator fails in the open position", "liquid line solenoid valve fails in open position", "crankcase pressure regulating valve fails in open position", "thermostatic expansion valve fails in open position"],
        correct: 1
    },
    {
        question: "Refrigerant blends which have more than one saturation temperature at any given pressure are described as",
        answers: ["azeotropic", "zeotropic", "isotropic", "polytropic"],
        correct: 1
    },
    {
        question: "which of the following is the correct unit of absolute temperature",
        answers: ["degrees Celsius", "degrees Fahrenheit", "degrees Kelvin", "degrees twaddle"],
        correct: 2
    },
    {
        question: "on the diagram shown, a sub cooled liquid is found at point",
        answers: ["1", "2", "4", "3"],
        correct: 2
    },
    {
        question: "On the diagram shown a saturated liquid is found at point",
        answers: ["1", "2", "3", "4"],
        correct: 2
    },
    {
        question: "Sweating on the surface of an evaporator indicates that the",
        answers: ["the system is undercharged with refrigerant", "the system is overcharged with refrigerant", "evaporating temperature is below the dewpoint", "evaporating temperature is above the dewpoint"],
        correct: 2
    },
    {
        question: "Which of the following has the lowest GWP",
        answers: ["R134a", "R290", "R404a", "R22"],
        correct: 1
    },
    {
        question: "Specific enthalpy can also be described as heat content per unit",
        answers: ["temperature", "time", "mass", "volume"],
        correct: 2
    },
    {
        question: "Which of the following refrigerants is most likely to suffer from changes in its composition after leakage from a static system",
        answers: ["R22", "R134a", "R245fa", "R407c"],
        correct: 3
    },
    {
        question: "Which of the following refrigerant conditions will provide a clear liquid line sight glass",
        answers: ["saturated liquid and saturated vapour", "saturated two phase mixture", "subcooled liquid", "superheated liquid"],
        correct: 2
    },
    {
        question: "which of the following environmental issues is addressed by the Kyoto protocol",
        answers: ["ozone depletion", "volatile organic compounds", "climate change", "heavy oil particulates"],
        correct: 2
    },
    {
        question: "Which of the following conditions is most likely to indicate imminent compressor motor failure on a blast freezer system, the compressor body is",
        answers: ["frosted", "cool to touch", "warm", "too hot to touch"],
        correct: 3
    },
    {
        question: "which of the following is most likely to cause the evaporator of an unprotected water chiller to freeze solid",
        answers: ["refrigerant undercharge", "refrigerant overcharge", "higher than normal waterside temperature", "lower than normal water side temperature"],
        correct: 3
    },
    {
        question: "Which of the following superheat settings is likely to cause a system hermetic compressor to run continuously and over heat",
        answers: ["5K", "10K", "15K", "20K"],
        correct: 3
    },
    {
        question: "Which of the following is classified as an ozone depleting substance",
        answers: ["R22", "R134a", "R600a", "R744"],
        correct: 0
    },
    {
        question: "Which of the following refrigeration hazards can make an effected person feel high",
        answers: ["asphyxiation", "thermal decomposition", "central nervous system effect", "cardiac sensitisation"],
        correct: 2
    },
    {
        question: "Which of the following formulae is used to work out the nitrogen pressure for strength testing a system to BS EN 378",
        answers: ["0.75 x Ps", "1 x Ps", "1.3 x Ps", "1.5 x Ps"],
        correct: 2
    },
    {
        question: "What is the minimum F Gas Category qualfiication required for recovering refrigerant from a small commercial system with 2.5kg charge?",
        answers: ["i", "ii", "iii", "iv"],
        correct: 2
    },
    {
        question: "What formula is ued to work out the nItrogen pressure for strength testing air conditioning systems to BS EN378?",
        answers: ["0.75 x PS", "1 x PS", "1.43 x PS", "1.5 x PS"],
        correct: 2
    },
    {
        question: "Which of the following refrigerants has the lowest Ozone Depleting Potential?",
        answers: ["R22", "R408A", "R409A", "R717"],
        correct: 3
    },
    {
        question: "Which of the following is most likely to increase refrigerant leakage potential from an Air Conditioning system? Excessive",
        answers: ["Expansion valve superheat.", "Liquid line sub-cooling.", "Discharge vapour superheat.", "Expansion line sub-cooling."],
        correct: 2
    },
    {
        question: "What is the fill ratio for a waste refrigerant cylinder?",
        answers: ["60%", "70%", "80%", "90%"],
        correct: 2
    },
    {
        question: "Which of the following is not a cooling system compressor?",
        answers: ["Reciprocating.", "Rotary.", "Scroll.", "Hermetic."],
        correct: 1
    },
    {
        question: "Which of the following has the greatest refrigerant leakage potential?",
        answers: ["Open compressor.", "Scroll Compressor.", "Hermetic compressor.", "Semi-hermetic compressor."],
        correct: 0
    },
    {
        question: "A reasonable evaporating temperature for a forced air cooling evaporator is?",
        answers: ["Air off evaporator + 10K", "Air on evaporator + 10K", "Air off evaporator - 10K", "Air on evaporator - 10K"],
        correct: 3
    },
    {
        question: "What is the required action when a leaking flare is discovered during pressure testing with oxygen free nitrogen?",
        answers: ["Make a note to alert the operator of the need for future attention.", "Continue with the test and re-check in 14 days.", "Tighten the flare nut to stop the leak and continue with the test.", "Vent the nitrogen to below 5 bar, tighten the nut then continue."],
        correct: 3
    },
    {
        question: "Which of the following is needed to ensure the safety of engineers working in a basement plant room after a large release of refrigerant ?",
        answers: ["All windows must be open.", "Canister respirators.", "Fans.", "Breathing apparatus."],
        correct: 3
    },
    {
        question: "Which of the following conditions impairs the function of a compressor ?",
        answers: ["High suction superheat.", "Low suction superheat.", "Low condensing temperature.", "High volume flow rate."],
        correct: 1
    },
    {
        question: "Which of the following thermal bulb locations allows a thermostatic expansion valve to function correctly ?",
        answers: ["Clamped to the liquid line", "Clamped to the suction line", "Clamped to the discharge line", "Clamped to the expansion line"],
        correct: 1
    },
    {
        question: "What is the condition of R410A in a liquid line at a pressure of 25 bar when the temperature is 35°C ?",
        answers: ["Superheated vapour.", "Saturated vapour.", "Two phase mixture.", "Sub-cooled liquid."],
        correct: 3
    },
    {
        question: "Which of the following is a reasonable differential temperature for the outdoor unit of a split A/C ?",
        answers: ["5K", "10K", "15K", "20K"],
        correct: 2
    },
    {
        question: "Which of the following does not contribute to indirect global warming ?",
        answers: ["High plant cooling capacity.", "High COP.", "Low volumetric efficiency.", "Refrigerant leakage"],
        correct: 3
    },
    {
        question: "Which of the following is likely to cause a walk in coldroom to short cycle on low pressure control ?",
        answers: ["Refrigerant loss.", "Lengthy door openings.", "High fresh produce intake.", "Condenser fan failure."],
        correct: 0
    },
    {
        question: "Which of the following refrigerants must be charged into a system in the liquid phase ?",
        answers: ["R134a.", "R417A.", "R507.", "R717."],
        correct: 1
    },
    {
        question: "Which of the following is the most likely location of a small leak from the liquid receiver ?",
        answers: ["The point at which the condenser feed is brazed to the receiver.", "The point where the liquid line is brazed to the service valve outlet.", "From the service port cap on the back seat valve.", "Around the insert on the fusible plug."],
        correct: 3
    }
];
