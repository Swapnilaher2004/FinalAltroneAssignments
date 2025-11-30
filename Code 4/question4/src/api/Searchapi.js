export function searchApi(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = [
        "JavaScript",
        "React",
        "Redux",
        "Node.js",
        "Express",
        "Tailwind CSS",
        "TypeScript",
        "Next.js",
        "GraphQL",
        "MongoDB",
        "HTML",
        "CSS"
      ];

      const filtered = data.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );

      resolve(filtered);
    }, 800); // simulate slow network
  });
}
