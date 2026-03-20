/**
 * mock-data.ts — Static reference data for all form dropdowns.
 * Replace individual exports with API calls when backend is ready.
 * The exported function signatures stay identical — no component changes needed.
 */

export type SelectOption   = { value: string; label: string };
export type State          = SelectOption;
export type District       = SelectOption & { stateValue: string };
export type OjtLocation    = SelectOption & { state: string; district: string };

// ── Indian States ─────────────────────────────────────────────────────────────
export const STATES: State[] = [
  { value: "AP", label: "Andhra Pradesh"    },
  { value: "AR", label: "Arunachal Pradesh" },
  { value: "AS", label: "Assam"             },
  { value: "BR", label: "Bihar"             },
  { value: "CG", label: "Chhattisgarh"      },
  { value: "DL", label: "Delhi"             },
  { value: "GA", label: "Goa"               },
  { value: "GJ", label: "Gujarat"           },
  { value: "HR", label: "Haryana"           },
  { value: "HP", label: "Himachal Pradesh"  },
  { value: "JH", label: "Jharkhand"         },
  { value: "KA", label: "Karnataka"         },
  { value: "KL", label: "Kerala"            },
  { value: "MP", label: "Madhya Pradesh"    },
  { value: "MH", label: "Maharashtra"       },
  { value: "MN", label: "Manipur"           },
  { value: "ML", label: "Meghalaya"         },
  { value: "MZ", label: "Mizoram"           },
  { value: "NL", label: "Nagaland"          },
  { value: "OD", label: "Odisha"            },
  { value: "PB", label: "Punjab"            },
  { value: "RJ", label: "Rajasthan"         },
  { value: "SK", label: "Sikkim"            },
  { value: "TN", label: "Tamil Nadu"        },
  { value: "TG", label: "Telangana"         },
  { value: "TR", label: "Tripura"           },
  { value: "UP", label: "Uttar Pradesh"     },
  { value: "UK", label: "Uttarakhand"       },
  { value: "WB", label: "West Bengal"       },
];

// ── Districts ─────────────────────────────────────────────────────────────────
export const DISTRICTS: District[] = [
  // Andhra Pradesh
  { value: "AP-VIZ", label: "Visakhapatnam",    stateValue: "AP" },
  { value: "AP-VJA", label: "Vijayawada",        stateValue: "AP" },
  { value: "AP-GNT", label: "Guntur",            stateValue: "AP" },
  { value: "AP-KDP", label: "Kadapa",            stateValue: "AP" },
  { value: "AP-KNL", label: "Kurnool",           stateValue: "AP" },
  // Bihar
  { value: "BR-PAT", label: "Patna",             stateValue: "BR" },
  { value: "BR-GAY", label: "Gaya",              stateValue: "BR" },
  { value: "BR-MUZ", label: "Muzaffarpur",       stateValue: "BR" },
  { value: "BR-BHG", label: "Bhagalpur",         stateValue: "BR" },
  { value: "BR-DRB", label: "Darbhanga",         stateValue: "BR" },
  // Delhi
  { value: "DL-CEN", label: "Central Delhi",     stateValue: "DL" },
  { value: "DL-EAS", label: "East Delhi",        stateValue: "DL" },
  { value: "DL-NOR", label: "North Delhi",       stateValue: "DL" },
  { value: "DL-NEW", label: "New Delhi",         stateValue: "DL" },
  { value: "DL-SOU", label: "South Delhi",       stateValue: "DL" },
  { value: "DL-WES", label: "West Delhi",        stateValue: "DL" },
  // Gujarat
  { value: "GJ-AHM", label: "Ahmedabad",         stateValue: "GJ" },
  { value: "GJ-SUR", label: "Surat",             stateValue: "GJ" },
  { value: "GJ-VAD", label: "Vadodara",          stateValue: "GJ" },
  { value: "GJ-RAJ", label: "Rajkot",            stateValue: "GJ" },
  // Haryana
  { value: "HR-GRG", label: "Gurugram",          stateValue: "HR" },
  { value: "HR-FAR", label: "Faridabad",         stateValue: "HR" },
  { value: "HR-AMB", label: "Ambala",            stateValue: "HR" },
  { value: "HR-KRN", label: "Karnal",            stateValue: "HR" },
  { value: "HR-HIS", label: "Hisar",             stateValue: "HR" },
  // Karnataka
  { value: "KA-BLR", label: "Bengaluru",         stateValue: "KA" },
  { value: "KA-MYS", label: "Mysuru",            stateValue: "KA" },
  { value: "KA-HUB", label: "Hubballi-Dharwad",  stateValue: "KA" },
  { value: "KA-MAN", label: "Mangaluru",         stateValue: "KA" },
  { value: "KA-TUM", label: "Tumakuru",          stateValue: "KA" },
  // Maharashtra
  { value: "MH-MUM", label: "Mumbai City",       stateValue: "MH" },
  { value: "MH-MUS", label: "Mumbai Suburban",   stateValue: "MH" },
  { value: "MH-PUN", label: "Pune",              stateValue: "MH" },
  { value: "MH-NAG", label: "Nagpur",            stateValue: "MH" },
  { value: "MH-NAS", label: "Nashik",            stateValue: "MH" },
  { value: "MH-AUR", label: "Aurangabad",        stateValue: "MH" },
  // Rajasthan
  { value: "RJ-JAI", label: "Jaipur",            stateValue: "RJ" },
  { value: "RJ-JOD", label: "Jodhpur",           stateValue: "RJ" },
  { value: "RJ-UDA", label: "Udaipur",           stateValue: "RJ" },
  { value: "RJ-KOT", label: "Kota",              stateValue: "RJ" },
  { value: "RJ-AJM", label: "Ajmer",             stateValue: "RJ" },
  // Tamil Nadu
  { value: "TN-CHE", label: "Chennai",           stateValue: "TN" },
  { value: "TN-COI", label: "Coimbatore",        stateValue: "TN" },
  { value: "TN-MAD", label: "Madurai",           stateValue: "TN" },
  { value: "TN-TRI", label: "Tiruchirappalli",   stateValue: "TN" },
  { value: "TN-SLM", label: "Salem",             stateValue: "TN" },
  // Telangana
  { value: "TG-HYD", label: "Hyderabad",         stateValue: "TG" },
  { value: "TG-WAR", label: "Warangal",          stateValue: "TG" },
  { value: "TG-NIZ", label: "Nizamabad",         stateValue: "TG" },
  { value: "TG-KAR", label: "Karimnagar",        stateValue: "TG" },
  // Uttar Pradesh
  { value: "UP-LKO", label: "Lucknow",           stateValue: "UP" },
  { value: "UP-KAN", label: "Kanpur",            stateValue: "UP" },
  { value: "UP-AGB", label: "Agra",              stateValue: "UP" },
  { value: "UP-VAR", label: "Varanasi",          stateValue: "UP" },
  { value: "UP-NOI", label: "Noida (Gautam Buddh Nagar)", stateValue: "UP" },
  { value: "UP-GZB", label: "Ghaziabad",         stateValue: "UP" },
  { value: "UP-MER", label: "Meerut",            stateValue: "UP" },
  // West Bengal
  { value: "WB-KOL", label: "Kolkata",           stateValue: "WB" },
  { value: "WB-SLG", label: "Siliguri (Darjeeling / Jalpaiguri)", stateValue: "WB" },
  { value: "WB-HWH", label: "Howrah",            stateValue: "WB" },
  { value: "WB-DRG", label: "Durgapur (Paschim Bardhaman)", stateValue: "WB" },
  { value: "WB-ASN", label: "Asansol",           stateValue: "WB" },
];

/** Returns districts filtered by state — used for dependent dropdown. */
export function getDistrictsByState(stateValue: string): District[] {
  if (!stateValue) return [];
  return DISTRICTS.filter((d) => d.stateValue === stateValue);
}

// ── OJT Locations ─────────────────────────────────────────────────────────────
export const OJT_LOCATIONS: OjtLocation[] = [
  { value: "FC-BLR-01", label: "Flipkart FC — Bengaluru, Hoskote",          state: "KA", district: "KA-BLR" },
  { value: "FC-BLR-02", label: "Flipkart FC — Bengaluru, Devanahalli",      state: "KA", district: "KA-BLR" },
  { value: "FC-MUM-01", label: "Flipkart FC — Bhiwandi (Mumbai Metro)",      state: "MH", district: "MH-MUS" },
  { value: "FC-DEL-01", label: "Flipkart FC — Bilaspur (Delhi NCR)",         state: "HR", district: "HR-GRG" },
  { value: "FC-DEL-02", label: "Flipkart FC — Kundli (Delhi NCR)",           state: "HR", district: "HR-GRG" },
  { value: "FC-HYD-01", label: "Flipkart FC — Maheshwaram, Hyderabad",      state: "TG", district: "TG-HYD" },
  { value: "FC-CHE-01", label: "Flipkart FC — Sriperumbudur, Chennai",      state: "TN", district: "TN-CHE" },
  { value: "FC-KOL-01", label: "Flipkart FC — Uluberia, Kolkata",           state: "WB", district: "WB-HWH" },
  { value: "FC-LKO-01", label: "Flipkart FC — Lucknow, Uttar Pradesh",      state: "UP", district: "UP-LKO" },
  { value: "FC-AHM-01", label: "Flipkart FC — Ahmedabad, Gujarat",          state: "GJ", district: "GJ-AHM" },
  { value: "FC-JAI-01", label: "Flipkart FC — Jaipur, Rajasthan",           state: "RJ", district: "RJ-JAI" },
  { value: "FC-PAT-01", label: "Flipkart FC — Patna, Bihar",                state: "BR", district: "BR-PAT" },
];

/** Returns State label for a selected OJT location. */
export function getOjtStateLabel(locationValue: string): string {
  const loc   = OJT_LOCATIONS.find((l) => l.value === locationValue);
  const state = STATES.find((s) => s.value === loc?.state);
  return state?.label ?? "";
}

/** Returns District label for a selected OJT location. */
export function getOjtDistrictLabel(locationValue: string): string {
  const loc  = OJT_LOCATIONS.find((l) => l.value === locationValue);
  const dist = DISTRICTS.find((d) => d.value === loc?.district);
  return dist?.label ?? "";
}

// ── Dropdown option sets ──────────────────────────────────────────────────────
export const GENDER_OPTIONS: SelectOption[] = [
  { value: "male",   label: "Male"             },
  { value: "female", label: "Female"           },
  { value: "other",  label: "Other"            },
  { value: "prefer_not", label: "Prefer not to say" },
];

export const EDUCATION_OPTIONS: SelectOption[] = [
  { value: "below_10",  label: "Below Class 10"     },
  { value: "class_10",  label: "Class 10 (SSC / SSLC)" },
  { value: "class_12",  label: "Class 12 (HSC / Intermediate)" },
  { value: "iti",       label: "ITI / Vocational"   },
  { value: "diploma",   label: "Diploma"             },
  { value: "graduate",  label: "Graduate (UG — BA / BSc / BCom / BE)" },
  { value: "post_grad", label: "Post Graduate (MA / MSc / MBA)" },
];

export const COMPLETION_STATUS_OPTIONS: SelectOption[] = [
  { value: "completed",    label: "Completed"              },
  { value: "pursuing",     label: "Currently Pursuing"     },
  { value: "discontinued", label: "Discontinued / Dropped" },
];

export const EMPLOYMENT_STATUS_OPTIONS: SelectOption[] = [
  { value: "employed_full",  label: "Employed — Full-time"  },
  { value: "employed_part",  label: "Employed — Part-time"  },
  { value: "self_employed",  label: "Self-employed / Business" },
  { value: "unemployed",     label: "Unemployed"             },
  { value: "student",        label: "Student"                },
  { value: "homemaker",      label: "Homemaker"              },
];

export const EMPLOYMENT_TYPE_OPTIONS: SelectOption[] = [
  { value: "salaried",  label: "Salaried"                   },
  { value: "contract",  label: "Contract / Freelance"       },
  { value: "business",  label: "Own Business"               },
  { value: "na",        label: "Not Applicable"             },
];

export const YES_NO_OPTIONS: SelectOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no",  label: "No"  },
];
