import type { Chapter, Exercise } from "./profiles";

const lesson = (
  id: string,
  title: string,
  code: string,
  theory: string,
  practice: string[] = ["Aplică algoritmul pe două exemple mici.", "Verifică cazurile-limită și intrarea invalidă."],
): Chapter["lessons"][number] => ({
  id,
  title,
  objectives: [
    `Să recunoști rolul principal al temei „${title}”.`,
    "Să aplici metoda într-o problemă de tip Bacalaureat.",
    "Să identifici greșelile frecvente și complexitatea soluției.",
  ],
  theory: [theory],
  definitions: ["Intrare: datele primite de algoritm.", "Ieșire: rezultatele construite după prelucrare.", "Invariant: proprietate păstrată la fiecare pas al algoritmului."],
  code,
  codeExplanation: [
    "Declarăm datele de intrare folosind tipurile potrivite.",
    "Prelucrarea este împărțită în pași ușor de urmărit.",
    "Afișăm rezultatul numai după încheierea calculelor.",
  ],
  simulation: "Pentru o intrare mică, urmărim pas cu pas valorile variabilelor și verificăm ieșirea obținută.",
  complexity: "Timp: în funcție de dimensiunea datelor de intrare. Memorie: preferabil constantă sau proporțională cu structura folosită.",
  mistakes: ["Confundarea indicilor.", "Omiterea unui caz-limită.", "Citirea sau afișarea în ordinea greșită."],
  solvedExercise: "Se urmăresc valorile pas cu pas, se identifică operația repetată și se traducerea directă în C++17.",
  practice,
  quiz: [
    {
      id: `${id}-q1`,
      question: `Care este primul pas corect pentru lecția „${title}”?`,
      options: ["Să citim datele și să identificăm tipurile", "Să afișăm direct rezultatul", "Să ignorăm restricțiile", "Să alegem un algoritm fără testare"],
      correctAnswer: "Să citim datele și să identificăm tipurile",
      explanation: "Analiza intrării și a restricțiilor precede implementarea.",
    },
  ],
  summary: ["Înțelege problema și datele.", "Construiește pașii în ordine.", "Testează pe exemple și cazuri-limită.", "Verifică complexitatea."],
});

export const mateInfoChapters: Chapter[] = [
  {
    id: "algoritmi",
    title: "1. Algoritmi",
    description: "Noțiunea de algoritm, date, expresii și structuri de bază.",
    lessons: [
      lesson("algoritmi-notiune", "1.1. Noțiunea de algoritm", "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    cout << n * n;\n}", "Un algoritm este o succesiune ordonată, finită și neambiguă de pași."),
      lesson("algoritmi-date", "1.2. Date, variabile, expresii, operații", "int n = 10;\nint suma = n * (n + 1) / 2;\ncout << suma;", "Variabilele memorează valori; expresiile le combină folosind operatori."),
      lesson("algoritmi-liniara", "1.3.1. Structura liniară", "int a, b;\ncin >> a >> b;\ncout << a + b;", "Instrucțiunile liniare se execută în ordinea scrierii."),
      lesson("algoritmi-alternativa", "1.3.2. Structura alternativă", "int n;\ncin >> n;\nif (n % 2 == 0) cout << \"PAR\";\nelse cout << \"IMPAR\";", "Structura alternativă alege ramura după evaluarea unei condiții."),
      lesson("algoritmi-repetitiva", "1.3.3. Structura repetitivă", "int n, suma = 0;\ncin >> n;\nfor (int i = 1; i <= n; ++i) suma += i;\ncout << suma;", "Structura repetitivă execută un bloc cât timp se păstrează o condiție."),
      lesson("algoritmi-pseudocod", "1.4. Descrierea algoritmilor", "citeste n\nsuma <- 0\npentru i <- 1, n executa\n    suma <- suma + i\nscrie suma", "Pseudocodul descrie algoritmul independent de sintaxa unui limbaj."),
    ],
  },
  {
    id: "limbaj-cpp",
    title: "2. Elementele de bază C/C++",
    description: "Tipuri, operatori, declarări, instrucțiuni, citire și afișare.",
    lessons: [
      lesson("cpp-vocabular", "2.1–2.2. Vocabular, constante și identificatori", "const int MAX = 100;\nint numar;", "Vocabularul conține cuvinte-cheie; identificatorii numesc entitățile create."),
      lesson("cpp-tipuri", "2.3–2.6. Tipuri, operatori și constante", "double media = (8.50 + 9.25) / 2;\nbool par = ((int)media % 2 == 0);", "Tipul dată determină valorile permise și operațiile aplicabile."),
      lesson("cpp-program", "2.7–2.9. Structură, comentarii, atribuiri, citire și scriere", "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    cout << n;\n}", "Programul C++ conține directive, declarații și instrucțiuni executabile."),
      lesson("cpp-control", "2.10. Instrucțiuni compuse și structuri de control", "int n;\ncin >> n;\nif (n > 0) {\n    for (int i = 1; i <= n; ++i) cout << i << ' ';\n}", "Blocurile grupează instrucțiuni; structurile controlerează ordinea execuției."),
    ],
  },
  { id: "subpredefinite", title: "3. Subprograme predefinite", description: "Proceduri și funcții predefinite.", lessons: [
    lesson("subpredefinite-functii", "3.1–3.2. Subprograme și funcții predefinite", "#include <cmath>\n#include <algorithm>\nusing namespace std;\nint r = abs(-5);\nint m = max(3, 8);", "Subprogramul predefinit este implementat de limbaj sau bibliotecă."),
  ] },
  { id: "tipuri-structurate", title: "4. Tipuri structurate de date", description: "Tablouri, șiruri de caractere și înregistrări.", lessons: [
    lesson("tablouri", "4.1. Tipul tablou", "int v[100], n;\ncin >> n;\nfor (int i = 0; i < n; ++i) cin >> v[i];", "Tabloul păstrează elemente de același tip în poziții indexate."),
    lesson("siruri", "4.2. Șiruri de caractere", "#include <cstring>\nchar s[101];\ncin >> s;\ncout << strlen(s);", "Șirul de caractere permite operații de lungime, căutare, inserare și eliminare."),
    lesson("inregistrari", "4.3. Tipul înregistrare", "struct Elev { string nume; int nota; };\nElev e{\"Ana\", 9};", "Înregistrarea grupează câmpuri, eventual de tipuri diferite."),
  ] },
  { id: "fisiere-text", title: "5. Fișiere text", description: "Acces, citire și scriere în fișiere text.", lessons: [
    lesson("fisiere", "5.1–5.2. Fișiere și proceduri predefinite", "#include <fstream>\nifstream f(\"date.in\");\nofstream g(\"date.out\");\nint n; f >> n; g << n;", "Fișierul text poate fi accesat secvențial pentru citire sau scriere."),
  ] },
  { id: "algoritmi-elementari", title: "6. Algoritmi elementari", description: "Cifre, divizibilitate, sortări, căutări și complexitate.", lessons: [
    lesson("cifre", "6.1. Prelucrarea cifrelor", "int n, nr = 0;\ncin >> n;\nwhile (n) { nr = nr * 10 + n % 10; n /= 10; }\ncout << nr;", "Extragem cifra unităților cu n % 10 și eliminăm ultima cifră cu n / 10."),
    lesson("euclid-prime", "6.2. Divizibilitate, numere prime și Euclid", "int a, b;\ncin >> a >> b;\nwhile (b != 0) { int r = a % b; a = b; b = r; }\ncout << a;", "Algoritmul lui Euclid determină cel mai mare divizor comun."),
    lesson("fibonacci-sume", "6.3. Fibonacci și sume", "int n, a = 0, b = 1;\ncin >> n;\nfor (int i = 1; i <= n; ++i) { int c = a + b; a = b; b = c; }", "Șirul Fibonacci construiește termenii din suma celor doi precedenți."),
    lesson("min-max", "6.4. Minim și maxim", "int n, x, mn;\ncin >> n >> mn;\nfor (int i = 1; i < n; ++i) { cin >> x; mn = min(mn, x); }\ncout << mn;", "Inițializăm extremul cu prima valoare și îl comparăm pe rând."),
    lesson("sortari", "6.5. Metode de ordonare", "for (int i = 0; i < n - 1; ++i)\n    for (int j = i + 1; j < n; ++j)\n        if (v[i] > v[j]) swap(v[i], v[j]);", "Sortarea plasează elementele în ordinea cerută."),
    lesson("interclasare", "6.6. Interclasare", "int i = 0, j = 0, k = 0;\nwhile (i < n1 && j < n2) c[k++] = (a[i] < b[j]) ? a[i++] : b[j++];", "Interclasarea combină două secvențe ordonate într-o singură secvență ordonată."),
    lesson("cautari", "6.7. Căutare secvențială și binară", "int st = 0, dr = n - 1;\nwhile (st <= dr) { int m = (st + dr) / 2; if (v[m] == x) break; if (v[m] < x) st = m + 1; else dr = m - 1; }", "Căutarea binară reduce intervalul de căutare la jumătate."),
    lesson("complexitate", "6.8. Analiza complexității", "int suma = 0;\nfor (int i = 0; i < n; ++i) suma += i;\ncout << suma;", "Complexitatea descrie creșterea timpului și a memoriei în raport cu datele."),
  ] },
  { id: "subprograme-utilizator", title: "7. Subprograme definite de utilizator", description: "Parametri, variabile locale și proiectare modulară.", lessons: [
    lesson("functii", "7.1. Proceduri, funcții și parametri", "int suma(int a, int b) { return a + b; }\nint cmmdc(int &a, int b);", "Funcțiile returnează o valoare; referința permite modificarea argumentului."),
    lesson("modularitate", "7.2. Proiectarea modulară", "bool prim(int n);\nint sumaDivizori(int n);\nint main() { int n; cin >> n; cout << prim(n); }", "O soluție modulară separă problemele în subprograme cu responsabilități clare."),
  ] },
  { id: "recursivitate", title: "8. Recursivitate", description: "Caz de bază și apeluri recursive.", lessons: [
    lesson("recursivitate-baza", "8.1–8.2. Prezentare generală și funcții recursive", "int fact(int n) {\n    if (n == 0) return 1;\n    return n * fact(n - 1);\n}", "Recursivitatea presupune caz de oprire și reducerea progresivă a problemei."),
  ] },
  { id: "backtracking", title: "9. Metoda Backtracking", description: "Generarea sistematică și revenirea la alegeri anterioare.", lessons: [
    lesson("backtracking-general", "9.1–9.2. Generare și oportunitatea folosirii", "void back(int k) {\n    if (k == n) return;\n    for (int i = 1; i <= n; ++i) {\n        // verificare + apel back(k + 1)\n    }\n}", "Backtrackingul construiește o soluție și renunță la ramurile invalide."),
  ] },
  { id: "combinatorica", title: "10. Generarea elementelor combinatoriale", description: "Permutări, aranjamente, combinări, produs cartezian și submulțimi.", lessons: [
    lesson("permutari", "10.1. Permutări, aranjamente și combinări", "for (int i = 1; i <= n; ++i)\n    for (int j = 1; j <= n; ++j)\n        if (i != j) cout << i << ' ' << j << '\\n';", "Generarea combinatorică respectă ordinea, alegerea și eventualele duplicate."),
    lesson("submultimi", "10.2. Produs cartezian și submulțimi", "for (int mask = 0; mask < (1 << n); ++mask)\n    for (int i = 0; i < n; ++i)\n        if (mask & (1 << i)) cout << i + 1 << ' ';", "O submulțime poate fi generată prin alegerea fiecărui element."),
  ] },
  { id: "grafuri-arbori", title: "11. Grafuri", description: "Grafuri neorientate, orientate și arbori.", lessons: [
    lesson("grafuri-neorientate", "11.1. Grafuri neorientate", "vector<vector<int>> g(n);\ng[1].push_back(2);\ng[2].push_back(1);", "Într-un graf neorientat, muchia dintre două noduri este bidirecțională."),
    lesson("grafuri-orientate", "11.2. Grafuri orientate", "vector<vector<int>> g(n);\ng[1].push_back(2);", "Arcul orientat pornește dintr-un nod și ajunge într-alt nod."),
    lesson("arbori", "11.3. Arbori", "int tata[101];\n// tata[i] = părintele nodului i\n// rădăcina are tata[radacina] = 0;", "Arborele este un graf conex și aciclic, reprezentat frecvent prin vectorul de tați."),
  ] },
];

export const stiinteChapters: Chapter[] = [
  { id: "limbaj-cpp", title: "1. Elementele de bază C/C++", description: "Tipuri, operatori, citire, afișare și structuri de control.", lessons: [
    lesson("sn-cpp-baza", "1.1–1.10. Elemente de bază", "#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n % 2 == 0) cout << \"PAR\";\n}", "Se studiază tipurile predefinite, operatorii, expresiile și structurile de control."),
  ] },
  { id: "subpredefinite", title: "2. Subprograme predefinite", description: "Parametri și proceduri sau funcții predefinite.", lessons: [
    lesson("sn-subpredefinite", "2.1–2.2. Subprograme predefinite", "#include <algorithm>\n#include <cmath>\nint m = max(4, 9);\nint r = abs(-5);", "Funcțiile predefinite sunt apelate direct după includerea bibliotecii potrivite."),
  ] },
  { id: "tablouri", title: "3. Tipuri structurate de date", description: "Tablouri unidimensionale.", lessons: [
    lesson("sn-tablouri", "3.1. Tabloul unidimensional", "int v[100], n;\ncin >> n;\nfor (int i = 0; i < n; ++i) cin >> v[i];", "Tabloul unidimensional este singura structură tip tablă inclusă în programa SN."),
  ] },
  { id: "fisiere-text", title: "4. Fișiere text", description: "Acces și operații cu fișiere text.", lessons: [
    lesson("sn-fisiere", "4.1–4.2. Fișiere text", "#include <fstream>\nifstream f(\"date.in\");\nofstream g(\"date.out\");\nint n; f >> n; g << n;", "Fișierele text sunt folosite pentru citire și scriere secvențială."),
  ] },
  { id: "algoritmi-elementari", title: "5. Algoritmi elementari", description: "Cifre, Euclid, Fibonacci, sortări, căutări și complexitate.", lessons: [
    lesson("sn-cifre", "5.1. Cifrele unui număr", "int n; cin >> n;\nwhile (n) { cout << n % 10; n /= 10; }", "Un număr natural este prelucrat cifra cu cifra."),
    lesson("sn-divizibilitate", "5.2. Divizibilitate, prime și Euclid", "int a, b; cin >> a >> b;\nwhile (b) { int r = a % b; a = b; b = r; }\ncout << a;", "Primele noțiuni de divizibilitate și algoritmul lui Euclid sunt în programă."),
    lesson("sn-fibonacci", "5.3. Fibonacci și sume", "int n, a = 0, b = 1;\ncin >> n;\nfor (int i = 1; i <= n; ++i) { int c = a + b; a = b; b = c; }", "Se calculează termenii și sumele cerute de problemă."),
    lesson("sn-minmax", "5.4. Minim și maxim", "int mn = 1000000000, n, x;\ncin >> n;\nfor (int i = 0; i < n; ++i) { cin >> x; mn = min(mn, x); }\ncout << mn;", "Se determină extremul prin compararea tuturor valorilor."),
    lesson("sn-sortari", "5.5. Bule, inserție, selecție și numărare", "for (int i = 0; i < n - 1; ++i)\n    for (int j = i + 1; j < n; ++j)\n        if (v[i] > v[j]) swap(v[i], v[j]);", "Sortarea ordonează elementele unui tablou."),
    lesson("sn-interclasare", "5.6. Interclasare", "int i = 0, j = 0;\nwhile (i < n1 && j < n2) { /* alegem mai micul */ }", "Interclasarea combină două șiruri ordonate."),
    lesson("sn-cautari", "5.7. Căutare secvențială și binară", "int st = 0, dr = n - 1;\nwhile (st <= dr) { int m = (st + dr) / 2; /* comparăm */ }", "Căutarea binară cere tabloul ordonat."),
    lesson("sn-complexitate", "5.8. Analiza complexității", "int suma = 0;\nfor (int i = 0; i < n; ++i) suma += v[i];\ncout << suma;", "Analizăm timpul și memoria în raport cu n."),
  ] },
];

export const practiceExercises: Exercise[] = [
  {
    id: "ex-cifre",
    title: "Suma cifrelor",
    chapterId: "algoritmi-elementari",
    difficulty: "Începător",
    type: "Bacalaureat",
    statement: "Se citește un număr natural n. Determinați suma cifrelor sale.",
    input: "Un număr natural n.",
    output: "Suma cifrelor lui n.",
    restrictions: "0 ≤ n ≤ 2 000 000 000.",
    example: "Intrare: 4825\nIeșire: 19",
    solution: "#include <iostream>\nusing namespace std;\nint main() {\n    unsigned int n, suma = 0;\n    cin >> n;\n    while (n) { suma += n % 10; n /= 10; }\n    cout << suma;\n}",
    complexity: "Timp O(d), unde d este numărul de cifre. Memorie O(1).",
  },
  {
    id: "ex-variabile",
    title: "Urmărirea variabilelor",
    chapterId: "algoritmi",
    difficulty: "Mediu",
    type: "Urmărirea variabilelor",
    statement: "Care este valoarea lui s după execuția pentru n = 4?",
    input: "n = 4.",
    output: "Valoarea finală a lui s.",
    restrictions: "s începe cu 0.",
    example: "pentru i=1,4 execută s <- s + i",
    solution: "Valorile lui s sunt 0, 1, 3, 6, 10.",
    complexity: "Timp O(n). Memorie O(1).",
  },
  {
    id: "ex-grila",
    title: "Test grilă: interclasare",
    chapterId: "algoritmi-elementari",
    difficulty: "Mediu",
    type: "Grilă",
    statement: "Ce complexitate timp are interclasarea unui tablou cu n elemente?",
    input: "Se presupune că tabloul este deja ordonat în două părți.",
    output: "Alege răspunsul corect.",
    restrictions: "O(n), O(n log n), O(n²), O(log n).",
    example: "Două secvențe ordonate se parcurg o singură dată.",
    solution: "Complexitatea este O(n). Fiecare element este citit și plasat o singură dată.",
    complexity: "Timp O(n). Memorie O(n).",
    answer: "O(n)",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
  },
];
