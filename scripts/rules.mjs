/** Rules shared by the generator and the validator, so the two cannot drift apart. */

/** `<provider>-<what-it-does>.md`: lowercase words joined by hyphens, and never a path. */
export const FILE_NAME = /^[a-z0-9]+(-[a-z0-9]+)*\.md$/;
