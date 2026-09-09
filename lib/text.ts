export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function countLines(text: string): number {
  return text.split('\n').filter((line) => line.trim().length > 0).length;
}