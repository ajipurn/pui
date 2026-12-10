/** A field records can be mapped to, with the header names that find it and the rules its values follow. */
export interface ImportTarget {
    key: string;
    label: string;
    required?: boolean;
    /** Header names that match exactly (99% confidence). */
    exact: string[];
    /** Header names that usually mean this field (88%, or 95% when the values also look right). */
    synonyms?: string[];
    /** Returns a message when the value is not acceptable. */
    validate?: (value: string) => string | null;
    /** Returns a safe cleaned value, or null when the value cannot be fixed without a person. */
    fix?: (value: string) => string | null;
    /** Says whether a value looks like this field, which raises a synonym match. */
    sniff?: (value: string) => boolean;
}
/** One record ready to import: target key to cleaned value. */
export type ImportRecord = Record<string, string>;
export interface ParsedFile {
    name: string;
    size: number;
    headers: string[];
    rows: string[][];
}
export type Level = "Exact" | "Likely" | "Check";
/** How a source column was matched: automatically with a score, by hand, or not at all. */
export type Match = {
    kind: "auto";
    score: number;
    level: Level;
} | {
    kind: "manual";
} | {
    kind: "none";
};
export interface ColumnMapping {
    target: string | null;
    match: Match;
}
/** Splits CSV text into rows of cells. Quoted fields may hold commas, quotes ("") and line breaks. */
export declare function parseCsv(text: string): string[][];
/** Parses a file's text into headers and padded rows, or returns the message to show. */
export declare function readFile(name: string, size: number, text: string): ParsedFile | string;
export declare const formatSize: (bytes: number) => string;
/** Gives every column its best free target, strongest matches first; each target is used once. */
export declare function autoMap(file: ParsedFile, targets: ImportTarget[]): ColumnMapping[];
/** First two filled values of a column, shown under its name while mapping. */
export declare const examples: (file: ParsedFile, col: number) => string;
export declare const CONTACT_TARGETS: ImportTarget[];
/** Emails that already exist in the sample workspace; matching rows count as updates. */
export declare const SAMPLE_EXISTING: Set<string>;
export declare const SAMPLE_NAME = "contacts-september.csv";
export declare const SAMPLE_CSV = "Name,E-mail address,Org,Title,Mobile,Country,Plan tier,Notes\nEmma Collins,emma@northwind.studio,Northwind Studio,Product designer,+49 30 1234 5678,Germany,Business,Renewal in March\nOlivia Bennett,olivia@lumen.io,Lumen,Platform engineer,+1 415 555 0142,United States,Pro,\nPriya Shah,priya.shah@@lumen.io,Lumen,Data lead,+1 415 555 0178,United States,Pro,Asked about SSO\nDaniel Kim,d.kim@parcel.dev,Parcel,Backend engineer,+81 3 5550 0199,Japan,Free,\nSofia Ramirez,sofia@alto.es,Alto,Operations lead,+34 91 555 0101,Spain,Pro,\nRyan Sullivan,ryan@fieldwork.io,Fieldwork,Account executive,+1 646 555 0110,United States,Business,Champion\nMarco Rossi,\" Marco.Rossi@Fieldwork.IT \",Fieldwork,Sales engineer,+39 02 555 0133,Italy,Pro,\nHannah Walsh,hannah@brightline.co,Brightline,Customer success,+44 20 5550 1234,United Kingdom,Pro,\n,chloe@brightline.co,Brightline,Data analyst,+44 20 5550 9876,United Kingdom,Free,Name missing in CRM\nAva Mitchell,ava@brightline.co,Brightline,Marketing manager,+44 20 5550 4567,United Kingdom,Business,\nJordan Reyes,jordan@kestrel.ai,Kestrel,Support specialist,+1 512 555 0166,USA,Pro,\nMateo Alvarez,mateo@alto.es,Alto,Mobile engineer,+34 93 555 0122,Spain,Free,\nTyler Hayes,tyler@kestrel.ai,Kestrel,Sales lead,call me,United States,Pro,Prefers email\nAndre Williams,andre@parcel.dev,Parcel,Finance partner,+1 312 555 0188,United States,\"pro \",\nNathan Cole,nathan@kestrel.ai,Kestrel,Engineering manager,+1 512 555 0144,United States,Business,\nDiane Foster,diane@lumen.io,Lumen,Chief operating officer,+1 415 555 0111,United States,Business,Exec sponsor\nHana Sato,hana.sato@kumo,Kumo,Designer,+81 3 5550 1212,Japan,Pro,\nLukas Weber,lukas@feld.de,Feld,Frontend engineer,+49 89 5550 2211,Germany,Free,\nChloe Martin,chloe@maison.fr,Maison,Product manager,+33 1 5550 3344,France,Pro,\nOliver Grant,oliver@harbor.co.uk,Harbor,Head of data,+44 161 555 0100,U.K.,Business,\nLeo Park,LEO@NORTHWIND.STUDIO,Northwind Studio,Engineer,+49 30 1234 9999,Germany,Pro,\nIsabel Costa,isabel@praia.pt,Praia,Founder,+351 21 555 0123,Portugal,Business,\n";
export interface CellIssue {
    message: string;
    fix: string | null;
}
/** Checks one cell; a fix counts only when its result passes the same check. */
export declare function checkCell(target: ImportTarget | undefined, value: string): CellIssue | null;
export declare const toCsv: (headers: string[], rows: string[][]) => string;
