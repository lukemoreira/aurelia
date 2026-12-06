// SPDX-License-Identifier: AGPL-3.0-or-later
/** A role of a word or two ("Protagonist") is a pill; a sentence is a line of text under the summary. */
export const isPillRole = (role: string): boolean => role.length <= 24 && !role.includes('.')
