export type Palabra = { w: string; t: number; k?: boolean };
export type Frase = { desde: number; hasta: number; palabras: Palabra[] };

// Tiempos sacados de la transcripción palabra a palabra del audio
export const FRASES: Frase[] = [
 {
  "desde": 0.0,
  "hasta": 1.85,
  "palabras": [
   {
    "w": "La",
    "t": 0.0
   },
   {
    "w": "palabra",
    "t": 0.12
   },
   {
    "w": "de",
    "t": 0.38
   },
   {
    "w": "Dios",
    "t": 0.62
   },
   {
    "w": "dice",
    "t": 0.84
   },
   {
    "w": "hoy,",
    "t": 1.38
   }
  ]
 },
 {
  "desde": 3.46,
  "hasta": 8.15,
  "palabras": [
   {
    "w": "Lo",
    "t": 3.46
   },
   {
    "w": "que",
    "t": 3.76
   },
   {
    "w": "Dios",
    "t": 3.96
   },
   {
    "w": "tiene",
    "t": 4.2
   },
   {
    "w": "para",
    "t": 4.46
   },
   {
    "w": "ti,",
    "t": 4.78
   },
   {
    "w": "no",
    "t": 5.16
   },
   {
    "w": "necesitará",
    "t": 5.38
   },
   {
    "w": "que",
    "t": 6.0
   },
   {
    "w": "lo",
    "t": 6.1
   },
   {
    "w": "persigas",
    "t": 6.22,
    "k": true
   },
   {
    "w": "desesperadamente.",
    "t": 6.7,
    "k": true
   }
  ]
 },
 {
  "desde": 8.2,
  "hasta": 12.87,
  "palabras": [
   {
    "w": "No",
    "t": 8.2
   },
   {
    "w": "tendrás",
    "t": 8.5
   },
   {
    "w": "que",
    "t": 8.84
   },
   {
    "w": "forzarlo,",
    "t": 9.0,
    "k": true
   },
   {
    "w": "rogarlo,",
    "t": 9.66,
    "k": true
   },
   {
    "w": "ni",
    "t": 10.48
   },
   {
    "w": "vivir",
    "t": 10.82
   },
   {
    "w": "con",
    "t": 11.08
   },
   {
    "w": "miedo",
    "t": 11.36,
    "k": true
   },
   {
    "w": "de",
    "t": 11.68
   },
   {
    "w": "perderlo.",
    "t": 11.86
   }
  ]
 },
 {
  "desde": 12.92,
  "hasta": 15.45,
  "palabras": [
   {
    "w": "Cuando",
    "t": 12.92
   },
   {
    "w": "es",
    "t": 13.22
   },
   {
    "w": "de",
    "t": 13.4
   },
   {
    "w": "Dios,",
    "t": 13.52
   },
   {
    "w": "llega",
    "t": 13.94
   },
   {
    "w": "con",
    "t": 14.36
   },
   {
    "w": "paz.",
    "t": 14.58,
    "k": true
   }
  ]
 },
 {
  "desde": 15.5,
  "hasta": 17.39,
  "palabras": [
   {
    "w": "Cuando",
    "t": 15.5
   },
   {
    "w": "es",
    "t": 15.8
   },
   {
    "w": "de",
    "t": 16.0
   },
   {
    "w": "Dios,",
    "t": 16.1
   },
   {
    "w": "permanece.",
    "t": 16.5,
    "k": true
   }
  ]
 },
 {
  "desde": 17.44,
  "hasta": 20.43,
  "palabras": [
   {
    "w": "Cuando",
    "t": 17.44
   },
   {
    "w": "es",
    "t": 17.82
   },
   {
    "w": "de",
    "t": 17.98
   },
   {
    "w": "Dios,",
    "t": 18.08
   },
   {
    "w": "se",
    "t": 18.44
   },
   {
    "w": "acomoda",
    "t": 18.54,
    "k": true
   },
   {
    "w": "sin",
    "t": 18.94
   },
   {
    "w": "romperte.",
    "t": 19.12,
    "k": true
   }
  ]
 },
 {
  "desde": 20.48,
  "hasta": 22.33,
  "palabras": [
   {
    "w": "Confía",
    "t": 20.48,
    "k": true
   },
   {
    "w": "y",
    "t": 20.78
   },
   {
    "w": "descansa",
    "t": 21.02,
    "k": true
   },
   {
    "w": "en",
    "t": 21.58
   },
   {
    "w": "Él.",
    "t": 21.7
   }
  ]
 },
 {
  "desde": 22.38,
  "hasta": 25.45,
  "palabras": [
   {
    "w": "Si",
    "t": 22.38
   },
   {
    "w": "Dios",
    "t": 22.68
   },
   {
    "w": "responde",
    "t": 22.88
   },
   {
    "w": "de",
    "t": 23.38
   },
   {
    "w": "inmediato,",
    "t": 23.46,
    "k": true
   },
   {
    "w": "está",
    "t": 24.06
   },
   {
    "w": "afirmando",
    "t": 24.34,
    "k": true
   },
   {
    "w": "tu",
    "t": 24.82
   },
   {
    "w": "fe.",
    "t": 24.98,
    "k": true
   }
  ]
 },
 {
  "desde": 25.5,
  "hasta": 28.87,
  "palabras": [
   {
    "w": "Si",
    "t": 25.5
   },
   {
    "w": "parece",
    "t": 25.8
   },
   {
    "w": "tardar,",
    "t": 26.08,
    "k": true
   },
   {
    "w": "está",
    "t": 26.66
   },
   {
    "w": "formando",
    "t": 27.24
   },
   {
    "w": "tu",
    "t": 27.88
   },
   {
    "w": "carácter.",
    "t": 28.02,
    "k": true
   }
  ]
 },
 {
  "desde": 28.92,
  "hasta": 35.53,
  "palabras": [
   {
    "w": "Si",
    "t": 28.92
   },
   {
    "w": "guarda",
    "t": 29.22
   },
   {
    "w": "silencio,",
    "t": 29.84,
    "k": true
   },
   {
    "w": "está",
    "t": 30.72
   },
   {
    "w": "obrando",
    "t": 31.1
   },
   {
    "w": "en",
    "t": 31.8
   },
   {
    "w": "lo",
    "t": 32.06
   },
   {
    "w": "invisible",
    "t": 32.2,
    "k": true
   },
   {
    "w": "para",
    "t": 32.68
   },
   {
    "w": "darte",
    "t": 33.1
   },
   {
    "w": "algo",
    "t": 33.4
   },
   {
    "w": "mayor",
    "t": 33.84,
    "k": true
   },
   {
    "w": "de",
    "t": 34.46
   },
   {
    "w": "lo",
    "t": 34.72
   },
   {
    "w": "que",
    "t": 34.8
   },
   {
    "w": "imaginas.",
    "t": 34.94
   }
  ]
 },
 {
  "desde": 35.58,
  "hasta": 39.03,
  "palabras": [
   {
    "w": "El",
    "t": 35.58
   },
   {
    "w": "tiempo",
    "t": 35.86
   },
   {
    "w": "de",
    "t": 36.28
   },
   {
    "w": "Dios",
    "t": 36.44
   },
   {
    "w": "no",
    "t": 36.64
   },
   {
    "w": "falla,",
    "t": 37.0,
    "k": true
   },
   {
    "w": "nunca",
    "t": 37.52
   },
   {
    "w": "llega",
    "t": 38.0
   },
   {
    "w": "tarde.",
    "t": 38.36,
    "k": true
   }
  ]
 },
 {
  "desde": 39.08,
  "hasta": 42.57,
  "palabras": [
   {
    "w": "Somos",
    "t": 39.08
   },
   {
    "w": "nosotros",
    "t": 39.38
   },
   {
    "w": "quienes",
    "t": 39.84
   },
   {
    "w": "queremos",
    "t": 40.5
   },
   {
    "w": "adelantar",
    "t": 40.94,
    "k": true
   },
   {
    "w": "el",
    "t": 41.82
   },
   {
    "w": "milagro.",
    "t": 42.02,
    "k": true
   }
  ]
 },
 {
  "desde": 42.62,
  "hasta": 51.85,
  "palabras": [
   {
    "w": "Aunque",
    "t": 42.62
   },
   {
    "w": "ahora",
    "t": 42.88
   },
   {
    "w": "no",
    "t": 43.14
   },
   {
    "w": "veas",
    "t": 43.42
   },
   {
    "w": "nada",
    "t": 43.74,
    "k": true
   },
   {
    "w": "moverse,",
    "t": 43.96
   },
   {
    "w": "Dios",
    "t": 44.7
   },
   {
    "w": "ya",
    "t": 45.32
   },
   {
    "w": "está",
    "t": 45.72
   },
   {
    "w": "alineando",
    "t": 46.24,
    "k": true
   },
   {
    "w": "personas,",
    "t": 46.9,
    "k": true
   },
   {
    "w": "abriendo",
    "t": 47.62,
    "k": true
   },
   {
    "w": "puertas",
    "t": 48.18,
    "k": true
   },
   {
    "w": "y",
    "t": 48.82
   },
   {
    "w": "cerrando",
    "t": 49.2,
    "k": true
   },
   {
    "w": "lo",
    "t": 49.78
   },
   {
    "w": "que",
    "t": 50.26
   },
   {
    "w": "no",
    "t": 50.44
   },
   {
    "w": "te",
    "t": 50.7
   },
   {
    "w": "conviene.",
    "t": 50.84,
    "k": true
   }
  ]
 },
 {
  "desde": 51.9,
  "hasta": 53.35,
  "palabras": [
   {
    "w": "Y",
    "t": 51.9
   },
   {
    "w": "muy",
    "t": 52.2
   },
   {
    "w": "pronto",
    "t": 52.34
   },
   {
    "w": "dirás,",
    "t": 52.78
   }
  ]
 }
];

export const DURACION = 59.5;
export const FPS = 30;
