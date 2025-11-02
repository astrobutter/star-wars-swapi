export const SPECIES_ACCENT_MAP = {
  "1":  "bg-slate-800 text-amber-100 ring-1 ring-slate-400/40",   // Human
  "2":  "bg-zinc-900 text-emerald-300 ring-1 ring-emerald-500/40", // Droid
  "3":  "bg-amber-900 text-stone-100 ring-1 ring-amber-500/40",    // Wookiee
  "4":  "bg-emerald-900 text-emerald-100 ring-1 ring-emerald-400/40", // Rodian
  "5":  "bg-lime-900 text-lime-100 ring-1 ring-lime-400/40",       // Hutt
  "6":  "bg-green-900 text-green-100 ring-1 ring-green-400/40",
  "7":  "bg-lime-950 text-lime-200 ring-1 ring-lime-500/40",
  "8":  "bg-cyan-900 text-cyan-100 ring-1 ring-cyan-400/40",
  "9":  "bg-orange-900 text-amber-100 ring-1 ring-orange-400/40",
  "10": "bg-stone-800 text-stone-100 ring-1 ring-stone-400/40",
  "11": "bg-teal-900 text-teal-100 ring-1 ring-teal-400/40",
  "12": "bg-purple-900 text-purple-100 ring-1 ring-purple-400/40",
  "13": "bg-sky-900 text-sky-100 ring-1 ring-sky-400/40",
  "14": "bg-amber-950 text-amber-100 ring-1 ring-amber-500/40",
  "15": "bg-fuchsia-900 text-fuchsia-100 ring-1 ring-fuchsia-400/40",
  "16": "bg-indigo-900 text-indigo-100 ring-1 ring-indigo-400/40",
  "17": "bg-yellow-900 text-yellow-100 ring-1 ring-yellow-400/40",
  "18": "bg-rose-900 text-rose-100 ring-1 ring-rose-400/40",
  "19": "bg-red-900 text-red-100 ring-1 ring-red-400/40",
  "20": "bg-slate-900 text-slate-100 ring-1 ring-slate-400/40",
  "21": "bg-emerald-950 text-emerald-200 ring-1 ring-emerald-500/40",
  "22": "bg-zinc-800 text-zinc-100 ring-1 ring-zinc-400/40",
  "23": "bg-blue-900 text-blue-100 ring-1 ring-blue-400/40",
  "24": "bg-stone-900 text-stone-100 ring-1 ring-stone-400/40",
  "25": "bg-teal-950 text-teal-200 ring-1 ring-teal-500/40",
  "26": "bg-sky-950 text-sky-200 ring-1 ring-sky-500/40",
  "27": "bg-cyan-950 text-cyan-200 ring-1 ring-cyan-500/40",
  "28": "bg-purple-950 text-purple-200 ring-1 ring-purple-500/40",
  "29": "bg-fuchsia-950 text-fuchsia-200 ring-1 ring-fuchsia-500/40",
  "30": "bg-indigo-950 text-indigo-200 ring-1 ring-indigo-500/40",
  "31": "bg-amber-800 text-amber-100 ring-1 ring-amber-400/40",
  "32": "bg-lime-800 text-lime-100 ring-1 ring-lime-400/40",
  "33": "bg-green-800 text-green-100 ring-1 ring-green-400/40",
  "34": "bg-yellow-800 text-yellow-100 ring-1 ring-yellow-400/40",
  "35": "bg-rose-800 text-rose-100 ring-1 ring-rose-400/40",
  "36": "bg-red-800 text-red-100 ring-1 ring-red-400/40",
  "37": "bg-blue-800 text-blue-100 ring-1 ring-blue-400/40",
};

export const speciesAccent = (specie) => {
    const specieId = specie?.match(/\/(\d+)\/?$/)?.[1];
    return specieId? SPECIES_ACCENT_MAP[specieId] : 'bg-slate-900 text-slate-100 ring-1 ring-slate-400/40';    
}