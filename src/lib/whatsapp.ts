/**
 * Build a wa.me link with a pre-filled message.
 * @param number  Digits only, no + or spaces (e.g. "918679030325")
 * @param message Plain text — will be URI-encoded
 */
export function waLink(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
