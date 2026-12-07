// Renders schema.org structured data. Pass one node, or several to output an @graph.
// `<` is escaped so text from the CMS can't close the script tag.
export default function JsonLd({ data }) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}
