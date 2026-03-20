/**
 * mock-registrations.ts
 * Realistic registration data mirroring the actual form submission shape.
 * Each entry is what the DB would return for a completed registration.
 * Replace with real API calls — the types stay identical.
 */

export type CourseSlug = "warehouse" | "data-entry" | "supply-chain";
export type RegStatus  = "pending" | "under-review" | "approved" | "rejected" | "waitlisted";

export type Registration = {
  id:               string;
  submittedAt:      string;        // ISO date string
  course:           CourseSlug;
  status:           RegStatus;
  // Basic
  firstName:        string;
  lastName:         string;
  mobile:           string;
  email:            string;
  gender:           string;
  dob:              string;
  // Address
  state:            string;
  district:         string;
  tehsil:           string;
  cityVillage:      string;
  currentAddress:   string;
  // Qualification
  educationLevel:   string;
  completionStatus: string;
  instituteName:    string;
  // Other Info
  employmentStatus: string;
  employmentType:   string;
  workedFlipkart:   string;
  internFlipkart:   string;
  // Preferences
  relocate:         string;
  offlineAvailable: string;
  ojtLocation:      string;
  ojtState:         string;
  ojtDistrict:      string;
};

// ── Helpers ────────────────────────────────────────────────────────────────
const names = [
  ["Rahul",   "Verma"  ], ["Priya",   "Sharma"  ], ["Amit",    "Kumar"   ],
  ["Sneha",   "Patel"  ], ["Vikram",  "Singh"   ], ["Anjali",  "Gupta"   ],
  ["Ravi",    "Yadav"  ], ["Pooja",   "Mehta"   ], ["Suresh",  "Nair"    ],
  ["Kavitha", "Reddy"  ], ["Deepak",  "Joshi"   ], ["Nisha",   "Iyer"    ],
  ["Arjun",   "Pillai" ], ["Sunita",  "Das"     ], ["Manish",  "Mishra"  ],
  ["Rekha",   "Tiwari" ], ["Arun",    "Chandra" ], ["Meera",   "Nambiar" ],
  ["Kiran",   "Bose"   ], ["Sanjay",  "Kaur"    ], ["Lalitha", "Menon"   ],
  ["Tarun",   "Dutta"  ], ["Geeta",   "Rao"     ], ["Venkat",  "Naidu"   ],
  ["Bindu",   "Krishnan"],["Manoj",   "Ghosh"   ], ["Swati",   "Pandey"  ],
  ["Harish",  "Rane"   ], ["Divya",   "Kulkarni"], ["Naveen",  "Pillai"  ],
  ["Reshma",  "Shetty" ], ["Sunil",   "Hegde"   ], ["Ananya",  "Bhat"    ],
  ["Girish",  "Salian" ], ["Sindhu",  "Mallya"  ], ["Rohan",   "Pai"     ],
  ["Usha",    "Naik"   ], ["Ajay",    "Shenoy"  ], ["Lakshmi", "Acharya" ],
  ["Nikhil",  "Kamath" ],
];

const courses: CourseSlug[] = ["warehouse", "data-entry", "supply-chain"];
const statuses: RegStatus[]  = ["pending", "under-review", "approved", "rejected", "waitlisted"];

const stateDistricts: [string, string, string, string][] = [
  ["Karnataka",       "Bengaluru",          "FC-BLR-01", "Bengaluru, Hoskote"          ],
  ["Maharashtra",     "Mumbai Suburban",    "FC-MUM-01", "Bhiwandi (Mumbai Metro)"     ],
  ["Delhi",           "North Delhi",        "FC-DEL-01", "Bilaspur (Delhi NCR)"        ],
  ["Telangana",       "Hyderabad",          "FC-HYD-01", "Maheshwaram, Hyderabad"      ],
  ["Tamil Nadu",      "Chennai",            "FC-CHE-01", "Sriperumbudur, Chennai"      ],
  ["West Bengal",     "Howrah",             "FC-KOL-01", "Uluberia, Kolkata"           ],
  ["Uttar Pradesh",   "Lucknow",            "FC-LKO-01", "Lucknow, Uttar Pradesh"      ],
  ["Gujarat",         "Ahmedabad",          "FC-AHM-01", "Ahmedabad, Gujarat"          ],
  ["Rajasthan",       "Jaipur",             "FC-JAI-01", "Jaipur, Rajasthan"           ],
  ["Bihar",           "Patna",              "FC-PAT-01", "Patna, Bihar"                ],
];

const educationLabels: Record<string, string> = {
  below_10: "Below Class 10", class_10: "Class 10 (SSC)",
  class_12: "Class 12 (HSC)", iti: "ITI / Vocational",
  diploma: "Diploma", graduate: "Graduate (UG)", post_grad: "Post Graduate",
};

const empStatusLabels: Record<string, string> = {
  unemployed: "Unemployed", student: "Student",
  employed_full: "Employed (Full-time)", employed_part: "Employed (Part-time)",
  self_employed: "Self-employed", homemaker: "Homemaker",
};

const genders  = ["Male", "Female", "Other"];
const edus     = Object.keys(educationLabels);
const empStats = Object.keys(empStatusLabels);

function pad(n: number, z = 5) { return String(n).padStart(z, "0"); }

function daysAgo(d: number): string {
  const dt = new Date(Date.now() - d * 86400_000);
  return dt.toISOString();
}

// ── Generate ──────────────────────────────────────────────────────────────
export const MOCK_REGISTRATIONS: Registration[] = Array.from({ length: 80 }, (_, i) => {
  const [fn, ln]        = names[i % names.length];
  const [state, dist, ojtKey, ojtLoc] = stateDistricts[i % stateDistricts.length];
  const course          = courses[i % courses.length];
  const status          = i < 5 ? "pending"
                        : i < 18 ? "under-review"
                        : i < 50 ? "approved"
                        : i < 60 ? "rejected"
                        : "waitlisted";
  return {
    id:               `REG-${pad(i + 1)}`,
    submittedAt:      daysAgo(Math.floor(i * 1.3)),
    course,
    status,
    firstName:        fn,
    lastName:         ln,
    mobile:           `98${String(7000000 + i * 7).padStart(8, "0")}`,
    email:            `${fn.toLowerCase()}.${ln.toLowerCase()}${i + 1}@email.com`,
    gender:           genders[i % 3],
    dob:              `19${88 + (i % 12)}-${String((i % 12) + 1).padStart(2, "0")}-${String((i % 28) + 1).padStart(2, "0")}`,
    state,
    district:         dist,
    tehsil:           ["Central", "North", "South", "East", "West"][i % 5],
    cityVillage:      ["Andheri", "Whitefield", "Gomti Nagar", "Banjara Hills", "Salt Lake"][i % 5],
    currentAddress:   `${i + 10}, Main Road, ${dist}`,
    educationLevel:   edus[i % edus.length],
    completionStatus: ["completed", "pursuing", "discontinued"][i % 3],
    instituteName:    ["Delhi University", "Pune Institute of Tech", "IIT Madras", "IGNOU", "Local College"][i % 5],
    employmentStatus: empStats[i % empStats.length],
    employmentType:   ["salaried", "contract", "business", "na"][i % 4],
    workedFlipkart:   i % 4 === 0 ? "yes" : "no",
    internFlipkart:   i % 6 === 0 ? "yes" : "no",
    relocate:         i % 3 === 0 ? "no" : "yes",
    offlineAvailable: "yes",
    ojtLocation:      ojtKey,
    ojtState:         state,
    ojtDistrict:      dist,
  };
});

// ── Lookups ────────────────────────────────────────────────────────────────
export function getRegistrationById(id: string): Registration | undefined {
  return MOCK_REGISTRATIONS.find((r) => r.id === id);
}

export const COURSE_LABELS: Record<CourseSlug, string> = {
  "warehouse":    "Warehouse Training",
  "data-entry":   "Data Entry Program",
  "supply-chain": "Supply Chain Operations",
};

export const STATUS_CONFIG: Record<RegStatus, { label: string; color: string; bg: string }> = {
  "pending":      { label: "Pending",       color: "#f59e0b", bg: "#fffbeb" },
  "under-review": { label: "Under Review",  color: "#3b82f6", bg: "#eff6ff" },
  "approved":     { label: "Approved",      color: "#10b981", bg: "#ecfdf5" },
  "rejected":     { label: "Rejected",      color: "#ef4444", bg: "#fef2f2" },
  "waitlisted":   { label: "Waitlisted",    color: "#8b5cf6", bg: "#f5f3ff" },
};

export const COURSE_COLOR: Record<CourseSlug, { color: string; bg: string }> = {
  "warehouse":    { color: "#2874F0", bg: "#eff6ff" },
  "data-entry":   { color: "#06B6D4", bg: "#ecfeff" },
  "supply-chain": { color: "#f59e0b", bg: "#fffbeb" },
};

export function formatEducation(key: string) { return educationLabels[key] ?? key; }
export function formatEmpStatus(key: string) { return empStatusLabels[key] ?? key; }
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
