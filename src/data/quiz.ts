/**
 * Scholarship quiz bank. Add or rotate questions here.
 * `answer` is the index of the correct option.
 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const QUIZ_DURATION_SECONDS = 10 * 60;
export const QUIZ_MAX_TAB_SWITCHES = 2; // the attempt ends on the 3rd switch

/** Proposed bands ⚠️ confirm with client. Checked top to bottom. */
export const SCHOLARSHIP_BANDS = [
  { min: 18, percent: 20 },
  { min: 15, percent: 15 },
  { min: 12, percent: 10 },
] as const;

export const QUIZ_RULES = {
  appliesTo: 'your Future Wings programme', // ⚠️ confirm which fee it applies to
  validityDays: 30, // ⚠️ confirm
  oneAttemptPerNumber: true,
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: 'q1', question: 'What does DGCA stand for?', options: ['Department of General Civil Airways', 'Directorate General of Civil Aviation', 'Directorate of Government Civil Aircraft', 'Department of Global Civil Aviation'], answer: 1, explanation: "The DGCA is India's civil aviation regulator. It conducts pilot exams and issues licences." },
  { id: 'q2', question: 'What is the minimum total flight time needed for a Commercial Pilot Licence in India?', options: ['100 hours', '150 hours', '200 hours', '250 hours'], answer: 2, explanation: 'The DGCA requires at least 200 hours, including 100 hours as pilot-in-command.' },
  { id: 'q3', question: "Which instrument shows an aircraft's altitude?", options: ['Airspeed indicator', 'Altimeter', 'Turn coordinator', 'Magnetic compass'], answer: 1, explanation: 'The altimeter measures air pressure and converts it into height.' },
  { id: 'q4', question: 'In the aviation phonetic alphabet, the letter "D" is spoken as:', options: ['Dog', 'David', 'Delta', 'Dixie'], answer: 2, explanation: 'Pilots and controllers use the ICAO alphabet: Alfa, Bravo, Charlie, Delta and so on.' },
  { id: 'q5', question: 'A METAR is:', options: ['A navigation chart', 'A routine weather report for an airport', 'An engine check', 'A type of radar'], answer: 1, explanation: 'METARs report the current weather at an airport and are used for flight planning.' },
  { id: 'q6', question: 'Which force acts opposite to thrust?', options: ['Lift', 'Weight', 'Drag', 'Gravity'], answer: 2, explanation: 'The four forces of flight are lift, weight, thrust and drag. Drag resists forward motion.' },
  { id: 'q7', question: 'A wing produces lift mainly because the air pressure above it is:', options: ['Higher than below', 'Lower than below', 'Equal to below', 'Zero'], answer: 1, explanation: 'Lower pressure above the wing and higher pressure below create an upward force.' },
  { id: 'q8', question: 'Which control surface makes the aircraft roll (bank left or right)?', options: ['Rudder', 'Elevator', 'Ailerons', 'Flaps'], answer: 2, explanation: 'Ailerons on the wingtips move in opposite directions to roll the aircraft.' },
  { id: 'q9', question: 'The rudder controls movement around which axis?', options: ['Roll', 'Pitch', 'Yaw', 'None'], answer: 2, explanation: 'The rudder swings the nose left or right, which is called yaw.' },
  { id: 'q10', question: 'The elevator controls:', options: ['Pitch (nose up or down)', 'Roll', 'Yaw', 'Engine power'], answer: 0, explanation: 'The elevator on the tail raises or lowers the nose.' },
  { id: 'q11', question: 'A transponder code of 7700 means:', options: ['Radio failure', 'Hijack', 'General emergency', 'Normal flight'], answer: 2, explanation: '7700 is the emergency code. 7600 is radio failure and 7500 is unlawful interference.' },
  { id: 'q12', question: 'Standard sea-level pressure in the International Standard Atmosphere is:', options: ['1000 hPa', '1013.25 hPa', '1020 hPa', '980 hPa'], answer: 1, explanation: 'Altimeters are set to 1013 hPa when flying at flight levels.' },
  { id: 'q13', question: 'In the standard atmosphere, temperature drops by about how much for every 1,000 feet you climb?', options: ['0.5°C', '2°C', '5°C', '10°C'], answer: 1, explanation: 'The standard lapse rate is about 1.98°C per 1,000 feet.' },
  { id: 'q14', question: 'ICAO stands for:', options: ['International Civil Aviation Organization', 'Indian Civil Aviation Office', 'International Commercial Airline Organization', 'International Council of Air Operators'], answer: 0, explanation: 'ICAO is the UN agency that sets global aviation standards.' },
  { id: 'q15', question: 'Which cloud is linked with thunderstorms?', options: ['Cirrus', 'Stratus', 'Cumulonimbus', 'Altostratus'], answer: 2, explanation: 'Cumulonimbus clouds bring lightning, turbulence, heavy rain and hail.' },
  { id: 'q16', question: 'One nautical mile is equal to about:', options: ['1 km', '1.6 km', '1.852 km', '2.5 km'], answer: 2, explanation: 'Aviation measures distance in nautical miles. One nautical mile is 1.852 km.' },
  { id: 'q17', question: 'An aircraft taking off from Runway 27 is heading roughly:', options: ['North', 'East', 'South', 'West'], answer: 3, explanation: 'Runway numbers are the magnetic heading divided by 10. 27 means about 270°, which is west.' },
  { id: 'q18', question: 'The flight recorders known as "black boxes" are actually painted:', options: ['Black', 'Bright orange', 'Silver', 'Blue'], answer: 1, explanation: "They're bright orange so they're easier to find after an accident." },
  { id: 'q19', question: 'Which medical certificate is required to hold a Commercial Pilot Licence in India?', options: ['Class 3', 'Class 2', 'Class 1', 'No medical needed'], answer: 2, explanation: 'A CPL needs a Class 1 medical. Most students take Class 2 first.' },
  { id: 'q20', question: 'The Vertical Speed Indicator shows:', options: ['Speed through the air', 'Rate of climb or descent', 'Direction of flight', 'Engine temperature'], answer: 1, explanation: 'The VSI shows how fast the aircraft is climbing or descending, in feet per minute.' },
];
