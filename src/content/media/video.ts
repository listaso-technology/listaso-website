/**
 * Decorative editorial clip (DEC-028). Web files are H.264 MP4 without audio
 * plus a WebP poster, prepared from licensed masters kept outside the build
 * (`assets/media/masters/`). Clips illustrate the copy next to them; they are
 * never presented as Listaso customers, employees or software.
 */
export type EditorialVideo = {
  kind: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Description of the clip, kept for the registry. */
  label: string;
  envato: { id: string; title: string; author: string; url: string; licensedOn: string; segment: string };
};

export function isEditorialVideo(media: unknown): media is EditorialVideo {
  return typeof media === "object" && media !== null && (media as { kind?: unknown }).kind === "video";
}
