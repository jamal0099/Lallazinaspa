/** Arch outline in a 0..1 box, so one clip-path fits a photo of any size. */
const ARCH_UNIT = "M0 1V0.47C0 0.25 0.22 0.105 0.5 0C0.78 0.105 1 0.25 1 0.47V1Z";

/** Mount once per page. The `arch` utility class refers to this clip-path. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <clipPath id="lz-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH_UNIT} />
        </clipPath>
      </defs>
    </svg>
  );
}
