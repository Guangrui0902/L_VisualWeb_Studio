/** Verified Unsplash (HTTP 200) — vertical-appropriate editorial frames */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=88`;

export const demoImages = {
  cleaning: u("1584622650111-993a426fbf0a"),
  carpet: u("1581578731548-c64695cc6952"),
  beauty: u("1604654894610-df63bc536371"),
  removals: u("1600518464441-9154a4dea21b"),
  immigration: u("1523240795612-9a054b0db644"),
  bbq: u("1555939594-58d7cb561ad1"),
  tradies: u("1503387762-592deb58ef4e"),
  clinics: u("1629909613654-28e377c37b09"),
  advisors: u("1454165804606-c3d57bc86b40"),
  retail: u("1441986300917-64674bd600d8"),
  tutoring: u("1509062522246-3755977927d7"),
  photographer: u("1519741497674-611481863552"),
} as const;
