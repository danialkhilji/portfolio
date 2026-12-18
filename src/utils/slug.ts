// Turns a title into an id that can be used in a link, e.g.
// "HomeOS" -> "homeos", "Covid-19 Detection Using X-Ray Images" -> "covid-19-detection-using-x-ray-images"
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
