import RAW from "../features/devices/devices.json";

export type Device = { name: string; category: string; kind: string; text: string; isNew?: boolean; unreleased?: boolean };
export const DEVICES = RAW as Device[];

// Device counts for the copy, taken from the gallery so they move with it. Racks have a
// category of their own; a device merged after the latest release is shown but not counted.
const released = DEVICES.filter((d) => !d.unreleased);
const of = (category: string) => released.filter((d) => d.category === category).length;
export const COUNTS = {
  instruments: of("Instruments"),
  audioEffects: of("Audio effects"),
  devices: released.length,
};
