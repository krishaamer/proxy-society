import lahe from "../research/chickens-no-cages/reply-lahe-2026-12-07.json";
import toomast from "../research/chickens-no-cages/reply-toomast-2026-12-07.json";
import record from "../research/chickens-no-cages/replies-2026-11-21.json";

/** Reviewed, publishable excerpts; raw correspondence stays outside the public repository. */
export const chickenReplies = record.replies;
export const christmasReplies = [lahe, toomast];
export const publishedRepliesByName = new Map(
  [...chickenReplies, ...christmasReplies].map((reply) => [reply.name, reply] as const)
);
export const chickenPublicationUpdated = record.publicationUpdatedAt;
