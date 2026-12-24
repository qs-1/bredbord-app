// Made by scripts/build-embed.mjs from src/ui/catalogue.ts (the website's parts panel). Don't edit.
export const SECTIONS = ["Boards and power","Instruments","Basics","Switches and displays","Sensors and motors","Logic chips","Memory and CPU"] as const;

export interface Tile {
  id: string;
  name: string;
  sub: string;
  section: (typeof SECTIONS)[number];
  keywords: string;
  send: { type: string; [key: string]: string };
  svg: string;
}

export const CATALOGUE: Tile[] = [
  {
    "id": "bb",
    "name": "Full breadboard",
    "sub": "830 holes",
    "section": "Boards and power",
    "keywords": "bb830 full",
    "send": {
      "type": "board",
      "board": "bb830"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"2\" y=\"7\" width=\"60\" height=\"34\" rx=\"2\" fill=\"#f8f6f0\" stroke=\"#d4cfc3\" stroke-width=\".8\"/><rect x=\"3.5\" y=\"23.4\" width=\"57\" height=\"1.4\" fill=\"#ebe7dc\"/><rect x=\"4.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><line x1=\"4.5\" x2=\"59.5\" y1=\"9.4\" y2=\"9.4\" stroke=\"#e2362a\" stroke-width=\".8\"/><line x1=\"4.5\" x2=\"59.5\" y1=\"15\" y2=\"15\" stroke=\"#2a62d8\" stroke-width=\".8\"/><line x1=\"4.5\" x2=\"59.5\" y1=\"33\" y2=\"33\" stroke=\"#2a62d8\" stroke-width=\".8\"/><line x1=\"4.5\" x2=\"59.5\" y1=\"38.6\" y2=\"38.6\" stroke=\"#e2362a\" stroke-width=\".8\"/><rect x=\"4.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/></svg>"
  },
  {
    "id": "bb-bare",
    "name": "Full breadboard, no rails",
    "sub": "630 holes",
    "section": "Boards and power",
    "keywords": "bb830 630 bare core no rails",
    "send": {
      "type": "board",
      "board": "core-bb830"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"2\" y=\"12\" width=\"60\" height=\"24\" rx=\"2\" fill=\"#f8f6f0\" stroke=\"#d4cfc3\" stroke-width=\".8\"/><rect x=\"3.5\" y=\"23\" width=\"57\" height=\"1.4\" fill=\"#ebe7dc\"/><rect x=\"4.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"4.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"6.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"8.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"11.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"13.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"48.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"50.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"52.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"55.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"57.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/></svg>"
  },
  {
    "id": "half",
    "name": "Half breadboard",
    "sub": "400 holes",
    "section": "Boards and power",
    "keywords": "bb400",
    "send": {
      "type": "board",
      "board": "bb400"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"13\" y=\"7\" width=\"38\" height=\"34\" rx=\"2\" fill=\"#f8f6f0\" stroke=\"#d4cfc3\" stroke-width=\".8\"/><rect x=\"14.5\" y=\"23.4\" width=\"35\" height=\"1.4\" fill=\"#ebe7dc\"/><rect x=\"15.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"17.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"19.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"21.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"25.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"27.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.65\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"29.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><line x1=\"15.5\" x2=\"48.5\" y1=\"9.4\" y2=\"9.4\" stroke=\"#e2362a\" stroke-width=\".8\"/><line x1=\"15.5\" x2=\"48.5\" y1=\"15\" y2=\"15\" stroke=\"#2a62d8\" stroke-width=\".8\"/><line x1=\"15.5\" x2=\"48.5\" y1=\"33\" y2=\"33\" stroke=\"#2a62d8\" stroke-width=\".8\"/><line x1=\"15.5\" x2=\"48.5\" y1=\"38.6\" y2=\"38.6\" stroke=\"#e2362a\" stroke-width=\".8\"/><rect x=\"15.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"10.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"12.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"34.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"15.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"17.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"22.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"24.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.65\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"33.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"35.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.45\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.85\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"44.05\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"46.25\" y=\"36.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/></svg>"
  },
  {
    "id": "mini",
    "name": "Mini breadboard",
    "sub": "170 holes",
    "section": "Boards and power",
    "keywords": "small",
    "send": {
      "type": "board",
      "board": "mini"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"17\" y=\"12\" width=\"30\" height=\"24\" rx=\"2\" fill=\"#f8f6f0\" stroke=\"#d4cfc3\" stroke-width=\".8\"/><rect x=\"18.5\" y=\"23\" width=\"27\" height=\"1.4\" fill=\"#ebe7dc\"/><rect x=\"19.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"15.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"17.65\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"19.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"27.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"29.25\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"19.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"21.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"26.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"28.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"30.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"32.65\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.85\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"37.05\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"39.25\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"41.45\" y=\"31.45\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/></svg>"
  },
  {
    "id": "rail",
    "name": "Full power rail",
    "sub": "+ and −",
    "section": "Boards and power",
    "keywords": "bus strip",
    "send": {
      "type": "board",
      "board": "strip-bb830-top"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"3\" y=\"17\" width=\"58\" height=\"14\" rx=\"2\" fill=\"#f8f6f0\" stroke=\"#d4cfc3\" stroke-width=\".8\"/><line x1=\"5.5\" x2=\"58.5\" y1=\"19.5\" y2=\"19.5\" stroke=\"#e2362a\" stroke-width=\".8\"/><line x1=\"5.5\" x2=\"58.5\" y1=\"28.5\" y2=\"28.5\" stroke=\"#2a62d8\" stroke-width=\".8\"/><rect x=\"5.45\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"5.45\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"7.65\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"7.65\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"9.85\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"9.85\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"12.05\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"12.05\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"14.25\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"14.25\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"18.65\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"18.65\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"20.85\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"20.85\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.05\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"23.05\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"25.25\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"25.25\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"27.45\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"27.45\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"31.85\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"31.85\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.05\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"34.05\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"36.25\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"36.25\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"38.45\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"38.45\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"40.65\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"40.65\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"45.05\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"45.05\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"47.25\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"47.25\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"49.45\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"49.45\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"51.65\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"51.65\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"53.85\" y=\"22.05\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/><rect x=\"53.85\" y=\"24.85\" width=\"1.1\" height=\"1.1\" fill=\"#5a5650\"/></svg>"
  },
  {
    "id": "power",
    "name": "Power module",
    "sub": "5 V or 3.3 V",
    "section": "Boards and power",
    "keywords": "usb mb102",
    "send": {
      "type": "place",
      "part": "power"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"9\" y=\"9\" width=\"46\" height=\"30\" rx=\"2\" fill=\"#c8302a\"/><rect x=\"11\" y=\"13\" width=\"12\" height=\"11\" rx=\"1\" fill=\"#1d1c1a\"/><circle cx=\"17\" cy=\"18.5\" r=\"2.4\" fill=\"#47443f\"/><rect x=\"11\" y=\"28\" width=\"8\" height=\"5\" rx=\".8\" fill=\"#c6c3bd\"/><rect x=\"26\" y=\"13\" width=\"7\" height=\"4\" rx=\".5\" fill=\"#2a2826\"/><rect x=\"27.5\" y=\"13.8\" width=\"2.5\" height=\"2.4\" fill=\"#ece9e3\"/><circle cx=\"31\" cy=\"30\" r=\"3.2\" fill=\"#2a2826\"/><rect x=\"43\" y=\"12\" width=\"4\" height=\"7\" rx=\".5\" fill=\"#f0c419\"/><rect x=\"43\" y=\"29\" width=\"4\" height=\"7\" rx=\".5\" fill=\"#f0c419\"/><rect x=\"49.90\" y=\"12.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"29.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"14.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"31.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"16.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"33.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"18.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"49.90\" y=\"35.40\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/></svg>"
  },
  {
    "id": "supply",
    "name": "Bench supply",
    "sub": "0 to 30 V",
    "section": "Boards and power",
    "keywords": "power psu",
    "send": {
      "type": "carry",
      "what": "supply"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7\" y=\"7\" width=\"50\" height=\"8\" rx=\"2.5\" fill=\"#4a4e55\"/><rect x=\"4\" y=\"10\" width=\"56\" height=\"31\" rx=\"3.5\" fill=\"#dcdbd8\" stroke=\"#b9b6b0\" stroke-width=\".8\"/><rect x=\"8\" y=\"14\" width=\"48\" height=\"10.5\" rx=\"1.2\" fill=\"#0b0c0d\"/><text x=\"20.5\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.5\" fill=\"#8dff4a\">5.00</text><text x=\"43.5\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.5\" fill=\"#ff4a3d\">0.12</text><circle cx=\"13\" cy=\"33\" r=\"3.2\" fill=\"#d22a35\"/><circle cx=\"13\" cy=\"33\" r=\"1.5\" fill=\"#f1f0ed\"/><circle cx=\"22\" cy=\"33\" r=\"3.2\" fill=\"#1b1c1f\"/><circle cx=\"22\" cy=\"33\" r=\"1.5\" fill=\"#f1f0ed\"/><circle cx=\"38\" cy=\"33\" r=\"4.2\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"38\" y1=\"33\" x2=\"38\" y2=\"29.4\" stroke=\"#4a4f59\" stroke-width=\".9\"/><circle cx=\"50\" cy=\"33\" r=\"4.2\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"50\" y1=\"33\" x2=\"50\" y2=\"29.4\" stroke=\"#4a4f59\" stroke-width=\".9\"/></svg>"
  },
  {
    "id": "probe",
    "name": "Probe",
    "sub": "Watch one hole",
    "section": "Instruments",
    "keywords": "logic analyser analyzer",
    "send": {
      "type": "probe"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M14 33c-6 2-9 7-6 11\" stroke=\"#262422\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><g transform=\"rotate(-32 32 24)\"><rect x=\"12\" y=\"20\" width=\"30\" height=\"8\" rx=\"3\" fill=\"#2a2826\"/><rect x=\"34\" y=\"20\" width=\"4\" height=\"8\" fill=\"#e2362a\"/><rect x=\"42\" y=\"21.5\" width=\"6\" height=\"5\" rx=\"1\" fill=\"#47443f\"/><line x1=\"48\" y1=\"24\" x2=\"58\" y2=\"24\" stroke=\"#bab7b1\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"22.5\" width=\"12\" height=\"3\" rx=\"1.5\" fill=\"#47443f\"/></g></svg>"
  },
  {
    "id": "meter",
    "name": "Multimeter",
    "sub": "Volts, ohms, amps",
    "section": "Instruments",
    "keywords": "voltmeter ammeter dmm continuity",
    "send": {
      "type": "carry",
      "what": "meter"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"18\" y=\"3\" width=\"28\" height=\"42\" rx=\"4\" fill=\"#f0c419\" stroke=\"#c99a12\" stroke-width=\".8\"/><rect x=\"21.5\" y=\"7\" width=\"21\" height=\"10\" rx=\"1\" fill=\"#cbd3c0\" stroke=\"#3b3935\" stroke-width=\".7\"/><text x=\"32\" y=\"14.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"6.5\" fill=\"#1d1c1a\">4.98</text><circle cx=\"32\" cy=\"28.5\" r=\"7.5\" fill=\"#2a2826\"/><line x1=\"32\" y1=\"28.5\" x2=\"36\" y2=\"23.5\" stroke=\"#ece9e3\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"25\" cy=\"40.5\" r=\"1.8\" fill=\"#d8352b\"/><circle cx=\"32\" cy=\"40.5\" r=\"1.8\" fill=\"#1d1c1a\"/><circle cx=\"39\" cy=\"40.5\" r=\"1.8\" fill=\"#d8352b\"/></svg>"
  },
  {
    "id": "scope",
    "name": "Oscilloscope",
    "sub": "2 channels",
    "section": "Instruments",
    "keywords": "scope",
    "send": {
      "type": "carry",
      "what": "scope"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"6\" y=\"4\" width=\"52\" height=\"8\" rx=\"2.5\" fill=\"#4a4e55\"/><rect x=\"3\" y=\"7\" width=\"58\" height=\"36\" rx=\"3.5\" fill=\"#dcdbd8\" stroke=\"#b9b6b0\" stroke-width=\".8\"/><rect x=\"6\" y=\"10\" width=\"35\" height=\"24\" rx=\"1.4\" fill=\"#0b0c0d\"/><path d=\"M8.5 20h4.5v-6h6v6h6v-6h6v6h6v-6h1.5\" stroke=\"#f4ef3a\" stroke-width=\"1.1\" fill=\"none\"/><path d=\"M8.5 29l5-3 7 3 7-3 7 3 4-1.7\" stroke=\"#f468e4\" stroke-width=\"1.1\" fill=\"none\"/><rect x=\"8.0\" y=\"37\" width=\"4.6\" height=\"2.2\" rx=\"1\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".5\"/><rect x=\"14.4\" y=\"37\" width=\"4.6\" height=\"2.2\" rx=\"1\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".5\"/><rect x=\"20.8\" y=\"37\" width=\"4.6\" height=\"2.2\" rx=\"1\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".5\"/><rect x=\"27.2\" y=\"37\" width=\"4.6\" height=\"2.2\" rx=\"1\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".5\"/><rect x=\"33.6\" y=\"37\" width=\"4.6\" height=\"2.2\" rx=\"1\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".5\"/><rect x=\"43.5\" y=\"10\" width=\"6.5\" height=\"3.4\" rx=\"1.4\" fill=\"#7dea5a\"/><rect x=\"52\" y=\"10\" width=\"6.5\" height=\"3.4\" rx=\"1.4\" fill=\"#1f6fce\"/><path d=\"M47 20v9\" stroke=\"#e7dd21\" stroke-width=\"1.6\"/><path d=\"M55.5 20v9\" stroke=\"#f397c5\" stroke-width=\"1.6\"/><circle cx=\"47\" cy=\"20\" r=\"3\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"47\" y1=\"20\" x2=\"47\" y2=\"17.6\" stroke=\"#4a4f59\" stroke-width=\".9\"/><circle cx=\"55.5\" cy=\"20\" r=\"3\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"55.5\" y1=\"20\" x2=\"55.5\" y2=\"17.6\" stroke=\"#4a4f59\" stroke-width=\".9\"/><circle cx=\"47\" cy=\"29\" r=\"2.3\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"47\" y1=\"29\" x2=\"47\" y2=\"27.3\" stroke=\"#4a4f59\" stroke-width=\".9\"/><circle cx=\"55.5\" cy=\"29\" r=\"2.3\" fill=\"#f1f0ed\" stroke=\"#a9a69f\" stroke-width=\".7\"/><line x1=\"55.5\" y1=\"29\" x2=\"55.5\" y2=\"27.3\" stroke=\"#4a4f59\" stroke-width=\".9\"/><circle cx=\"47\" cy=\"37.5\" r=\"2\" fill=\"#9b9ea3\"/><circle cx=\"47\" cy=\"37.5\" r=\".8\" fill=\"#2b2e35\"/><circle cx=\"55.5\" cy=\"37.5\" r=\"2\" fill=\"#9b9ea3\"/><circle cx=\"55.5\" cy=\"37.5\" r=\".8\" fill=\"#2b2e35\"/></svg>"
  },
  {
    "id": "generator",
    "name": "Signal generator",
    "sub": "Up to 1 MHz",
    "section": "Instruments",
    "keywords": "function waveform sine square triangle awg oscillator frequency clock",
    "send": {
      "type": "carry",
      "what": "generator"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7\" y=\"7\" width=\"50\" height=\"8\" rx=\"2.5\" fill=\"#4a4e55\"/><rect x=\"4\" y=\"10\" width=\"56\" height=\"31\" rx=\"3.5\" fill=\"#dcdbd8\" stroke=\"#b9b6b0\" stroke-width=\".8\"/><rect x=\"8\" y=\"14\" width=\"36\" height=\"10.5\" rx=\"1.2\" fill=\"#0b0c0d\"/><path d=\"M10.5 19.2c1.6-5 3.2-5 4.8 0s3.2 5 4.8 0\" stroke=\"#ffc53d\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"33\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7\" fill=\"#8dff4a\">1.00</text><rect x=\"47\" y=\"16\" width=\"4\" height=\"3\" rx=\"1\" fill=\"#f1f0ed\"/><rect x=\"53\" y=\"16\" width=\"4\" height=\"3\" rx=\"1\" fill=\"#7dea5a\"/><circle cx=\"13\" cy=\"33\" r=\"3.6\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".6\"/><circle cx=\"23\" cy=\"33\" r=\"3.6\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".6\"/><circle cx=\"33\" cy=\"33\" r=\"3.6\" fill=\"#f1f0ed\" stroke=\"#b9b6b0\" stroke-width=\".6\"/><circle cx=\"45\" cy=\"33\" r=\"3\" fill=\"#1b1c1f\"/><circle cx=\"54\" cy=\"33\" r=\"3\" fill=\"#d22a35\"/></svg>"
  },
  {
    "id": "resistor",
    "name": "Resistor",
    "sub": "Any value",
    "section": "Basics",
    "keywords": "ohm",
    "send": {
      "type": "place",
      "part": "resistor"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"4\" y1=\"24\" x2=\"60\" y2=\"24\" stroke=\"#a5a29c\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"18.5\" width=\"26\" height=\"11\" rx=\"5.5\" fill=\"#dcc39a\"/><rect x=\"24\" y=\"18.5\" width=\"2.6\" height=\"11\" fill=\"#e07b2a\"/><rect x=\"29\" y=\"18.5\" width=\"2.6\" height=\"11\" fill=\"#e07b2a\"/><rect x=\"34\" y=\"18.5\" width=\"2.6\" height=\"11\" fill=\"#7a4a1e\"/><rect x=\"39.5\" y=\"18.5\" width=\"2.6\" height=\"11\" fill=\"#c9a227\"/></svg>"
  },
  {
    "id": "led",
    "name": "LED",
    "sub": "3 or 5 mm",
    "section": "Basics",
    "keywords": "light diode red green blue yellow white",
    "send": {
      "type": "place",
      "part": "led-red"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"28.5\" y1=\"30\" x2=\"28.5\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"35.5\" y1=\"30\" x2=\"35.5\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><rect x=\"22.5\" y=\"28\" width=\"19\" height=\"3\" rx=\"1\" fill=\"#c42b21\"/><path d=\"M24 29V18a8 8 0 0 1 16 0v11z\" fill=\"#e2362a\"/><path d=\"M27 18a5 5 0 0 1 4-4.6\" stroke=\"#fff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" opacity=\".55\"/></svg>"
  },
  {
    "id": "cap-ceramic",
    "name": "Capacitor",
    "sub": "Ceramic",
    "section": "Basics",
    "keywords": "disc",
    "send": {
      "type": "place",
      "part": "cap-ceramic"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"29\" y1=\"24\" x2=\"29\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"35\" y1=\"24\" x2=\"35\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"19\" rx=\"9.5\" ry=\"9\" fill=\"#e59a3c\"/><ellipse cx=\"29\" cy=\"16\" rx=\"3\" ry=\"2\" fill=\"#fff\" opacity=\".35\"/></svg>"
  },
  {
    "id": "cap-electrolytic",
    "name": "Capacitor",
    "sub": "Electrolytic",
    "section": "Basics",
    "keywords": "polarised polarized",
    "send": {
      "type": "place",
      "part": "cap-electrolytic"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"29\" y1=\"32\" x2=\"29\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"35\" y1=\"32\" x2=\"35\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><rect x=\"23\" y=\"5\" width=\"18\" height=\"28\" rx=\"3\" fill=\"#25305c\"/><rect x=\"34\" y=\"5\" width=\"4.5\" height=\"28\" fill=\"#a9b4d6\"/></svg>"
  },
  {
    "id": "1N4148",
    "name": "Diode",
    "sub": "Signal, rectifier or Zener",
    "section": "Basics",
    "keywords": "1n4148 1n4007 1n4733a",
    "send": {
      "type": "place",
      "part": "1N4148"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"4\" y1=\"24\" x2=\"60\" y2=\"24\" stroke=\"#a5a29c\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect x=\"21\" y=\"19.5\" width=\"22\" height=\"9\" rx=\"1.5\" fill=\"#1d1c1a\"/><rect x=\"36.5\" y=\"19.5\" width=\"3\" height=\"9\" fill=\"#c9c5bd\"/></svg>"
  },
  {
    "id": "2N3904",
    "name": "Transistor",
    "sub": "NPN",
    "section": "Basics",
    "keywords": "bjt 2n3904 2n2222",
    "send": {
      "type": "place",
      "part": "2N3904"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"26\" y1=\"30\" x2=\"26\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"32\" y1=\"30\" x2=\"32\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"30\" x2=\"38\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><path d=\"M22 13h20v11a10 7 0 0 1-20 0z\" fill=\"#262422\"/><text x=\"32\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" fill=\"#c2bfb9\">NPN</text></svg>"
  },
  {
    "id": "2N3906",
    "name": "Transistor",
    "sub": "PNP",
    "section": "Basics",
    "keywords": "bjt 2n3906",
    "send": {
      "type": "place",
      "part": "2N3906"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"26\" y1=\"30\" x2=\"26\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"32\" y1=\"30\" x2=\"32\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"30\" x2=\"38\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><path d=\"M22 13h20v11a10 7 0 0 1-20 0z\" fill=\"#262422\"/><text x=\"32\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" fill=\"#c2bfb9\">PNP</text></svg>"
  },
  {
    "id": "pot",
    "name": "Potentiometer",
    "sub": "Knob",
    "section": "Basics",
    "keywords": "variable resistor trimmer",
    "send": {
      "type": "place",
      "part": "pot"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"25\" y1=\"34\" x2=\"25\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"32\" y1=\"34\" x2=\"32\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"39\" y1=\"34\" x2=\"39\" y2=\"45\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"9\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#2f5fb3\"/><circle cx=\"32\" cy=\"22\" r=\"8\" fill=\"#f2f1ee\" stroke=\"#d2cec6\"/><line x1=\"32\" y1=\"22\" x2=\"32\" y2=\"15.5\" stroke=\"#5a5650\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "resistor-network",
    "name": "Resistor network",
    "sub": "8 resistors",
    "section": "Basics",
    "keywords": "sip array bussed",
    "send": {
      "type": "place",
      "part": "resistor-network"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"16\" y1=\"29\" x2=\"16\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"20\" y1=\"29\" x2=\"20\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"24\" y1=\"29\" x2=\"24\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"28\" y1=\"29\" x2=\"28\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"32\" y1=\"29\" x2=\"32\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"36\" y1=\"29\" x2=\"36\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"29\" x2=\"40\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"44\" y1=\"29\" x2=\"44\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"29\" x2=\"48\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><rect x=\"12.5\" y=\"15\" width=\"39\" height=\"16\" rx=\"4\" fill=\"#2a2826\"/><circle cx=\"17.5\" cy=\"23\" r=\"1.3\" fill=\"#e8e5df\"/><text x=\"34.5\" y=\"24.8\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.4\" fill=\"#d6d3cd\">A102J</text></svg>"
  },
  {
    "id": "button",
    "name": "Push button",
    "sub": "Press to close",
    "section": "Switches and displays",
    "keywords": "tactile momentary",
    "send": {
      "type": "place",
      "part": "button"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"20\" y=\"12\" width=\"24\" height=\"24\" rx=\"2\" fill=\"#2a2826\"/><circle cx=\"32\" cy=\"24\" r=\"6.5\" fill=\"#151413\" stroke=\"#47443f\"/><line x1=\"21\" y1=\"36\" x2=\"21\" y2=\"44\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"43\" y1=\"36\" x2=\"43\" y2=\"44\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "slide-switch",
    "name": "Slide switch",
    "sub": "On or off",
    "section": "Switches and displays",
    "keywords": "toggle spdt",
    "send": {
      "type": "place",
      "part": "slide-switch"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><line x1=\"25\" y1=\"29\" x2=\"25\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"32\" y1=\"29\" x2=\"32\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><line x1=\"39\" y1=\"29\" x2=\"39\" y2=\"42\" stroke=\"#a5a29c\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><rect x=\"14\" y=\"16\" width=\"36\" height=\"14\" rx=\"2\" fill=\"#2a2826\"/><rect x=\"19\" y=\"19\" width=\"11\" height=\"8\" rx=\"1\" fill=\"#efede8\"/></svg>"
  },
  {
    "id": "push-switch",
    "name": "Push switch",
    "sub": "Push on, push off",
    "section": "Switches and displays",
    "keywords": "dpdt latching self-locking toggle",
    "send": {
      "type": "place",
      "part": "push-switch"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"18\" y=\"10\" width=\"28\" height=\"28\" rx=\"1.5\" fill=\"#2a2826\"/><rect x=\"20\" y=\"12\" width=\"24\" height=\"24\" rx=\"1\" fill=\"#efede8\"/><rect x=\"27\" y=\"19\" width=\"10\" height=\"10\" rx=\"1\" fill=\"#2f6fd6\"/></svg>"
  },
  {
    "id": "dip-switch-8",
    "name": "DIP switch",
    "sub": "4 or 8 switches",
    "section": "Switches and displays",
    "keywords": "",
    "send": {
      "type": "place",
      "part": "dip-switch-8"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"10\" y=\"12\" width=\"44\" height=\"24\" rx=\"1.5\" fill=\"#d33b30\"/><rect x=\"14.5\" y=\"16\" width=\"5\" height=\"16\" rx=\".8\" fill=\"#fff\"/><rect x=\"14.5\" y=\"25\" width=\"5\" height=\"7\" rx=\".8\" fill=\"#2a2826\"/><rect x=\"24.5\" y=\"16\" width=\"5\" height=\"16\" rx=\".8\" fill=\"#fff\"/><rect x=\"24.5\" y=\"16\" width=\"5\" height=\"7\" rx=\".8\" fill=\"#2a2826\"/><rect x=\"34.5\" y=\"16\" width=\"5\" height=\"16\" rx=\".8\" fill=\"#fff\"/><rect x=\"34.5\" y=\"25\" width=\"5\" height=\"7\" rx=\".8\" fill=\"#2a2826\"/><rect x=\"44.5\" y=\"16\" width=\"5\" height=\"16\" rx=\".8\" fill=\"#fff\"/><rect x=\"44.5\" y=\"16\" width=\"5\" height=\"7\" rx=\".8\" fill=\"#2a2826\"/></svg>"
  },
  {
    "id": "7seg-cc",
    "name": "7-segment",
    "sub": "One digit",
    "section": "Switches and displays",
    "keywords": "seven segment display",
    "send": {
      "type": "place",
      "part": "7seg-cc"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"18\" y=\"5\" width=\"28\" height=\"38\" rx=\"1.5\" fill=\"#201f1d\"/><rect x=\"26\" y=\"10\" width=\"12\" height=\"2.6\" rx=\"1\" fill=\"#e2362a\"/><rect x=\"37\" y=\"12\" width=\"2.6\" height=\"10\" rx=\"1\" fill=\"#e2362a\"/><rect x=\"37\" y=\"25\" width=\"2.6\" height=\"10\" rx=\"1\" fill=\"#3a2422\"/><rect x=\"26\" y=\"35\" width=\"12\" height=\"2.6\" rx=\"1\" fill=\"#e2362a\"/><rect x=\"24.4\" y=\"25\" width=\"2.6\" height=\"10\" rx=\"1\" fill=\"#e2362a\"/><rect x=\"24.4\" y=\"12\" width=\"2.6\" height=\"10\" rx=\"1\" fill=\"#3a2422\"/><rect x=\"26\" y=\"22.7\" width=\"12\" height=\"2.6\" rx=\"1\" fill=\"#e2362a\"/><circle cx=\"42\" cy=\"37\" r=\"1.4\" fill=\"#3a2422\"/></svg>"
  },
  {
    "id": "bargraph",
    "name": "LED bar graph",
    "sub": "10 segments",
    "section": "Switches and displays",
    "keywords": "array",
    "send": {
      "type": "place",
      "part": "bargraph"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"8\" y=\"14\" width=\"48\" height=\"20\" rx=\"1.2\" fill=\"#262422\"/><rect x=\"11.4\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"15.7\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"20\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"24.299999999999997\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"28.6\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"32.9\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#e2362a\"/><rect x=\"37.199999999999996\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#4a2c28\"/><rect x=\"41.5\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#4a2c28\"/><rect x=\"45.8\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#4a2c28\"/><rect x=\"50.099999999999994\" y=\"17\" width=\"2.6\" height=\"14\" rx=\".4\" fill=\"#4a2c28\"/></svg>"
  },
  {
    "id": "lcd-1602",
    "name": "LCD",
    "sub": "16 × 2 characters",
    "section": "Switches and displays",
    "keywords": "character display 1602 hd44780",
    "send": {
      "type": "place",
      "part": "lcd-1602"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"3\" y=\"7\" width=\"58\" height=\"34\" rx=\"1.5\" fill=\"#2f7a3c\"/><circle cx=\"5.4\" cy=\"9.4\" r=\"1.2\" fill=\"#e9e7e1\"/><circle cx=\"5.4\" cy=\"38.6\" r=\"1.2\" fill=\"#e9e7e1\"/><circle cx=\"58.6\" cy=\"9.4\" r=\"1.2\" fill=\"#e9e7e1\"/><circle cx=\"58.6\" cy=\"38.6\" r=\"1.2\" fill=\"#e9e7e1\"/><rect x=\"8.40\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"10.60\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"12.80\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"15.00\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"17.20\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"19.40\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"21.60\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"23.80\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"26.00\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"28.20\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"30.40\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"32.60\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"34.80\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"37.00\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"39.20\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"41.40\" y=\"9.00\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"7\" y=\"13\" width=\"50\" height=\"24\" rx=\"1\" fill=\"#1d1f1c\"/><rect x=\"9\" y=\"15.5\" width=\"46\" height=\"19\" fill=\"#9fc36a\"/><rect x=\"10.20\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"12.95\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"15.70\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"18.45\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"21.20\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"23.95\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"26.70\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"29.45\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"32.20\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"34.95\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"37.70\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"40.45\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"43.20\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"45.95\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"48.70\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"51.45\" y=\"17.6\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"10.20\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"12.95\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"15.70\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"18.45\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"21.20\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"23.95\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"26.70\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"29.45\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"32.20\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"34.95\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"37.70\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"40.45\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"43.20\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"45.95\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"48.70\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><rect x=\"51.45\" y=\"25.200000000000003\" width=\"2.3\" height=\"6\" fill=\"#93b85d\"/><text x=\"11.35\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">H</text><text x=\"14.10\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">e</text><text x=\"16.85\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">l</text><text x=\"19.60\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">l</text><text x=\"22.35\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">o</text><text x=\"25.10\" y=\"22\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">,</text><text x=\"11.35\" y=\"29.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">w</text><text x=\"14.10\" y=\"29.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">o</text><text x=\"16.85\" y=\"29.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">r</text><text x=\"19.60\" y=\"29.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">l</text><text x=\"22.35\" y=\"29.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4\" font-weight=\"500\" fill=\"#24331a\">d</text></svg>"
  },
  {
    "id": "tft-st7735",
    "name": "TFT screen",
    "sub": "1.8\" colour, 160 × 128",
    "section": "Switches and displays",
    "keywords": "st7735 spi colour color lcd",
    "send": {
      "type": "place",
      "part": "tft-st7735"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"5\" y=\"5\" width=\"54\" height=\"38\" rx=\"1.8\" fill=\"#1f4c86\"/><rect x=\"7\" y=\"16\" width=\"2\" height=\"16\" fill=\"#c9772a\"/><rect x=\"54.35\" y=\"8.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"12.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"16.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"20.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"24.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"28.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"32.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"54.35\" y=\"36.95\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"10.5\" y=\"7.5\" width=\"40\" height=\"33\" rx=\"1.5\" fill=\"#e6e4de\"/><rect x=\"12.5\" y=\"9.5\" width=\"36\" height=\"29\" rx=\".5\" fill=\"#141517\"/></svg>"
  },
  {
    "id": "i2s-amp",
    "name": "I2S amplifier",
    "sub": "MAX98357A, with a speaker",
    "section": "Switches and displays",
    "keywords": "sound audio max98357 i2s loudspeaker buzzer music",
    "send": {
      "type": "place",
      "part": "i2s-amp"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><circle cx=\"32\" cy=\"15\" r=\"13\" fill=\"#2b2c2e\"/><circle cx=\"32\" cy=\"15\" r=\"10.5\" fill=\"#3d3e41\"/><circle cx=\"32\" cy=\"15\" r=\"4.4\" fill=\"#232426\"/><path d=\"M29.5 27.5V33M34.5 27.5V33\" stroke-width=\"1.2\" stroke=\"#b8372f\" fill=\"none\"/><rect x=\"17\" y=\"30\" width=\"30\" height=\"16\" rx=\"1.4\" fill=\"#2a4f9a\"/><rect x=\"28.5\" y=\"34\" width=\"5\" height=\"5\" rx=\".5\" fill=\"#262422\"/><rect x=\"18.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"22.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"26.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"30.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"34.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"38.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"42.75\" y=\"41.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/></svg>"
  },
  {
    "id": "IRLZ44N",
    "name": "MOSFET",
    "sub": "IRLZ44N, switches motors",
    "section": "Basics",
    "keywords": "n-channel transistor irlz44n irf520 power switch",
    "send": {
      "type": "place",
      "part": "IRLZ44N"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"25.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"31.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"37.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><path d=\"M21 3.5h22v9l-1.8 1v3l1.8 1V20H21v-2.5l1.8-1v-3l-1.8-1z\" fill=\"#c4c7cb\"/><circle cx=\"32\" cy=\"9\" r=\"3.2\" fill=\"#f8f6f0\"/><rect x=\"21\" y=\"16.5\" width=\"22\" height=\"18\" fill=\"#232427\" rx=\"0.8\"/><text x=\"32\" y=\"27.5\" font-size=\"5\" text-anchor=\"middle\" fill=\"#cfcdc8\">IRLZ44N</text></svg>"
  },
  {
    "id": "L7805",
    "name": "5 V regulator",
    "sub": "L7805, from 7 V or more",
    "section": "Basics",
    "keywords": "l7805 7805 voltage supply linear",
    "send": {
      "type": "place",
      "part": "L7805"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"25.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"31.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"37.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><path d=\"M21 3.5h22v9l-1.8 1v3l1.8 1V20H21v-2.5l1.8-1v-3l-1.8-1z\" fill=\"#c4c7cb\"/><circle cx=\"32\" cy=\"9\" r=\"3.2\" fill=\"#f8f6f0\"/><rect x=\"21\" y=\"16.5\" width=\"22\" height=\"18\" fill=\"#232427\" rx=\"0.8\"/><text x=\"32\" y=\"27.5\" font-size=\"5.6\" text-anchor=\"middle\" fill=\"#cfcdc8\">L7805</text></svg>"
  },
  {
    "id": "LD1117V33",
    "name": "3.3 V regulator",
    "sub": "LD1117, from 5 V",
    "section": "Basics",
    "keywords": "ld1117 ams1117 voltage supply linear",
    "send": {
      "type": "place",
      "part": "LD1117V33"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"25.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"31.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"37.2\" y=\"33\" width=\"1.6\" height=\"12\" fill=\"#b9bcc1\"/><path d=\"M21 3.5h22v9l-1.8 1v3l1.8 1V20H21v-2.5l1.8-1v-3l-1.8-1z\" fill=\"#c4c7cb\"/><circle cx=\"32\" cy=\"9\" r=\"3.2\" fill=\"#f8f6f0\"/><rect x=\"21\" y=\"16.5\" width=\"22\" height=\"18\" fill=\"#232427\" rx=\"0.8\"/><text x=\"32\" y=\"24.5\" font-size=\"5\" text-anchor=\"middle\" fill=\"#cfcdc8\">LD1117</text><text x=\"32\" y=\"30.5\" font-size=\"5.6\" text-anchor=\"middle\" fill=\"#cfcdc8\">V33</text></svg>"
  },
  {
    "id": "lcd-1602-i2c",
    "name": "I2C LCD",
    "sub": "16 × 2, on 4 wires",
    "section": "Switches and displays",
    "keywords": "character display 1602 pcf8574 hd44780 backpack liquidcrystal",
    "send": {
      "type": "place",
      "part": "lcd-1602-i2c"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7\" y=\"2\" width=\"31\" height=\"15\" fill=\"#26282b\" rx=\"0.8\"/><circle cx=\"10\" cy=\"4.4\" r=\".85\" fill=\"#d9dbdf\"/><circle cx=\"12.6\" cy=\"4.4\" r=\".85\" fill=\"#d9dbdf\"/><circle cx=\"15.2\" cy=\"4.4\" r=\".85\" fill=\"#d9dbdf\"/><circle cx=\"17.8\" cy=\"4.4\" r=\".85\" fill=\"#d9dbdf\"/><rect x=\"38\" y=\"7.6\" width=\"5\" height=\"4.4\" fill=\"#3a3c40\" rx=\"0.5\"/><rect x=\"9\" y=\"7.2\" width=\"6.6\" height=\"6.6\" fill=\"#2b66cc\" rx=\"0.6\"/><circle cx=\"12.3\" cy=\"10.5\" r=\"1.9\" fill=\"#e4e5e7\"/><path d=\"M12.3 9v3M10.8 10.5h3\" stroke=\"#3a3c40\" stroke-width=\".7\"/><rect x=\"18.4\" y=\"6.4\" width=\"9.2\" height=\"0.9\" fill=\"#b9bcc1\"/><rect x=\"18.4\" y=\"8.3\" width=\"9.2\" height=\"0.9\" fill=\"#b9bcc1\"/><rect x=\"18.4\" y=\"10.2\" width=\"9.2\" height=\"0.9\" fill=\"#b9bcc1\"/><rect x=\"18.4\" y=\"12.1\" width=\"9.2\" height=\"0.9\" fill=\"#b9bcc1\"/><rect x=\"19.6\" y=\"5.6\" width=\"6.8\" height=\"8.6\" fill=\"#111214\" rx=\"0.4\"/><rect x=\"32.4\" y=\"4.4\" width=\"1.6\" height=\"2.8\" fill=\"#ff5a47\" rx=\"0.3\"/><rect x=\"30\" y=\"9\" width=\"1.6\" height=\"2.8\" fill=\"#b9bcc1\" rx=\"0.3\"/><rect x=\"33\" y=\"9\" width=\"1.6\" height=\"2.8\" fill=\"#b9bcc1\" rx=\"0.3\"/><rect x=\"2\" y=\"14.5\" width=\"60\" height=\"31.5\" fill=\"#2f7a3c\" rx=\"1.5\"/><circle cx=\"4.6\" cy=\"17.2\" r=\"1.1\" fill=\"#e9e7e1\"/><circle cx=\"4.6\" cy=\"43.4\" r=\"1.1\" fill=\"#e9e7e1\"/><circle cx=\"59.4\" cy=\"17.2\" r=\"1.1\" fill=\"#e9e7e1\"/><circle cx=\"59.4\" cy=\"43.4\" r=\"1.1\" fill=\"#e9e7e1\"/><circle cx=\"9.00\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"10.86\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"12.72\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"14.58\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"16.44\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"18.30\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"20.16\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"22.02\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"23.88\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"25.74\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"27.60\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"29.46\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"31.32\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"33.18\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"35.04\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><circle cx=\"36.90\" cy=\"16.8\" r=\".6\" fill=\"#d9dbdf\"/><rect x=\"5.5\" y=\"19\" width=\"53\" height=\"23\" fill=\"#1d1f1c\" rx=\"1\"/><rect x=\"8\" y=\"22\" width=\"48\" height=\"17\" fill=\"#9fc36a\"/><rect x=\"9.40\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"10.60\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">I</text><rect x=\"12.25\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"13.45\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">2</text><rect x=\"15.10\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"16.30\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">C</text><rect x=\"17.95\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"20.80\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"22.00\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">L</text><rect x=\"23.65\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"24.85\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">C</text><rect x=\"26.50\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"27.70\" y=\"28.200000000000003\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">D</text><rect x=\"29.35\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"32.20\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"35.05\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"37.90\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"40.75\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"43.60\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"46.45\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"49.30\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"52.15\" y=\"23.6\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"9.40\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"10.60\" y=\"35.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">1</text><rect x=\"12.25\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"13.45\" y=\"35.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">6</text><rect x=\"15.10\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"17.95\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"19.15\" y=\"35.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">x</text><rect x=\"20.80\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"23.65\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><text x=\"24.85\" y=\"35.6\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"4.2\" font-weight=\"500\" fill=\"#24331a\">2</text><rect x=\"26.50\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"29.35\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"32.20\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"35.05\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"37.90\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"40.75\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"43.60\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"46.45\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"49.30\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/><rect x=\"52.15\" y=\"31\" width=\"2.4\" height=\"6.2\" fill=\"#93b85d\"/></svg>"
  },
  {
    "id": "oled-ssd1306",
    "name": "OLED screen",
    "sub": "128 × 64 dots, I2C",
    "section": "Switches and displays",
    "keywords": "ssd1306 i2c 0.96 display",
    "send": {
      "type": "place",
      "part": "oled-ssd1306"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"11\" y=\"3\" width=\"42\" height=\"42\" fill=\"#1f4c86\" rx=\"1.5\"/><circle cx=\"26.00\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"30.00\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"34.00\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"38.00\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"14\" cy=\"6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"50\" cy=\"6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"14\" cy=\"42\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"50\" cy=\"42\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><rect x=\"12\" y=\"9.5\" width=\"40\" height=\"29\" fill=\"#0a0b10\" rx=\"0.8\"/><rect x=\"24\" y=\"38.5\" width=\"16\" height=\"5.5\" fill=\"#b06a1e\"/><path d=\"M17 28v-4h3v4zM22 28v-8h3v8zM27 28v-11h3v11zM32 28v-6h3v6zM37 28v-9h3v9zM42 28v-3h3v3z\" fill=\"#d6ecff\"/><rect x=\"17\" y=\"14\" width=\"11\" height=\"1.6\" fill=\"#d6ecff\"/></svg>"
  },
  {
    "id": "pixels-ws2812-8",
    "name": "LED stick",
    "sub": "8 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb strip colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-8"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M0 19h6\" stroke=\"#262422\" stroke-width=\"1.6\"/><path d=\"M0 22h6\" stroke=\"#2fa84f\" stroke-width=\"1.6\"/><path d=\"M0 25h6\" stroke=\"#e2362a\" stroke-width=\"1.6\"/><path d=\"M58 22h6\" stroke=\"#f0c419\" stroke-width=\"1.6\"/><rect x=\"3\" y=\"17\" width=\"58\" height=\"13\" fill=\"#1f2124\" rx=\"0.8\"/><rect x=\"5.4\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"12.45\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"19.5\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"26.549999999999997\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"33.6\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"40.65\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"47.699999999999996\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><rect x=\"54.75\" y=\"18.6\" width=\"2.4\" height=\"1.6\" fill=\"#b48d5f\"/><circle cx=\"18.1\" cy=\"19.8\" r=\"1.6\" fill=\"#f8f6f0\"/><circle cx=\"45.9\" cy=\"19.8\" r=\"1.6\" fill=\"#f8f6f0\"/><g transform=\"translate(7.30 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"7.30\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(0 95% 60%)\"/><g transform=\"translate(14.35 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"14.35\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(45 95% 60%)\"/><g transform=\"translate(21.40 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"21.40\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(90 95% 60%)\"/><g transform=\"translate(28.45 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"28.45\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(135 95% 60%)\"/><g transform=\"translate(35.50 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"35.50\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(180 95% 60%)\"/><g transform=\"translate(42.55 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"42.55\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(225 95% 60%)\"/><g transform=\"translate(49.60 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"49.60\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(270 95% 60%)\"/><g transform=\"translate(56.65 25.20) rotate(0)\"><rect x=\"-2.95\" y=\"-2.95\" width=\"5.9\" height=\"5.9\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"56.65\" cy=\"25.20\" r=\"2.18\" fill=\"hsl(315 95% 60%)\"/></svg>"
  },
  {
    "id": "pixels-ws2812-16",
    "name": "LED ring",
    "sub": "16 LEDs of any colour",
    "section": "Switches and displays",
    "keywords": "ws2812b sk6812 neopixel pixels addressable rgb circle colour color fastled",
    "send": {
      "type": "place",
      "part": "pixels-ws2812-16"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M28.4 0V6\" stroke=\"#262422\" stroke-width=\"1.5\"/><path d=\"M30.799999999999997 0V5\" stroke=\"#2fa84f\" stroke-width=\"1.5\"/><path d=\"M33.199999999999996 0V5\" stroke=\"#e2362a\" stroke-width=\"1.5\"/><path d=\"M35.599999999999994 0V6\" stroke=\"#f0c419\" stroke-width=\"1.5\"/><circle cx=\"32\" cy=\"25\" r=\"17.6\" fill=\"none\" stroke=\"#1f2124\" stroke-width=\"7.4\"/><g transform=\"translate(32.00 7.40) rotate(0)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"32.00\" cy=\"7.40\" r=\"1.85\" fill=\"hsl(0 95% 60%)\"/><g transform=\"translate(38.74 8.74) rotate(22.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"38.74\" cy=\"8.74\" r=\"1.85\" fill=\"hsl(23 95% 60%)\"/><g transform=\"translate(44.45 12.55) rotate(45)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"44.45\" cy=\"12.55\" r=\"1.85\" fill=\"hsl(45 95% 60%)\"/><g transform=\"translate(48.26 18.26) rotate(67.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"48.26\" cy=\"18.26\" r=\"1.85\" fill=\"hsl(68 95% 60%)\"/><g transform=\"translate(49.60 25.00) rotate(90)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"49.60\" cy=\"25.00\" r=\"1.85\" fill=\"hsl(90 95% 60%)\"/><g transform=\"translate(48.26 31.74) rotate(112.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"48.26\" cy=\"31.74\" r=\"1.85\" fill=\"hsl(113 95% 60%)\"/><g transform=\"translate(44.45 37.45) rotate(135)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"44.45\" cy=\"37.45\" r=\"1.85\" fill=\"hsl(135 95% 60%)\"/><g transform=\"translate(38.74 41.26) rotate(157.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"38.74\" cy=\"41.26\" r=\"1.85\" fill=\"hsl(158 95% 60%)\"/><g transform=\"translate(32.00 42.60) rotate(180)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"32.00\" cy=\"42.60\" r=\"1.85\" fill=\"hsl(180 95% 60%)\"/><g transform=\"translate(25.26 41.26) rotate(202.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"25.26\" cy=\"41.26\" r=\"1.85\" fill=\"hsl(203 95% 60%)\"/><g transform=\"translate(19.55 37.45) rotate(225)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"19.55\" cy=\"37.45\" r=\"1.85\" fill=\"hsl(225 95% 60%)\"/><g transform=\"translate(15.74 31.74) rotate(247.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"15.74\" cy=\"31.74\" r=\"1.85\" fill=\"hsl(248 95% 60%)\"/><g transform=\"translate(14.40 25.00) rotate(270)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"14.40\" cy=\"25.00\" r=\"1.85\" fill=\"hsl(270 95% 60%)\"/><g transform=\"translate(15.74 18.26) rotate(292.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"15.74\" cy=\"18.26\" r=\"1.85\" fill=\"hsl(293 95% 60%)\"/><g transform=\"translate(19.55 12.55) rotate(315)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"19.55\" cy=\"12.55\" r=\"1.85\" fill=\"hsl(315 95% 60%)\"/><g transform=\"translate(25.26 8.74) rotate(337.5)\"><rect x=\"-2.5\" y=\"-2.5\" width=\"5\" height=\"5\" fill=\"#f2f0ea\" rx=\"0.4\"/></g><circle cx=\"25.26\" cy=\"8.74\" r=\"1.85\" fill=\"hsl(338 95% 60%)\"/></svg>"
  },
  {
    "id": "matrix-max7219",
    "name": "LED matrix",
    "sub": "8 × 8 dots, MAX7219",
    "section": "Switches and displays",
    "keywords": "max7219 dot matrix display 8x8 1088as 7219 spi scrolling text ledcontrol",
    "send": {
      "type": "place",
      "part": "matrix-max7219"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"18\" y=\"1\" width=\"28\" height=\"46\" fill=\"#1d6b3c\" rx=\"1.2\"/><rect x=\"25.2\" y=\"2\" width=\"1.4\" height=\"1.8\" fill=\"#d9dbdf\"/><rect x=\"28.3\" y=\"2\" width=\"1.4\" height=\"1.8\" fill=\"#d9dbdf\"/><rect x=\"31.4\" y=\"2\" width=\"1.4\" height=\"1.8\" fill=\"#d9dbdf\"/><rect x=\"34.5\" y=\"2\" width=\"1.4\" height=\"1.8\" fill=\"#d9dbdf\"/><rect x=\"37.6\" y=\"2\" width=\"1.4\" height=\"1.8\" fill=\"#d9dbdf\"/><rect x=\"19.6\" y=\"6.6\" width=\"24.8\" height=\"5.6\" fill=\"#26272a\" rx=\"0.4\"/><rect x=\"21.2\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"21.2\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"24.099999999999998\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"24.099999999999998\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"27\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"27\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"29.9\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"29.9\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"32.8\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"32.8\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"35.7\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"35.7\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"38.599999999999994\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"38.599999999999994\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"41.5\" y=\"5.6\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"41.5\" y=\"12.2\" width=\"1.4\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"18\" y=\"15.6\" width=\"28\" height=\"28\" fill=\"#1b1b1d\" rx=\"0.6\"/><circle cx=\"20.1\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"23.5\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"26.900000000000002\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"30.3\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"33.7\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"37.1\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"40.5\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"43.900000000000006\" cy=\"17.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"20.1\" cy=\"21.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"23.5\" cy=\"21.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"26.900000000000002\" cy=\"21.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"21.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"33.7\" cy=\"21.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"37.1\" cy=\"21.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"21.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"43.900000000000006\" cy=\"21.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"20.1\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"23.5\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"26.900000000000002\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"43.900000000000006\" cy=\"24.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"20.1\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"23.5\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"26.900000000000002\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"43.900000000000006\" cy=\"27.9\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"20.1\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"23.5\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"26.900000000000002\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"43.900000000000006\" cy=\"31.3\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"20.1\" cy=\"34.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"23.5\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"26.900000000000002\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"34.7\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"43.900000000000006\" cy=\"34.7\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"20.1\" cy=\"38.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"23.5\" cy=\"38.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"26.900000000000002\" cy=\"38.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"30.3\" cy=\"38.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"38.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"38.1\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"40.5\" cy=\"38.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"43.900000000000006\" cy=\"38.1\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"20.1\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"23.5\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"26.900000000000002\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"30.3\" cy=\"41.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"33.7\" cy=\"41.5\" r=\"1.35\" fill=\"#ff3b2e\"/><circle cx=\"37.1\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"40.5\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/><circle cx=\"43.900000000000006\" cy=\"41.5\" r=\"1.35\" fill=\"#c4c1ba\"/></svg>"
  },
  {
    "id": "tm1637",
    "name": "Clock display",
    "sub": "4 digits, TM1637",
    "section": "Switches and displays",
    "keywords": "tm1637 7-segment seven segment 7 numbers time counter 3642",
    "send": {
      "type": "place",
      "part": "tm1637"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"56\" y=\"17.4\" width=\"7\" height=\"1.2\" fill=\"#b9bcc1\"/><rect x=\"56\" y=\"21\" width=\"7\" height=\"1.2\" fill=\"#b9bcc1\"/><rect x=\"56\" y=\"24.599999999999998\" width=\"7\" height=\"1.2\" fill=\"#b9bcc1\"/><rect x=\"56\" y=\"28.2\" width=\"7\" height=\"1.2\" fill=\"#b9bcc1\"/><rect x=\"2\" y=\"8\" width=\"56\" height=\"32\" fill=\"#155a9a\" rx=\"0.8\"/><circle cx=\"5.4\" cy=\"11.4\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"5.4\" cy=\"36.6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"54.6\" cy=\"11.4\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"54.6\" cy=\"36.6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><rect x=\"53.6\" y=\"16.2\" width=\"3\" height=\"14.6\" fill=\"#232427\" rx=\"0.4\"/><rect x=\"10.6\" y=\"14\" width=\"41\" height=\"20\" fill=\"#e4e3de\" rx=\"0.6\"/><rect x=\"11.2\" y=\"14.6\" width=\"39.8\" height=\"18.8\" fill=\"#1c1c1e\" rx=\"0.4\"/><path d=\"M15.5 18h2.8\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M19.4 19.2v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M19.4 25.1v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M15.5 30h2.8\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M14.2 25.1v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M14.2 19.2v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M15.5 24h2.8\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M24.7 18h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M28.599999999999998 19.2v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M28.599999999999998 25.1v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M24.7 30h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M23.4 25.1v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M23.4 19.2v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M24.7 24h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M35.29999999999999 18h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M39.199999999999996 19.2v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M39.199999999999996 25.1v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M35.29999999999999 30h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M33.99999999999999 25.1v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M33.99999999999999 19.2v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M35.29999999999999 24h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M44.49999999999999 18h2.8\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M48.4 19.2v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M48.4 25.1v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M44.49999999999999 30h2.8\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M43.199999999999996 25.1v3.7\" stroke=\"#4a4845\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M43.199999999999996 19.2v3.7\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M44.49999999999999 24h2.8\" stroke=\"#ff3b2c\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><circle cx=\"31.1\" cy=\"21\" r=\"1\" fill=\"#ff3b2c\"/><circle cx=\"31.1\" cy=\"27\" r=\"1\" fill=\"#ff3b2c\"/></svg>"
  },
  {
    "id": "keypad-4x4",
    "name": "Keypad",
    "sub": "16 keys, 4 × 4",
    "section": "Switches and displays",
    "keywords": "4x4 keyboard matrix membrane number pad buttons pin code",
    "send": {
      "type": "place",
      "part": "keypad-4x4"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"25\" y=\"36\" width=\"14\" height=\"12\" fill=\"#dcdcd6\"/><rect x=\"26.2\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"28\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"29.8\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"31.6\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"33.4\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"35.2\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"37\" y=\"36\" width=\"0.9\" height=\"12\" fill=\"#a4a7aa\"/><rect x=\"12\" y=\"1\" width=\"40\" height=\"40\" fill=\"#1b1b1d\" rx=\"2.4\"/><rect x=\"13.8\" y=\"2.8\" width=\"36.4\" height=\"36.4\" rx=\"1.6\" fill=\"none\" stroke=\"#f1f1ee\" stroke-width=\".8\"/><rect x=\"16\" y=\"5\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"24.3\" y=\"5\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"32.6\" y=\"5\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"40.900000000000006\" y=\"5\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/><rect x=\"16\" y=\"13.3\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"24.3\" y=\"13.3\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"32.6\" y=\"13.3\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"40.900000000000006\" y=\"13.3\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/><rect x=\"16\" y=\"21.6\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"24.3\" y=\"21.6\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"32.6\" y=\"21.6\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"40.900000000000006\" y=\"21.6\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/><rect x=\"16\" y=\"29.900000000000002\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/><rect x=\"24.3\" y=\"29.900000000000002\" width=\"7\" height=\"7\" fill=\"#3f83cf\" rx=\"0.9\"/><rect x=\"32.6\" y=\"29.900000000000002\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/><rect x=\"40.900000000000006\" y=\"29.900000000000002\" width=\"7\" height=\"7\" fill=\"#d8322c\" rx=\"0.9\"/></svg>"
  },
  {
    "id": "joystick-ky023",
    "name": "Joystick",
    "sub": "Two axes and a switch",
    "section": "Switches and displays",
    "keywords": "ky-023 ps2 thumb stick analog game controller",
    "send": {
      "type": "place",
      "part": "joystick-ky023"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"10\" y=\"38\" width=\"44\" height=\"4\" fill=\"#232427\" rx=\"0.6\"/><rect x=\"4\" y=\"38.4\" width=\"6\" height=\"0.4\" fill=\"#b9bcc1\"/><rect x=\"4\" y=\"39.1\" width=\"6\" height=\"0.4\" fill=\"#b9bcc1\"/><rect x=\"4\" y=\"39.8\" width=\"6\" height=\"0.4\" fill=\"#b9bcc1\"/><rect x=\"4\" y=\"40.5\" width=\"6\" height=\"0.4\" fill=\"#b9bcc1\"/><rect x=\"4\" y=\"41.199999999999996\" width=\"6\" height=\"0.4\" fill=\"#b9bcc1\"/><rect x=\"20\" y=\"26\" width=\"24\" height=\"12\" fill=\"#b9bcc1\" rx=\"0.6\"/><rect x=\"16.4\" y=\"29\" width=\"4\" height=\"7\" fill=\"#26282b\" rx=\"0.6\"/><path d=\"M16 31q1-12 11-15.5V12h10v3.5Q47 19 48 31z\" fill=\"#2b2d30\"/><path d=\"M18.5 8.5Q19 5 32 5t13.5 3.5Q45 12.6 32 12.6T18.5 8.5z\" fill=\"#35383c\"/><path d=\"M21 8.2Q25 6.4 32 6.4\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".35\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "rgb-led",
    "name": "RGB LED",
    "sub": "Common cathode, −",
    "section": "Switches and displays",
    "keywords": "colour color tricolour multicolour",
    "send": {
      "type": "place",
      "part": "rgb-led"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"24.8\" y=\"28\" width=\"1.4\" height=\"13\" fill=\"#b9bcc1\"/><rect x=\"29.2\" y=\"28\" width=\"1.4\" height=\"17.5\" fill=\"#b9bcc1\"/><rect x=\"33.4\" y=\"28\" width=\"1.4\" height=\"15\" fill=\"#b9bcc1\"/><rect x=\"37.8\" y=\"28\" width=\"1.4\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"22.5\" y=\"28\" width=\"19\" height=\"3\" rx=\"1\" fill=\"#d9d8d2\"/><path d=\"M24 29V17a8 8 0 0 1 16 0v12z\" fill=\"#eceae4\"/><circle cx=\"29\" cy=\"22.6\" r=\"3.7\" fill=\"#ff4b3e\" opacity=\".85\"/><circle cx=\"35\" cy=\"22.6\" r=\"3.7\" fill=\"#3f7bff\" opacity=\".85\"/><circle cx=\"32\" cy=\"17.4\" r=\"3.7\" fill=\"#34c759\" opacity=\".85\"/><path d=\"M27 16.5a5 5 0 0 1 3.6-4.2\" stroke=\"#fff\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M18.4 43.5h5\" stroke=\"#8a877f\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "rgb-led-ca",
    "name": "RGB LED",
    "sub": "Common anode, +",
    "section": "Switches and displays",
    "keywords": "colour color tricolour multicolour",
    "send": {
      "type": "place",
      "part": "rgb-led-ca"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"24.8\" y=\"28\" width=\"1.4\" height=\"13\" fill=\"#b9bcc1\"/><rect x=\"29.2\" y=\"28\" width=\"1.4\" height=\"17.5\" fill=\"#b9bcc1\"/><rect x=\"33.4\" y=\"28\" width=\"1.4\" height=\"15\" fill=\"#b9bcc1\"/><rect x=\"37.8\" y=\"28\" width=\"1.4\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"22.5\" y=\"28\" width=\"19\" height=\"3\" rx=\"1\" fill=\"#d9d8d2\"/><path d=\"M24 29V17a8 8 0 0 1 16 0v12z\" fill=\"#eceae4\"/><circle cx=\"29\" cy=\"22.6\" r=\"3.7\" fill=\"#ff4b3e\" opacity=\".85\"/><circle cx=\"35\" cy=\"22.6\" r=\"3.7\" fill=\"#3f7bff\" opacity=\".85\"/><circle cx=\"32\" cy=\"17.4\" r=\"3.7\" fill=\"#34c759\" opacity=\".85\"/><path d=\"M27 16.5a5 5 0 0 1 3.6-4.2\" stroke=\"#fff\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M18.4 43.5h5M20.9 41v5\" stroke=\"#8a877f\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "sensor-mpu6050",
    "name": "Tilt sensor",
    "sub": "MPU-6050, gyro too",
    "section": "Sensors and motors",
    "keywords": "mpu6050 gy-521 accelerometer gyroscope imu motion angle i2c",
    "send": {
      "type": "place",
      "part": "sensor-mpu6050"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7\" y=\"5\" width=\"50\" height=\"38\" fill=\"#1d66ad\" rx=\"1.5\"/><circle cx=\"11.35\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"17.25\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"23.15\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"29.05\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"34.95\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"40.85\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"46.75\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"52.65\" cy=\"8.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"12.5\" cy=\"36.6\" r=\"3.6\" fill=\"#f8f6f0\"/><circle cx=\"51.5\" cy=\"36.6\" r=\"3.6\" fill=\"#f8f6f0\"/><rect x=\"25.3\" y=\"16.2\" width=\"1.7\" height=\"15.6\" fill=\"#c4c8cd\"/><rect x=\"24.2\" y=\"17.6\" width=\"15.6\" height=\"1.6\" fill=\"#c4c8cd\"/><rect x=\"29\" y=\"16.2\" width=\"1.7\" height=\"15.6\" fill=\"#c4c8cd\"/><rect x=\"24.2\" y=\"21\" width=\"15.6\" height=\"1.6\" fill=\"#c4c8cd\"/><rect x=\"32.7\" y=\"16.2\" width=\"1.7\" height=\"15.6\" fill=\"#c4c8cd\"/><rect x=\"24.2\" y=\"24.400000000000002\" width=\"15.6\" height=\"1.6\" fill=\"#c4c8cd\"/><rect x=\"36.400000000000006\" y=\"16.2\" width=\"1.7\" height=\"15.6\" fill=\"#c4c8cd\"/><rect x=\"24.2\" y=\"27.8\" width=\"15.6\" height=\"1.6\" fill=\"#c4c8cd\"/><rect x=\"26\" y=\"18\" width=\"12\" height=\"12\" fill=\"#242528\" rx=\"0.6\"/><rect x=\"26.5\" y=\"34\" width=\"11\" height=\"4.4\" fill=\"#c4c8cd\" rx=\"0.4\"/><rect x=\"28\" y=\"34\" width=\"8\" height=\"4.4\" fill=\"#2a2a2c\"/><rect x=\"42\" y=\"15.6\" width=\"2.2\" height=\"5.4\" fill=\"#c4c8cd\"/><rect x=\"42\" y=\"16.9\" width=\"2.2\" height=\"2.8\" fill=\"#1d1e21\"/><rect x=\"42\" y=\"24\" width=\"2.2\" height=\"5.4\" fill=\"#c4c8cd\"/><rect x=\"42\" y=\"25.3\" width=\"2.2\" height=\"2.8\" fill=\"#c39a6b\"/><rect x=\"45.6\" y=\"15.6\" width=\"2.2\" height=\"5.4\" fill=\"#c4c8cd\"/><rect x=\"45.6\" y=\"16.9\" width=\"2.2\" height=\"2.8\" fill=\"#1d1e21\"/><rect x=\"45.6\" y=\"24\" width=\"2.2\" height=\"5.4\" fill=\"#c4c8cd\"/><rect x=\"45.6\" y=\"25.3\" width=\"2.2\" height=\"2.8\" fill=\"#c39a6b\"/><rect x=\"49.4\" y=\"16.4\" width=\"6\" height=\"6.6\" fill=\"#c4c8cd\" rx=\"0.3\"/><rect x=\"48.9\" y=\"17.8\" width=\"7\" height=\"3.8\" fill=\"#242528\" rx=\"0.4\"/><rect x=\"17.6\" y=\"14.6\" width=\"2.4\" height=\"5.2\" fill=\"#8dffa6\" rx=\"0.4\"/><rect x=\"21\" y=\"24\" width=\"2.2\" height=\"5.4\" fill=\"#c4c8cd\"/><rect x=\"21\" y=\"25.3\" width=\"2.2\" height=\"2.8\" fill=\"#c39a6b\"/><path d=\"M12 14v7.6M10 19.4l2 2.8 2-2.8M11 27h6.6M15.4 25l2.8 2-2.8 2\" fill=\"none\" stroke=\"#eef2f6\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "sensor-bme280",
    "name": "Weather sensor",
    "sub": "BME280, reads the air",
    "section": "Sensors and motors",
    "keywords": "bme280 bmp280 temperature humidity pressure barometer altitude thermometer i2c",
    "send": {
      "type": "place",
      "part": "sensor-bme280"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"16\" y=\"3\" width=\"32\" height=\"42\" fill=\"#8a2f86\" rx=\"1.5\"/><circle cx=\"20.90\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"28.30\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"35.70\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><circle cx=\"43.10\" cy=\"6.2\" r=\"1.25\" fill=\"#d9dbdf\"/><rect x=\"20.2\" y=\"10.6\" width=\"1.4\" height=\"5.4\" fill=\"#f0e6f0\"/><rect x=\"27.6\" y=\"10.6\" width=\"1.4\" height=\"5.4\" fill=\"#f0e6f0\"/><rect x=\"35\" y=\"10.6\" width=\"1.4\" height=\"5.4\" fill=\"#f0e6f0\"/><rect x=\"42.400000000000006\" y=\"10.6\" width=\"1.4\" height=\"5.4\" fill=\"#f0e6f0\"/><text x=\"32\" y=\"22.6\" font-size=\"5.4\" text-anchor=\"middle\" fill=\"#f0e6f0\">BME280</text><rect x=\"20.5\" y=\"25\" width=\"2.7\" height=\"3.6\" fill=\"#d9cda0\" rx=\"0.3\"/><rect x=\"24.4\" y=\"25\" width=\"2.7\" height=\"3.6\" fill=\"#d9cda0\" rx=\"0.3\"/><rect x=\"28.3\" y=\"25\" width=\"2.7\" height=\"3.6\" fill=\"#d9cda0\" rx=\"0.3\"/><circle cx=\"39\" cy=\"34.6\" r=\"6.6\" fill=\"#dacfa6\"/><circle cx=\"39\" cy=\"34.6\" r=\"4.6\" fill=\"#f8f6f0\"/><rect x=\"20.4\" y=\"31\" width=\"1.4\" height=\"11.6\" fill=\"#c4c8cd\"/><rect x=\"22.9\" y=\"31\" width=\"1.4\" height=\"11.6\" fill=\"#c4c8cd\"/><rect x=\"25.4\" y=\"31\" width=\"1.4\" height=\"11.6\" fill=\"#c4c8cd\"/><rect x=\"27.9\" y=\"31\" width=\"1.4\" height=\"11.6\" fill=\"#c4c8cd\"/><rect x=\"20\" y=\"32.4\" width=\"9.2\" height=\"8.8\" fill=\"#8f9296\" rx=\"0.8\"/><rect x=\"20.8\" y=\"33.1\" width=\"7.6\" height=\"7.4\" fill=\"#d3d5d8\" rx=\"0.8\"/><circle cx=\"22.7\" cy=\"35\" r=\".9\" fill=\"#1b1c1e\"/></svg>"
  },
  {
    "id": "sensor-ds3231",
    "name": "Real-time clock",
    "sub": "DS3231, keeps the time",
    "section": "Sensors and motors",
    "keywords": "ds3231 rtc date alarm zs-042 ds1307 i2c",
    "send": {
      "type": "place",
      "part": "sensor-ds3231"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"21.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"25.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"29.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"33.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"37.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"41.4\" y=\"42\" width=\"1.3\" height=\"5\" fill=\"#b9bcc1\"/><circle cx=\"32\" cy=\"22\" r=\"16\" fill=\"#26272a\"/><rect x=\"17.4\" y=\"1.5\" width=\"29.2\" height=\"42\" fill=\"#1d66ad\" rx=\"1.6\"/><circle cx=\"26\" cy=\"4.6\" r=\"1.1\" fill=\"#d9dbdf\"/><circle cx=\"30\" cy=\"4.6\" r=\"1.1\" fill=\"#d9dbdf\"/><circle cx=\"34\" cy=\"4.6\" r=\"1.1\" fill=\"#d9dbdf\"/><circle cx=\"38\" cy=\"4.6\" r=\"1.1\" fill=\"#d9dbdf\"/><circle cx=\"20\" cy=\"7.4\" r=\"1.4\" fill=\"#f8f6f0\"/><circle cx=\"20\" cy=\"35.4\" r=\"1.4\" fill=\"#f8f6f0\"/><circle cx=\"44\" cy=\"35.4\" r=\"1.4\" fill=\"#f8f6f0\"/><rect x=\"20.6\" y=\"9.6\" width=\"6.8\" height=\"2.4\" fill=\"#c4c8cd\" rx=\"0.4\"/><rect x=\"22\" y=\"9.6\" width=\"4\" height=\"2.4\" fill=\"#c8542c\"/><rect x=\"19\" y=\"14.6\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"19\" y=\"16.8\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"19\" y=\"19\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"19\" y=\"21.2\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"19\" y=\"23.4\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"19\" y=\"25.6\" width=\"13\" height=\"1.1\" fill=\"#c4c8cd\"/><rect x=\"20.6\" y=\"13.6\" width=\"9.8\" height=\"13.6\" fill=\"#242528\" rx=\"0.5\"/><rect x=\"35.4\" y=\"19.4\" width=\"9.8\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"35.4\" y=\"21.5\" width=\"9.8\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"35.4\" y=\"23.599999999999998\" width=\"9.8\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"35.4\" y=\"25.7\" width=\"9.8\" height=\"1\" fill=\"#c4c8cd\"/><rect x=\"37\" y=\"18.6\" width=\"6.6\" height=\"8.6\" fill=\"#242528\" rx=\"0.5\"/><rect x=\"37.6\" y=\"8\" width=\"3\" height=\"8.4\" fill=\"#eef2f6\" rx=\"0.3\"/><rect x=\"20.2\" y=\"29\" width=\"2.6\" height=\"4.2\" fill=\"#ff5a47\" rx=\"0.4\"/><rect x=\"24\" y=\"29\" width=\"2.2\" height=\"4.2\" fill=\"#c4c8cd\"/><rect x=\"24\" y=\"30\" width=\"2.2\" height=\"2.2\" fill=\"#1d1e21\"/><rect x=\"27.4\" y=\"29\" width=\"2.2\" height=\"4.2\" fill=\"#c4c8cd\"/><rect x=\"27.4\" y=\"30\" width=\"2.2\" height=\"2.2\" fill=\"#c39a6b\"/><rect x=\"30.6\" y=\"29\" width=\"2.2\" height=\"4.2\" fill=\"#c4c8cd\"/><rect x=\"30.6\" y=\"30\" width=\"2.2\" height=\"2.2\" fill=\"#c39a6b\"/><rect x=\"34.4\" y=\"29.2\" width=\"4.4\" height=\"3.8\" fill=\"#c4c8cd\" rx=\"0.3\"/><rect x=\"34.4\" y=\"30\" width=\"4.4\" height=\"2.2\" fill=\"#1d1e21\"/><rect x=\"39.8\" y=\"29.2\" width=\"4.4\" height=\"3.8\" fill=\"#c4c8cd\" rx=\"0.3\"/><rect x=\"39.8\" y=\"30\" width=\"4.4\" height=\"2.2\" fill=\"#1d1e21\"/><rect x=\"19.8\" y=\"39.4\" width=\"24.4\" height=\"4.4\" fill=\"#26272a\" rx=\"0.5\"/></svg>"
  },
  {
    "id": "sensor-hcsr04",
    "name": "Distance sensor",
    "sub": "HC-SR04, ultrasonic",
    "section": "Sensors and motors",
    "keywords": "hcsr04 hc-sr04 ultrasound sonar range proximity ping echo",
    "send": {
      "type": "place",
      "part": "sensor-hcsr04"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"26.1\" y=\"36\" width=\"1.2\" height=\"7\" fill=\"#b9bcc1\"/><rect x=\"29.700000000000003\" y=\"36\" width=\"1.2\" height=\"7\" fill=\"#b9bcc1\"/><rect x=\"33.300000000000004\" y=\"36\" width=\"1.2\" height=\"7\" fill=\"#b9bcc1\"/><rect x=\"36.900000000000006\" y=\"36\" width=\"1.2\" height=\"7\" fill=\"#b9bcc1\"/><rect x=\"2\" y=\"9\" width=\"60\" height=\"28\" fill=\"#1d66ad\" rx=\"0.8\"/><circle cx=\"4.4\" cy=\"11.4\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"4.4\" cy=\"34.6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"59.6\" cy=\"11.4\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"59.6\" cy=\"34.6\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"14.6\" cy=\"22.6\" r=\"11.2\" fill=\"#9da1a6\"/><circle cx=\"14.6\" cy=\"22.6\" r=\"10.4\" fill=\"#d5d8da\"/><circle cx=\"14.6\" cy=\"22.6\" r=\"8.4\" fill=\"#232427\"/><circle cx=\"14.6\" cy=\"22.6\" r=\"5\" fill=\"#9a9da0\"/><circle cx=\"14.6\" cy=\"22.6\" r=\"2.2\" fill=\"#d5d8da\"/><circle cx=\"49.4\" cy=\"22.6\" r=\"11.2\" fill=\"#9da1a6\"/><circle cx=\"49.4\" cy=\"22.6\" r=\"10.4\" fill=\"#d5d8da\"/><circle cx=\"49.4\" cy=\"22.6\" r=\"8.4\" fill=\"#232427\"/><circle cx=\"49.4\" cy=\"22.6\" r=\"5\" fill=\"#9a9da0\"/><circle cx=\"49.4\" cy=\"22.6\" r=\"2.2\" fill=\"#d5d8da\"/><rect x=\"26.6\" y=\"11\" width=\"10.8\" height=\"5\" fill=\"#d8d6d0\" rx=\"2.5\"/><rect x=\"27.6\" y=\"12\" width=\"8.8\" height=\"3\" fill=\"#b3b1aa\" rx=\"1.5\"/><circle cx=\"26.7\" cy=\"34.4\" r=\"1.2\" fill=\"#d9dbdf\"/><circle cx=\"30.3\" cy=\"34.4\" r=\"1.2\" fill=\"#d9dbdf\"/><circle cx=\"33.9\" cy=\"34.4\" r=\"1.2\" fill=\"#d9dbdf\"/><circle cx=\"37.5\" cy=\"34.4\" r=\"1.2\" fill=\"#d9dbdf\"/><rect x=\"26.2\" y=\"27\" width=\"1\" height=\"4.6\" fill=\"#dfe8f2\"/><rect x=\"29.8\" y=\"27\" width=\"1\" height=\"4.6\" fill=\"#dfe8f2\"/><rect x=\"33.4\" y=\"27\" width=\"1\" height=\"4.6\" fill=\"#dfe8f2\"/><rect x=\"37\" y=\"27\" width=\"1\" height=\"4.6\" fill=\"#dfe8f2\"/></svg>"
  },
  {
    "id": "sensor-dht22",
    "name": "Humidity sensor",
    "sub": "DHT22, temperature too",
    "section": "Sensors and motors",
    "keywords": "dht22 am2302 dht21 am2301 thermometer weather damp",
    "send": {
      "type": "place",
      "part": "sensor-dht22"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"28.4\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"31.299999999999997\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"34.199999999999996\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"24.6\" y=\"12\" width=\"14.8\" height=\"33\" fill=\"#26282b\" rx=\"0.4\"/><circle cx=\"32\" cy=\"36.6\" r=\"2.3\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\"1.3\"/><rect x=\"27.2\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"30\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"32.8\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"35.599999999999994\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"27.4\" y=\"42.2\" width=\"9.2\" height=\"2.8\" fill=\"#141517\"/><path d=\"M23.5 9.5l3.74 -5.6h9.520000000000001l3.74 5.6z\" fill=\"#d6d4cd\"/><circle cx=\"32\" cy=\"6.148\" r=\"1.6\" fill=\"#26282b\"/><rect x=\"23.5\" y=\"8.5\" width=\"17\" height=\"23\" fill=\"#eceae4\" rx=\"1\"/><rect x=\"27.9\" y=\"10.7\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"10.7\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"10.7\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"13.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"13.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"13.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"16.5\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"16.5\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"16.5\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"19.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"19.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"19.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"22.299999999999997\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"22.299999999999997\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"22.299999999999997\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"10.7\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"38.1\" y=\"10.7\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"13.6\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"38.1\" y=\"13.6\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"16.5\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"38.1\" y=\"16.5\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"19.4\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"38.1\" y=\"19.4\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"22.299999999999997\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"38.1\" y=\"22.299999999999997\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"23.5\" y=\"30.3\" width=\"17\" height=\"1.2\" fill=\"rgba(0,0,0,.16)\" rx=\"0.6\"/></svg>"
  },
  {
    "id": "sensor-dht11",
    "name": "DHT11 sensor",
    "sub": "Humidity and temperature",
    "section": "Sensors and motors",
    "keywords": "dht11 ky-015 thermometer weather damp",
    "send": {
      "type": "place",
      "part": "sensor-dht11"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"28.4\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"31.299999999999997\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"34.199999999999996\" y=\"43\" width=\"1.4\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"24.6\" y=\"11\" width=\"14.8\" height=\"33\" fill=\"#26282b\" rx=\"0.4\"/><circle cx=\"32\" cy=\"36.6\" r=\"2.3\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\"1.3\"/><rect x=\"27.2\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"30\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"32.8\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"35.599999999999994\" y=\"31\" width=\"1.2\" height=\"2\" fill=\"#c4c8cd\"/><rect x=\"27.4\" y=\"42.2\" width=\"9.2\" height=\"2.8\" fill=\"#141517\"/><rect x=\"24.3\" y=\"14\" width=\"15.4\" height=\"17.5\" fill=\"#2a9fd3\" rx=\"1\"/><rect x=\"27.9\" y=\"15.8\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"15.8\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"15.8\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"18.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"18.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"18.6\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"21.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"21.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"21.4\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"24.2\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"24.2\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"24.2\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"27.9\" y=\"27\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"31.099999999999998\" y=\"27\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"34.3\" y=\"27\" width=\"1.8\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"15.8\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"37.300000000000004\" y=\"15.8\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"18.6\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"37.300000000000004\" y=\"18.6\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"21.4\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"37.300000000000004\" y=\"21.4\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"24.2\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"37.300000000000004\" y=\"24.2\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"27\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"37.300000000000004\" y=\"27\" width=\"2.4\" height=\"1.8\" fill=\"#30342f\"/><rect x=\"24.3\" y=\"30.3\" width=\"15.4\" height=\"1.2\" fill=\"rgba(0,0,0,.16)\" rx=\"0.6\"/></svg>"
  },
  {
    "id": "sensor-ds18b20",
    "name": "Thermometer",
    "sub": "DS18B20, on one wire",
    "section": "Sensors and motors",
    "keywords": "ds18b20 18b20 dallas onewire 1-wire temperature sensor probe",
    "send": {
      "type": "place",
      "part": "sensor-ds18b20"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M27.2 26v6.5l-5.4 6V47M32 26v21M36.8 26v6.5l5.4 6V47\" fill=\"none\" stroke=\"#b9bcc1\" stroke-width=\"1.8\"/><path d=\"M22.5 6.5Q22.5 4 25 4h14q2.5 0 2.5 2.5V28h-19z\" fill=\"#1b1c1e\"/><rect x=\"24.3\" y=\"5.6\" width=\"15.4\" height=\"22.4\" fill=\"#2a2b2e\" rx=\"0.6\"/><text x=\"32\" y=\"13.2\" font-size=\"5\" text-anchor=\"middle\" fill=\"#d3d2cd\">18B20</text><text x=\"32\" y=\"19.4\" font-size=\"4.2\" text-anchor=\"middle\" fill=\"#9b9a96\">2034C4</text><text x=\"32\" y=\"24.8\" font-size=\"4.2\" text-anchor=\"middle\" fill=\"#9b9a96\">+817AB</text></svg>"
  },
  {
    "id": "sensor-tmp36",
    "name": "Temperature sensor",
    "sub": "TMP36, gives volts",
    "section": "Sensors and motors",
    "keywords": "tmp36 tmp35 lm35 analog analogue thermometer",
    "send": {
      "type": "place",
      "part": "sensor-tmp36"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M27.2 26v6.5l-5.4 6V47M32 26v21M36.8 26v6.5l5.4 6V47\" fill=\"none\" stroke=\"#b9bcc1\" stroke-width=\"1.8\"/><path d=\"M22.5 6.5Q22.5 4 25 4h14q2.5 0 2.5 2.5V28h-19z\" fill=\"#1b1c1e\"/><rect x=\"24.3\" y=\"5.6\" width=\"15.4\" height=\"22.4\" fill=\"#2a2b2e\" rx=\"0.6\"/><text x=\"32\" y=\"13.2\" font-size=\"5\" text-anchor=\"middle\" fill=\"#d3d2cd\">TMP36</text><text x=\"32\" y=\"19.4\" font-size=\"4.2\" text-anchor=\"middle\" fill=\"#9b9a96\">GT9Z</text><text x=\"32\" y=\"24.8\" font-size=\"4.2\" text-anchor=\"middle\" fill=\"#9b9a96\">#2218</text></svg>"
  },
  {
    "id": "sensor-thermistor",
    "name": "Thermistor",
    "sub": "10 kΩ, for temperature",
    "section": "Sensors and motors",
    "keywords": "ntc mf52 thermometer heat analog",
    "send": {
      "type": "place",
      "part": "sensor-thermistor"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M28.6 26L26 34v13M35.4 26l2.6 8v13\" fill=\"none\" stroke=\"#b9bcc1\" stroke-width=\"1.5\"/><path d=\"M32 4c6 0 9.4 5 9.4 10.6 0 6.4-3.8 9.4-4.4 15.6h-1.6L32 25.8l-3.4 4.4H27c-.6-6.2-4.4-9.2-4.4-15.6C22.6 9 26 4 32 4z\" fill=\"#1d1e21\"/><path d=\"M26.4 14.4c0-3.4 1.6-6 4-6.8\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "sensor-light",
    "name": "Light sensor",
    "sub": "Photoresistor, GL5528",
    "section": "Sensors and motors",
    "keywords": "ldr photocell gl5528 light-dependent brightness dark analog",
    "send": {
      "type": "place",
      "part": "sensor-light"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M24.5 28v19M39.5 28v19\" stroke=\"#b9bcc1\" stroke-width=\"1.8\"/><path d=\"M22.4 4.4h19.2a16.6 16.6 0 0 1 0 27.2H22.4a16.6 16.6 0 0 1 0-27.2z\" fill=\"#c5532f\"/><path d=\"M23.2 6h17.6a14.6 14.6 0 0 1 0 24H23.2a14.6 14.6 0 0 1 0-24z\" fill=\"#dddcd7\"/><path d=\"M44 7H28.4a1.85 1.85 0 0 0 0 3.7h7.2a1.85 1.85 0 0 1 0 3.7h-7.2a1.85 1.85 0 0 0 0 3.7h7.2a1.85 1.85 0 0 1 0 3.7h-7.2a1.85 1.85 0 0 0 0 3.7h7.2a1.85 1.85 0 0 1 0 3.7H20\" fill=\"none\" stroke=\"#a93d22\" stroke-width=\"1.6\"/><circle cx=\"20.6\" cy=\"18\" r=\"2.1\" fill=\"#b9bcc1\" stroke=\"#8f9297\" stroke-width=\".6\"/><circle cx=\"43.4\" cy=\"18\" r=\"2.1\" fill=\"#b9bcc1\" stroke=\"#8f9297\" stroke-width=\".6\"/></svg>"
  },
  {
    "id": "sensor-ir",
    "name": "Remote control",
    "sub": "Infrared, and its receiver",
    "section": "Sensors and motors",
    "keywords": "ir infrared receiver vs1838b hx1838 tsop38238 tsop4838 nec irremote ky-022 tv",
    "send": {
      "type": "place",
      "part": "sensor-ir"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"8.6\" y=\"22\" width=\"1.2\" height=\"14\" fill=\"#b9bcc1\"/><rect x=\"12\" y=\"22\" width=\"1.2\" height=\"14\" fill=\"#b9bcc1\"/><rect x=\"15.399999999999999\" y=\"22\" width=\"1.2\" height=\"14\" fill=\"#b9bcc1\"/><rect x=\"6\" y=\"9\" width=\"13.4\" height=\"14\" fill=\"#1d1a22\" rx=\"1\"/><circle cx=\"12.7\" cy=\"16\" r=\"4.6\" fill=\"#322c3a\"/><path d=\"M10 14.4a3.4 3.4 0 0 1 2-1.8\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\"/><g transform=\"rotate(14 42 24)\"><rect x=\"31\" y=\"2\" width=\"21\" height=\"44\" fill=\"#1a1a1c\" rx=\"2.8\"/><circle cx=\"36\" cy=\"7.0\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"41.5\" cy=\"7.0\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"47\" cy=\"7.0\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"36\" cy=\"12.1\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"41.5\" cy=\"12.1\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"47\" cy=\"12.1\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"36\" cy=\"17.2\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"41.5\" cy=\"17.2\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"47\" cy=\"17.2\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"36\" cy=\"22.3\" r=\"2\" fill=\"#d9302a\"/><circle cx=\"41.5\" cy=\"22.3\" r=\"2\" fill=\"#f4f4f1\"/><circle cx=\"47\" cy=\"22.3\" r=\"2\" fill=\"#d9302a\"/><path d=\"M39.4 28h4.2v3h3v4.2h-3v3h-4.2v-3h-3V31h3z\" fill=\"#f2f2ef\"/><circle cx=\"41.5\" cy=\"33.1\" r=\"1.8\" fill=\"#d9302a\"/><circle cx=\"41.5\" cy=\"28.7\" r=\"1.8\" fill=\"#2a95dc\"/><circle cx=\"41.5\" cy=\"37.5\" r=\"1.8\" fill=\"#2a95dc\"/><circle cx=\"37.1\" cy=\"33.1\" r=\"1.8\" fill=\"#2a95dc\"/><circle cx=\"45.9\" cy=\"33.1\" r=\"1.8\" fill=\"#2a95dc\"/></g></svg>"
  },
  {
    "id": "sensor-pir",
    "name": "Motion sensor",
    "sub": "HC-SR501, sees people",
    "section": "Sensors and motors",
    "keywords": "pir hcsr501 hc-sr501 infrared movement presence alarm person detector",
    "send": {
      "type": "place",
      "part": "sensor-pir"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4.5\" y=\"3\" width=\"55\" height=\"42\" fill=\"#1d6b3c\" rx=\"0.8\"/><rect x=\"5.7\" y=\"4.2\" width=\"52.6\" height=\"39.6\" fill=\"none\" stroke=\"#dfe7e1\" stroke-width=\"1.2\"/><circle cx=\"8.6\" cy=\"24\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"55.4\" cy=\"24\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"8.6\" cy=\"8.2\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"8.6\" cy=\"11.6\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"8.6\" cy=\"36.4\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"8.6\" cy=\"39.8\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"55.4\" cy=\"8.2\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"55.4\" cy=\"11.6\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"55.4\" cy=\"36.4\" r=\"1.2\" fill=\"#c9ccd1\"/><circle cx=\"55.4\" cy=\"39.8\" r=\"1.2\" fill=\"#c9ccd1\"/><rect x=\"12\" y=\"4\" width=\"40\" height=\"40\" fill=\"#dfe1df\" rx=\"1.6\"/><circle cx=\"32\" cy=\"24\" r=\"19.4\" fill=\"#c3cccf\"/><circle cx=\"32\" cy=\"24\" r=\"18.6\" fill=\"#f3f6f7\"/><circle cx=\"32\" cy=\"24\" r=\"16.4\" fill=\"#d3e0e6\"/><g fill=\"none\" stroke=\"#f3f6f7\" stroke-width=\"1.3\"><path d=\"M32 19.4l4 2.3v4.6l-4 2.3-4-2.3v-4.6z\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(0 32 24)\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(60 32 24)\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(120 32 24)\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(180 32 24)\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(240 32 24)\"/><path d=\"M32 19.4v-4.6l5.6-1.4 2.8 4.6\" transform=\"rotate(300 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(0 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(30 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(60 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(90 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(120 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(150 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(180 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(210 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(240 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(270 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(300 32 24)\"/><path d=\"M32 13.8V7\" transform=\"rotate(330 32 24)\"/></g><path d=\"M20 18a14 14 0 0 1 8.6-7.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "servo-sg90",
    "name": "Servo",
    "sub": "SG90, turns to an angle",
    "section": "Sensors and motors",
    "keywords": "micro servo sg90 motor arm 9g",
    "send": {
      "type": "place",
      "part": "servo-sg90"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M43 40.2h6q6 0 6-7V22q0-6 5-6h3\" fill=\"none\" stroke=\"#5b3423\" stroke-width=\"1.6\" transform=\"translate(0 0)\"/><path d=\"M43 38.7h6q6.6 0 6.4-7V22.4q0-6 5-6h3\" fill=\"none\" stroke=\"#c0282c\" stroke-width=\"1.6\" transform=\"translate(0.2 0)\"/><path d=\"M43 37.2h6q7.2 0 6.8-7V22.8q0-6 5-6h3\" fill=\"none\" stroke=\"#f08a1d\" stroke-width=\"1.6\" transform=\"translate(0.4 0)\"/><rect x=\"9\" y=\"21\" width=\"42\" height=\"4.4\" fill=\"#3157c9\" rx=\"0.7\"/><rect x=\"15\" y=\"14.5\" width=\"30\" height=\"31\" fill=\"#2347b5\" rx=\"1.2\"/><rect x=\"29.5\" y=\"9.5\" width=\"14.5\" height=\"6.5\" fill=\"#2a50c2\" rx=\"1.4\"/><path d=\"M15.6 21h28.8M15.6 25.4h28.8\" stroke=\"#16308a\" stroke-width=\".7\"/><rect x=\"32.6\" y=\"6\" width=\"8.4\" height=\"4.6\" fill=\"#dcdad3\" rx=\"0.8\"/><path d=\"M41.4 2.2v4.6H16.5a2 2 0 0 1 0-4z\" fill=\"#f4f3ee\" stroke=\"#c9c7bf\" stroke-width=\".5\"/><path d=\"M20.5 2.6v4.2h-4a2 2 0 0 1 0-4z\" fill=\"#d63a2f\"/><rect x=\"18.5\" y=\"27.4\" width=\"23\" height=\"15.6\" fill=\"#17171a\"/><rect x=\"19.5\" y=\"28.4\" width=\"21\" height=\"13.6\" fill=\"none\" stroke=\"#e6cf86\" stroke-width=\".5\"/><rect x=\"21\" y=\"33.6\" width=\"18\" height=\"3.6\" fill=\"#e6cf86\"/><text x=\"30\" y=\"32.6\" font-size=\"3.7\" text-anchor=\"middle\" fill=\"#e6cf86\">MICRO SERVO</text><text x=\"30\" y=\"41\" font-size=\"3.7\" text-anchor=\"middle\" fill=\"#e6cf86\">SG90</text></svg>"
  },
  {
    "id": "motor-dc",
    "name": "DC motor",
    "sub": "4.5 to 9 V, with a fan",
    "section": "Sensors and motors",
    "keywords": "hobby toy 130 brushed spin",
    "send": {
      "type": "place",
      "part": "motor-dc"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M14 15.5H9q-5 0-5-5V3\" fill=\"none\" stroke=\"#d3343f\" stroke-width=\"2\"/><path d=\"M14 32.5H9q-5 0-5 5V45\" fill=\"none\" stroke=\"#2a2c30\" stroke-width=\"2\"/><rect x=\"10\" y=\"18.5\" width=\"4\" height=\"11\" fill=\"#dedacb\" rx=\"1\"/><rect x=\"13\" y=\"11.5\" width=\"8\" height=\"25\" fill=\"#eeeade\" rx=\"2\"/><path d=\"M20 11.5h20.5q3 0 3 3v19q0 3-3 3H20z\" fill=\"#aeb3b9\"/><path d=\"M20 14.6h23.4v4.2H20z\" fill=\"#d6dade\"/><path d=\"M20 32.4h23.4v1.1q0 3-3 3H20z\" fill=\"#8b9097\"/><rect x=\"27.5\" y=\"19.6\" width=\"7\" height=\"1.5\" fill=\"#2b2c2f\"/><rect x=\"27.5\" y=\"26.9\" width=\"7\" height=\"1.5\" fill=\"#2b2c2f\"/><rect x=\"43.5\" y=\"20\" width=\"2.6\" height=\"8\" fill=\"#c4c8cd\" rx=\"0.6\"/><rect x=\"46\" y=\"22.9\" width=\"13\" height=\"2.2\" fill=\"#dfe2e6\" rx=\"0.6\"/><path d=\"M50.2 21.4q-2.4-5 .6-9.4 4.6 1.6 3.8 9.4zM50.2 26.6q-2.4 5 .6 9.4 4.6-1.6 3.8-9.4z\" fill=\"#ef6a1f\"/><rect x=\"49\" y=\"20.8\" width=\"6.6\" height=\"6.4\" fill=\"#d9590f\" rx=\"1\"/></svg>"
  },
  {
    "id": "stepper-28byj48",
    "name": "Stepper motor",
    "sub": "28BYJ-48 and its driver",
    "section": "Sensors and motors",
    "keywords": "28byj-48 uln2003 step geared turn",
    "send": {
      "type": "place",
      "part": "stepper-28byj48"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M20 13.5c6-1 5 7 12 7\" fill=\"none\" stroke=\"#2a4fc0\" stroke-width=\"1.3\"/><path d=\"M20 15.5c6-1 5 6 12 6\" fill=\"none\" stroke=\"#e98bb4\" stroke-width=\"1.3\"/><path d=\"M20 17.5c6-1 5 5 12 5\" fill=\"none\" stroke=\"#eebf2b\" stroke-width=\"1.3\"/><path d=\"M20 19.5c6-1 5 4 12 4\" fill=\"none\" stroke=\"#ea7a28\" stroke-width=\"1.3\"/><path d=\"M20 21.5c6-1 5 3 12 3\" fill=\"none\" stroke=\"#cf2f30\" stroke-width=\"1.3\"/><rect x=\"2\" y=\"7.5\" width=\"25\" height=\"27\" fill=\"#1d6b3c\" rx=\"0.8\"/><circle cx=\"4.4\" cy=\"9.9\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"24.6\" cy=\"9.9\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"4.4\" cy=\"32.1\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><circle cx=\"24.6\" cy=\"32.1\" r=\"1.5\" fill=\"#f8f6f0\" stroke=\"#c9ccd1\" stroke-width=\".7\"/><rect x=\"4\" y=\"13\" width=\"2.4\" height=\"9.6\" fill=\"#2b2c2f\"/><rect x=\"8\" y=\"9\" width=\"7.4\" height=\"16\" fill=\"#2b2c2f\" rx=\"0.6\"/><rect x=\"8.4\" y=\"10.6\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"10.6\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"8.4\" y=\"13\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"13\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"8.4\" y=\"15.399999999999999\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"15.399999999999999\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"8.4\" y=\"17.799999999999997\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"17.799999999999997\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"8.4\" y=\"20.2\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"20.2\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"8.4\" y=\"22.6\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"13.8\" y=\"22.6\" width=\"1.2\" height=\"1.3\" fill=\"#c9ccd1\"/><rect x=\"17\" y=\"10.6\" width=\"4\" height=\"12.6\" fill=\"#f1efe8\" rx=\"0.5\"/><circle cx=\"24\" cy=\"14\" r=\"1.5\" fill=\"#ff3b34\"/><circle cx=\"24\" cy=\"17.7\" r=\"1.5\" fill=\"#ff3b34\"/><circle cx=\"24\" cy=\"21.4\" r=\"1.5\" fill=\"#c9d2cd\"/><circle cx=\"24\" cy=\"25.1\" r=\"1.5\" fill=\"#c9d2cd\"/><rect x=\"8\" y=\"28\" width=\"7.6\" height=\"2.4\" fill=\"#2b2c2f\"/><rect x=\"29.5\" y=\"17\" width=\"6\" height=\"15\" fill=\"#2487d8\" rx=\"0.8\"/><circle cx=\"46\" cy=\"7.8\" r=\"2.9\" fill=\"none\" stroke=\"#b9bdc0\" stroke-width=\"2.2\"/><circle cx=\"46\" cy=\"41.2\" r=\"2.9\" fill=\"none\" stroke=\"#b9bdc0\" stroke-width=\"2.2\"/><circle cx=\"46\" cy=\"24.5\" r=\"13.6\" fill=\"#a4a9ad\"/><circle cx=\"46\" cy=\"24.5\" r=\"12.7\" fill=\"#c9cccd\"/><path d=\"M31.5 19.5h5v10h-5z\" fill=\"#c9cccd\"/><circle cx=\"53\" cy=\"24.5\" r=\"4.4\" fill=\"#dfe1e1\" stroke=\"#a4a9ad\" stroke-width=\".5\"/><path d=\"M53 26.6h-9.5v1.6l-5.8-3.7 5.8-3.7v1.6H53z\" fill=\"#e04a28\"/><circle cx=\"53\" cy=\"24.5\" r=\"3.1\" fill=\"#e04a28\"/><rect x=\"51.2\" y=\"23.4\" width=\"3.6\" height=\"2.2\" fill=\"#c9a24d\" rx=\"0.4\"/></svg>"
  },
  {
    "id": "relay-5v",
    "name": "Relay",
    "sub": "5 V coil, 2 contacts",
    "section": "Sensors and motors",
    "keywords": "g5v-2 dpdt coil contact switch click mains",
    "send": {
      "type": "place",
      "part": "relay-5v"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.8\" y=\"7.4\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"12.8\" y=\"35.6\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"28.4\" y=\"7.4\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"28.4\" y=\"35.6\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"38.8\" y=\"7.4\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"38.8\" y=\"35.6\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"49.2\" y=\"7.4\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><rect x=\"49.2\" y=\"35.6\" width=\"2\" height=\"5\" fill=\"#c4c8cd\"/><path d=\"M9.5 11.5h45a1 1 0 0 1 1 1v23a1 1 0 0 1-1 1h-45a1 1 0 0 1-1-1V27h3.4v-6H8.5v-8.5a1 1 0 0 1 1-1z\" fill=\"#2b2c2f\"/><rect x=\"8.5\" y=\"21\" width=\"3.4\" height=\"6\" fill=\"#1d1e20\"/><text x=\"14\" y=\"20.2\" font-size=\"5.4\" fill=\"#cfd1d5\">5VDC</text><path d=\"M36 16v4.4M36 32v-4.4M33.6 20.4h4.8v7.2h-4.8zM42 16v5.6h7.6l-1.4-2.8M42 32v-5.6h7.6l-1.4 2.8M46.4 16v2.6M46.4 32v-2.6M52 16v2.6M52 32v-2.6\" fill=\"none\" stroke=\"#cfd1d5\" stroke-width=\".9\"/></svg>"
  },
  {
    "id": "buzzer-active",
    "name": "Active buzzer",
    "sub": "Beeps by itself",
    "section": "Sensors and motors",
    "keywords": "alarm beeper tone",
    "send": {
      "type": "place",
      "part": "buzzer-active"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><circle cx=\"30\" cy=\"24\" r=\"17.5\" fill=\"#26272a\"/><circle cx=\"30\" cy=\"24\" r=\"16.2\" fill=\"#303236\"/><circle cx=\"30\" cy=\"24\" r=\"3.4\" fill=\"#141517\"/><circle cx=\"30\" cy=\"24\" r=\"2.5\" fill=\"#5b4032\"/><circle cx=\"19.4\" cy=\"24\" r=\"3.6\" fill=\"none\" stroke=\"#7d8087\" stroke-width=\".9\"/><path d=\"M17.4 24h4M19.4 22v4\" stroke=\"#7d8087\" stroke-width=\"1\"/></svg>"
  },
  {
    "id": "buzzer-passive",
    "name": "Passive buzzer",
    "sub": "Plays tones from a pin",
    "section": "Sensors and motors",
    "keywords": "tune melody tone beeper music",
    "send": {
      "type": "place",
      "part": "buzzer-passive"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><circle cx=\"30\" cy=\"24\" r=\"17.5\" fill=\"#26272a\"/><circle cx=\"30\" cy=\"24\" r=\"16.2\" fill=\"#303236\"/><circle cx=\"30\" cy=\"24\" r=\"3.4\" fill=\"#141517\"/><circle cx=\"30\" cy=\"24\" r=\"2.5\" fill=\"#5b4032\"/><circle cx=\"19.4\" cy=\"24\" r=\"3.6\" fill=\"none\" stroke=\"#7d8087\" stroke-width=\".9\"/><path d=\"M17.4 24h4M19.4 22v4\" stroke=\"#7d8087\" stroke-width=\"1\"/><path d=\"M50 17.5q3.6 6.5 0 13M54.6 14.6q5.2 9.4 0 18.8\" fill=\"none\" stroke=\"#8c9096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "speaker-8ohm",
    "name": "Speaker",
    "sub": "8 Ω, on two wires",
    "section": "Sensors and motors",
    "keywords": "loudspeaker audio music sound 0.25w",
    "send": {
      "type": "place",
      "part": "speaker-8ohm"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M27.5 34q-1 8-15.5 9.5M36.5 34q1 8 15.5 9.5\" fill=\"none\" stroke=\"#c9c6bf\" stroke-width=\"2.6\"/><path d=\"M27.5 34q-1 8-15.5 9.5M36.5 34q1 8 15.5 9.5\" fill=\"none\" stroke=\"#f4f3ef\" stroke-width=\"1.6\"/><path d=\"M12 43.5H7.5M52 43.5h4.5\" stroke=\"#b9bcc1\" stroke-width=\"1\"/><circle cx=\"32\" cy=\"20\" r=\"17\" fill=\"#b4b8bd\"/><circle cx=\"32\" cy=\"20\" r=\"15.9\" fill=\"#2a2b2e\"/><circle cx=\"32\" cy=\"20\" r=\"13.4\" fill=\"#101113\"/><circle cx=\"32\" cy=\"20\" r=\"7.4\" fill=\"none\" stroke=\"#3a3c40\" stroke-width=\"1.1\"/><circle cx=\"32\" cy=\"20\" r=\"4.5\" fill=\"none\" stroke=\"#3a3c40\" stroke-width=\"1.1\"/><path d=\"M22.5 13.5q4.5-6 12-5.5\" fill=\"none\" stroke=\"#5d6066\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"
  },
  {
    "id": "74LS00",
    "name": "74LS00",
    "sub": "4 NAND gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input NAND",
    "send": {
      "type": "place",
      "part": "74LS00"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M40.3 24h4.2M26.5 18.5h5.5a5.5 5.5 0 0 1 0 11h-5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"38.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS02",
    "name": "74LS02",
    "sub": "4 NOR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input NOR",
    "send": {
      "type": "place",
      "part": "74LS02"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H27.7M22.9 26.7H27.7M40.3 24h4.2M26.5 18.5q6.5 0 11 5.5q-4.5 5.5 -11 5.5q3 -5.5 0 -11z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"38.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS04",
    "name": "74LS04",
    "sub": "6 inverters",
    "section": "Logic chips",
    "keywords": "Hex inverter",
    "send": {
      "type": "place",
      "part": "74LS04"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 24H26.5M39.3 24h5.2M26.5 18.5l10 5.5l-10 5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"37.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS14",
    "name": "74LS14",
    "sub": "6 Schmitt inverters",
    "section": "Logic chips",
    "keywords": "Hex Schmitt-trigger inverter",
    "send": {
      "type": "place",
      "part": "74LS14"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 24H26.5M39.3 24h5.2M26.5 18.5l10 5.5l-10 5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"37.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS08",
    "name": "74LS08",
    "sub": "4 AND gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input AND",
    "send": {
      "type": "place",
      "part": "74LS08"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M37.5 24h7.0M26.5 18.5h5.5a5.5 5.5 0 0 1 0 11h-5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "74LS10",
    "name": "74LS10",
    "sub": "3 NAND gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input NAND",
    "send": {
      "type": "place",
      "part": "74LS10"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 20.6H26.5M22.9 24H26.5M22.9 27.4H26.5M40.3 24h4.2M26.5 18.5h5.5a5.5 5.5 0 0 1 0 11h-5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"38.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS11",
    "name": "74LS11",
    "sub": "3 AND gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input AND",
    "send": {
      "type": "place",
      "part": "74LS11"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 20.6H26.5M22.9 24H26.5M22.9 27.4H26.5M37.5 24h7.0M26.5 18.5h5.5a5.5 5.5 0 0 1 0 11h-5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "74LS27",
    "name": "74LS27",
    "sub": "3 NOR gates, 3 inputs",
    "section": "Logic chips",
    "keywords": "Triple 3-input NOR",
    "send": {
      "type": "place",
      "part": "74LS27"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 20.6H27.7M22.9 24H27.7M22.9 27.4H27.7M40.3 24h4.2M26.5 18.5q6.5 0 11 5.5q-4.5 5.5 -11 5.5q3 -5.5 0 -11z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><circle cx=\"38.9\" cy=\"24\" r=\"1.4\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.1\"/></svg>"
  },
  {
    "id": "74LS32",
    "name": "74LS32",
    "sub": "4 OR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input OR",
    "send": {
      "type": "place",
      "part": "74LS32"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H27.7M22.9 26.7H27.7M37.5 24h7.0M26.5 18.5q6.5 0 11 5.5q-4.5 5.5 -11 5.5q3 -5.5 0 -11z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "74LS86",
    "name": "74LS86",
    "sub": "4 XOR gates",
    "section": "Logic chips",
    "keywords": "Quad 2-input XOR",
    "send": {
      "type": "place",
      "part": "74LS86"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M27.5 18.5q6.5 0 11 5.5q-4.5 5.5 -11 5.5q3 -5.5 0 -11zM25.1 18.5q3 5.5 0 11\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "74LS74",
    "name": "74LS74",
    "sub": "2 flip-flops",
    "section": "Logic chips",
    "keywords": "Dual D flip-flop",
    "send": {
      "type": "place",
      "part": "74LS74"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS74</text></svg>"
  },
  {
    "id": "74LS76",
    "name": "74LS76",
    "sub": "2 JK flip-flops",
    "section": "Logic chips",
    "keywords": "Dual JK flip-flop",
    "send": {
      "type": "place",
      "part": "74LS76"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS76</text></svg>"
  },
  {
    "id": "74LS107",
    "name": "74LS107",
    "sub": "2 JK flip-flops",
    "section": "Logic chips",
    "keywords": "Dual JK flip-flop",
    "send": {
      "type": "place",
      "part": "74LS107"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.54\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.48\" fill=\"#e9e6df\">74LS107</text></svg>"
  },
  {
    "id": "74LS138",
    "name": "74LS138",
    "sub": "3-to-8 decoder",
    "section": "Logic chips",
    "keywords": "3-to-8 decoder",
    "send": {
      "type": "place",
      "part": "74LS138"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS138</text></svg>"
  },
  {
    "id": "74LS139",
    "name": "74LS139",
    "sub": "2 2-to-4 decoders",
    "section": "Logic chips",
    "keywords": "Dual 2-to-4 decoder",
    "send": {
      "type": "place",
      "part": "74LS139"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS139</text></svg>"
  },
  {
    "id": "74LS47",
    "name": "74LS47",
    "sub": "7-segment decoder",
    "section": "Logic chips",
    "keywords": "BCD to 7-segment decoder",
    "send": {
      "type": "place",
      "part": "74LS47"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS47</text></svg>"
  },
  {
    "id": "74LS125",
    "name": "74LS125",
    "sub": "4 tri-state buffers",
    "section": "Logic chips",
    "keywords": "Quad tri-state buffer",
    "send": {
      "type": "place",
      "part": "74LS125"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"20.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"31.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"36.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.8\" y=\"14.5\" width=\"38.4\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M12.8 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 24H26.5M36.5 24h8.0M26.5 18.5l10 5.5l-10 5.5z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "74LS157",
    "name": "74LS157",
    "sub": "4 2-to-1 switches",
    "section": "Logic chips",
    "keywords": "Quad 2-to-1 mux",
    "send": {
      "type": "place",
      "part": "74LS157"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS157</text></svg>"
  },
  {
    "id": "74HC153",
    "name": "74HC153",
    "sub": "2 4-to-1 switches",
    "section": "Logic chips",
    "keywords": "Dual 4-to-1 mux",
    "send": {
      "type": "place",
      "part": "74HC153"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74HC153</text></svg>"
  },
  {
    "id": "74LS161",
    "name": "74LS161",
    "sub": "4-bit counter",
    "section": "Logic chips",
    "keywords": "4-bit counter",
    "send": {
      "type": "place",
      "part": "74LS161"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS161</text></svg>"
  },
  {
    "id": "74LS193",
    "name": "74LS193",
    "sub": "Up and down counter",
    "section": "Logic chips",
    "keywords": "4-bit up/down counter",
    "send": {
      "type": "place",
      "part": "74LS193"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS193</text></svg>"
  },
  {
    "id": "74LS173",
    "name": "74LS173",
    "sub": "4-bit register",
    "section": "Logic chips",
    "keywords": "4-bit register",
    "send": {
      "type": "place",
      "part": "74LS173"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS173</text></svg>"
  },
  {
    "id": "74LS245",
    "name": "74LS245",
    "sub": "Bus buffer",
    "section": "Logic chips",
    "keywords": "Octal bus transceiver",
    "send": {
      "type": "place",
      "part": "74LS245"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"54.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"54.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5\" y=\"14.5\" width=\"54\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M5 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS245</text></svg>"
  },
  {
    "id": "74LS273",
    "name": "74LS273",
    "sub": "8-bit register",
    "section": "Logic chips",
    "keywords": "Octal D flip-flop",
    "send": {
      "type": "place",
      "part": "74LS273"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"7.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"54.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"54.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5\" y=\"14.5\" width=\"54\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M5 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS273</text></svg>"
  },
  {
    "id": "74LS283",
    "name": "74LS283",
    "sub": "4-bit adder",
    "section": "Logic chips",
    "keywords": "4-bit adder",
    "send": {
      "type": "place",
      "part": "74LS283"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS283</text></svg>"
  },
  {
    "id": "74HC595",
    "name": "74HC595",
    "sub": "Shift register",
    "section": "Logic chips",
    "keywords": "8-bit shift register",
    "send": {
      "type": "place",
      "part": "74HC595"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74HC595</text></svg>"
  },
  {
    "id": "74HC165",
    "name": "74HC165",
    "sub": "Parallel to serial",
    "section": "Logic chips",
    "keywords": "8-bit parallel-load shift register",
    "send": {
      "type": "place",
      "part": "74HC165"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74HC165</text></svg>"
  },
  {
    "id": "NE555",
    "name": "NE555",
    "sub": "Timer",
    "section": "Logic chips",
    "keywords": "Timer",
    "send": {
      "type": "place",
      "part": "NE555"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.38\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.00\" fill=\"#e9e6df\">NE555</text></svg>"
  },
  {
    "id": "LM358",
    "name": "LM358",
    "sub": "2 op-amps",
    "section": "Logic chips",
    "keywords": "Dual op-amp",
    "send": {
      "type": "place",
      "part": "LM358"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M26.5 17l12 7l-12 7z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "MCP6002",
    "name": "MCP6002",
    "sub": "2 op-amps, 1.8 to 6 V",
    "section": "Logic chips",
    "keywords": "Dual op-amp, rail to rail",
    "send": {
      "type": "place",
      "part": "MCP6002"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M26.5 17l12 7l-12 7z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "TL072",
    "name": "TL072",
    "sub": "2 op-amps, for sound",
    "section": "Logic chips",
    "keywords": "Dual op-amp, JFET inputs",
    "send": {
      "type": "place",
      "part": "TL072"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M26.5 17l12 7l-12 7z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "LM741",
    "name": "LM741",
    "sub": "Op-amp",
    "section": "Logic chips",
    "keywords": "Op-amp",
    "send": {
      "type": "place",
      "part": "LM741"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M26.5 17l12 7l-12 7z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "LM393",
    "name": "LM393",
    "sub": "2 comparators",
    "section": "Logic chips",
    "keywords": "Dual comparator",
    "send": {
      "type": "place",
      "part": "LM393"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18\" y=\"14.5\" width=\"28\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M18 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><path d=\"M22.9 21.3H26.5M22.9 26.7H26.5M38.5 24h6.0M26.5 17l12 7l-12 7z\" fill=\"none\" stroke=\"#e9e6df\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/></svg>"
  },
  {
    "id": "L293D",
    "name": "L293D",
    "sub": "Motor driver, 2 motors",
    "section": "Logic chips",
    "keywords": "Motor driver, 2 motors both ways",
    "send": {
      "type": "place",
      "part": "L293D"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">L293D</text></svg>"
  },
  {
    "id": "ULN2003A",
    "name": "ULN2003A",
    "sub": "7 power switches",
    "section": "Logic chips",
    "keywords": "7 Darlington drivers",
    "send": {
      "type": "place",
      "part": "ULN2003A"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">ULN2003A</text></svg>"
  },
  {
    "id": "W65C02S",
    "name": "W65C02S",
    "sub": "6502 processor",
    "section": "Memory and CPU",
    "keywords": "8-bit microprocessor",
    "send": {
      "type": "place",
      "part": "W65C02S"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"4.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"27.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"27.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"32.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"32.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"35.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"35.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"43.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"43.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"55.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"55.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">65C02</text></svg>"
  },
  {
    "id": "AT28C256",
    "name": "AT28C256",
    "sub": "32K EEPROM",
    "section": "Memory and CPU",
    "keywords": "32K × 8 EEPROM",
    "send": {
      "type": "place",
      "part": "AT28C256"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"5.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">28C256</text></svg>"
  },
  {
    "id": "62256",
    "name": "62256",
    "sub": "32K RAM",
    "section": "Memory and CPU",
    "keywords": "32K × 8 static RAM",
    "send": {
      "type": "place",
      "part": "62256"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"5.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">62256</text></svg>"
  },
  {
    "id": "W65C22",
    "name": "W65C22",
    "sub": "16 pins and 2 timers",
    "section": "Memory and CPU",
    "keywords": "Two 8-bit ports and two timers",
    "send": {
      "type": "place",
      "part": "W65C22"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"4.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"7.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"15.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"27.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"27.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"32.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"32.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"35.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"35.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"43.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"43.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.63\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"46.63\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.43\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.43\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.23\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.23\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"55.03\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"55.03\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.83\" y=\"11.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.83\" y=\"32.5\" width=\"1.54\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">W65C22</text></svg>"
  },
  {
    "id": "W65C51",
    "name": "W65C51",
    "sub": "Serial port",
    "section": "Memory and CPU",
    "keywords": "Serial port",
    "send": {
      "type": "place",
      "part": "W65C51"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"5.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"9.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"13.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"17.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"21.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"25.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"29.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"37.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"41.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"45.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"53.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"57.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">W65C51</text></svg>"
  },
  {
    "id": "28C16",
    "name": "28C16",
    "sub": "2K EEPROM",
    "section": "Memory and CPU",
    "keywords": "2K × 8 EEPROM",
    "send": {
      "type": "place",
      "part": "28C16"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"5.38\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"5.38\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"14.72\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"14.72\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"19.38\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"19.38\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"24.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.72\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.72\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.38\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.38\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"42.72\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"42.72\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"47.38\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"47.38\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"52.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"56.72\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"56.72\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"3\" y=\"14.5\" width=\"58\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M3 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">28C16</text></svg>"
  },
  {
    "id": "74LS189",
    "name": "74LS189",
    "sub": "64-bit RAM",
    "section": "Memory and CPU",
    "keywords": "64-bit RAM (16 × 4)",
    "send": {
      "type": "place",
      "part": "74LS189"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"12.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"12.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"18.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"23.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"28.45\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"33.65\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"38.85\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"44.05\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"11.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"49.25\" y=\"32.5\" width=\"1.9\" height=\"4\" fill=\"#b5b3ae\"/><rect x=\"10.2\" y=\"14.5\" width=\"43.6\" height=\"19\" rx=\"1.4\" fill=\"#262422\"/><path d=\"M10.2 21a3 3 0 0 1 0 6z\" fill=\"#47443f\"/><text x=\"33.5\" y=\"26.55\" text-anchor=\"middle\" font-family=\"AtkinsonHyperlegibleMono_400Regular\" font-size=\"7.50\" fill=\"#e9e6df\">74LS189</text></svg>"
  },
  {
    "id": "usb-serial",
    "name": "USB serial adapter",
    "sub": "A terminal to type into",
    "section": "Memory and CPU",
    "keywords": "uart ttl ftdi ft232 ft232rl cp2102 ch340 rs232 max232 keyboard basic",
    "send": {
      "type": "place",
      "part": "usb-serial"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><path d=\"M24.5 0V6\" stroke=\"#262422\" stroke-width=\"1.7\"/><path d=\"M27.5 0V6\" stroke=\"#7b4a2a\" stroke-width=\"1.7\"/><path d=\"M30.5 0V6\" stroke=\"#e2362a\" stroke-width=\"1.7\"/><path d=\"M33.5 0V6\" stroke=\"#f07a1a\" stroke-width=\"1.7\"/><path d=\"M36.5 0V6\" stroke=\"#f0c419\" stroke-width=\"1.7\"/><path d=\"M39.5 0V6\" stroke=\"#2fa84f\" stroke-width=\"1.7\"/><rect x=\"23\" y=\"5\" width=\"18\" height=\"8\" fill=\"#2b2c2f\" rx=\"0.5\"/><rect x=\"25.7\" y=\"5\" width=\"0.5\" height=\"8\" fill=\"#141517\"/><rect x=\"28.7\" y=\"5\" width=\"0.5\" height=\"8\" fill=\"#141517\"/><rect x=\"31.7\" y=\"5\" width=\"0.5\" height=\"8\" fill=\"#141517\"/><rect x=\"34.7\" y=\"5\" width=\"0.5\" height=\"8\" fill=\"#141517\"/><rect x=\"37.7\" y=\"5\" width=\"0.5\" height=\"8\" fill=\"#141517\"/><rect x=\"21.5\" y=\"13\" width=\"21\" height=\"34\" fill=\"#a8302b\" rx=\"0.8\"/><circle cx=\"23.3\" cy=\"18\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"18\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"21.1\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"21.1\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"24.2\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"24.2\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"27.3\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"27.3\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"30.4\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"30.4\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"33.5\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"33.5\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"36.6\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"36.6\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"23.3\" cy=\"39.7\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><circle cx=\"40.7\" cy=\"39.7\" r=\".95\" fill=\"#5e1b18\" stroke=\"#dcdddd\" stroke-width=\".6\"/><rect x=\"28\" y=\"14.5\" width=\"7.6\" height=\"3\" fill=\"#1d1e20\" rx=\"0.4\"/><rect x=\"26.7\" y=\"20.2\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"21.7\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"23.2\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"24.7\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"26.2\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"27.7\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"26.7\" y=\"29.2\" width=\"10.6\" height=\"0.7\" fill=\"#c4c8cd\"/><rect x=\"28.4\" y=\"19.4\" width=\"7.2\" height=\"11.4\" fill=\"#242528\" rx=\"0.4\"/><rect x=\"28.4\" y=\"33.4\" width=\"2.6\" height=\"3.6\" fill=\"#7dff8a\" rx=\"0.3\"/><rect x=\"33\" y=\"33.4\" width=\"2.6\" height=\"3.6\" fill=\"#ffc15a\" rx=\"0.3\"/><rect x=\"27\" y=\"39.4\" width=\"10\" height=\"8.4\" fill=\"#c3c6ca\" rx=\"1.6\"/><rect x=\"28.2\" y=\"46.6\" width=\"7.6\" height=\"1.2\" fill=\"#1d1e20\" rx=\"0.6\"/></svg>"
  },
  {
    "id": "oscillator",
    "name": "Crystal oscillator",
    "sub": "1 to 16 MHz clock",
    "section": "Memory and CPU",
    "keywords": "clock can mhz square wave xo",
    "send": {
      "type": "place",
      "part": "oscillator"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"15.5\" y=\"4.6\" width=\"1.6\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"46.9\" y=\"4.6\" width=\"1.6\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"15.5\" y=\"38.4\" width=\"1.6\" height=\"5\" fill=\"#b9bcc1\"/><rect x=\"46.9\" y=\"38.4\" width=\"1.6\" height=\"5\" fill=\"#b9bcc1\"/><path d=\"M12.5 7.5h39a4.5 4.5 0 0 1 4.5 4.5v24a4.5 4.5 0 0 1-4.5 4.5H8V12a4.5 4.5 0 0 1 4.5-4.5z\" fill=\"#a9a79f\"/><rect x=\"10.4\" y=\"9.9\" width=\"43.2\" height=\"28.2\" fill=\"#cbc9c1\" rx=\"3.4\"/><text x=\"32\" y=\"23\" font-size=\"8\" text-anchor=\"middle\" fill=\"#2f2e2c\">1.0000</text><text x=\"32\" y=\"31.5\" font-size=\"6.4\" text-anchor=\"middle\" fill=\"#2f2e2c\">MHz</text><circle cx=\"13.6\" cy=\"34.8\" r=\"1.2\" fill=\"#2f2e2c\"/></svg>"
  },
  {
    "id": "crystal",
    "name": "Crystal",
    "sub": "Sets a chip’s speed",
    "section": "Memory and CPU",
    "keywords": "quartz xtal 1.8432 mhz hc-49 hc49",
    "send": {
      "type": "place",
      "part": "crystal"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"26.4\" y=\"35\" width=\"1.5\" height=\"12\" fill=\"#b9bcc1\"/><rect x=\"36.1\" y=\"35\" width=\"1.5\" height=\"12\" fill=\"#b9bcc1\"/><path d=\"M22 5.5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v28H22z\" fill=\"#cbc9c1\"/><rect x=\"20.6\" y=\"32.6\" width=\"22.8\" height=\"3.4\" fill=\"#a9a79f\" rx=\"1\"/><text transform=\"translate(35 18) rotate(-90)\" font-size=\"7.4\" text-anchor=\"middle\" fill=\"#2f2e2c\">1.8432</text></svg>"
  },
  {
    "id": "nano",
    "name": "Arduino Nano",
    "sub": "Runs sketches",
    "section": "Memory and CPU",
    "keywords": "atmega328 arduino",
    "send": {
      "type": "place",
      "part": "nano"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4\" y=\"15\" width=\"56\" height=\"18\" rx=\"1.5\" fill=\"#1f5fa8\"/><rect x=\"1\" y=\"20\" width=\"9\" height=\"8\" rx=\"1\" fill=\"#c6c3bd\" stroke=\"#9c988f\" stroke-width=\".5\"/><rect x=\"27\" y=\"19\" width=\"10\" height=\"10\" rx=\".8\" fill=\"#1d1c1a\" transform=\"rotate(45 32 24)\"/><rect x=\"42\" y=\"21.5\" width=\"5.5\" height=\"5\" rx=\".6\" fill=\"#262422\"/><circle cx=\"44.75\" cy=\"24\" r=\"1.3\" fill=\"#efede8\"/><rect x=\"53.5\" y=\"19.8\" width=\"5\" height=\"8.4\" rx=\".4\" fill=\"#262422\"/><rect x=\"54.40\" y=\"20.90\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"56.70\" y=\"20.90\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"54.40\" y=\"23.50\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"56.70\" y=\"23.50\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"54.40\" y=\"26.10\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"56.70\" y=\"26.10\" width=\"1\" height=\"1\" fill=\"#c6c3bd\"/><rect x=\"12.35\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"12.35\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"15.45\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"15.45\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"18.55\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"18.55\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"21.65\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"21.65\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"24.75\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"24.75\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"27.85\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"27.85\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"30.95\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"30.95\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"34.05\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"34.05\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"37.15\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"37.15\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"40.25\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"40.25\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"43.35\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"43.35\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"46.45\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"46.45\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"49.55\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"49.55\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"52.65\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"52.65\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"55.75\" y=\"16.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/><rect x=\"55.75\" y=\"30.35\" width=\"1.3\" height=\"1.3\" fill=\"#e5c86b\"/></svg>"
  },
  {
    "id": "pico",
    "name": "Raspberry Pi Pico",
    "sub": "RP2040",
    "section": "Memory and CPU",
    "keywords": "rp2040 raspberry uf2 doom",
    "send": {
      "type": "place",
      "part": "pico"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4\" y=\"14\" width=\"56\" height=\"20\" rx=\"1.5\" fill=\"#2a8a4a\"/><rect x=\"1\" y=\"20\" width=\"7\" height=\"8\" rx=\"1\" fill=\"#c6c3bd\" stroke=\"#9c988f\" stroke-width=\".5\"/><rect x=\"27\" y=\"19\" width=\"10\" height=\"10\" rx=\".8\" fill=\"#262422\"/><rect x=\"7.45\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"7.45\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"10.05\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"10.05\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"12.65\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"12.65\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"15.25\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"15.25\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"17.85\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"17.85\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"20.45\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"20.45\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"23.05\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"23.05\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"25.65\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"25.65\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"28.25\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"28.25\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"30.85\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"30.85\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"33.45\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"33.45\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"36.05\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"36.05\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"38.65\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"38.65\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"41.25\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"41.25\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"43.85\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"43.85\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"46.45\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"46.45\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"49.05\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"49.05\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"51.65\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"51.65\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"54.25\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"54.25\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"56.85\" y=\"15.05\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/><rect x=\"56.85\" y=\"30.65\" width=\"1.1\" height=\"1.1\" fill=\"#e5c86b\"/></svg>"
  },
  {
    "id": "esp32",
    "name": "ESP32",
    "sub": "With WiFi",
    "section": "Memory and CPU",
    "keywords": "nodemcu wroom espressif wifi web server iot devkit",
    "send": {
      "type": "place",
      "part": "esp32"
    },
    "svg": "<svg viewBox=\"0 0 64 48\"><rect x=\"4\" y=\"11\" width=\"56\" height=\"26\" rx=\"1.5\" fill=\"#26282b\"/><rect x=\"4.5\" y=\"14.5\" width=\"29\" height=\"19\" rx=\".6\" fill=\"#121315\"/><path d=\"M9.8 17H6.2v3h2.6v3H6.2v3h2.6v3H6.2v2.4h3.6\" fill=\"none\" stroke=\"#d8b45a\" stroke-width=\".9\"/><rect x=\"11.5\" y=\"16\" width=\"20.5\" height=\"16\" rx=\".9\" fill=\"#c9ccd0\" stroke=\"#8d9197\" stroke-width=\".5\"/><rect x=\"54.5\" y=\"20\" width=\"7.5\" height=\"8\" rx=\"1\" fill=\"#c6c3bd\" stroke=\"#9c988f\" stroke-width=\".5\"/><rect x=\"44.5\" y=\"21\" width=\"6\" height=\"6\" rx=\".5\" fill=\"#121315\"/><rect x=\"38.55\" y=\"15.55\" width=\"1.9\" height=\"1.9\" fill=\"#d8362c\"/><rect x=\"42.55\" y=\"15.55\" width=\"1.9\" height=\"1.9\" fill=\"#3f8cff\"/><rect x=\"5.00\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"5.00\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"7.83\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"7.83\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"10.66\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"10.66\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"13.49\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"13.49\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"16.32\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"16.32\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"19.15\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"19.15\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"21.98\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"21.98\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"24.81\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"24.81\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"27.64\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"27.64\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"30.47\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"30.47\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"33.30\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"33.30\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"36.13\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"36.13\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"38.96\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"38.96\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"41.79\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"41.79\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"44.62\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"44.62\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"47.45\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"47.45\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"50.28\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"50.28\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"53.11\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"53.11\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"55.94\" y=\"11.70\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/><rect x=\"55.94\" y=\"33.90\" width=\"1.2\" height=\"1.2\" fill=\"#e5c86b\"/></svg>"
  }
];
