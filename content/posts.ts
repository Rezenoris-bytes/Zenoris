/**
 * Blog. Add a post by adding an object here (newest first) — the list, the page and the sitemap follow.
 * A body block is a paragraph (plain string), a heading, a bullet list or a code sample.
 */
export type Block = string | { h: string } | { list: string[] } | { code: string; lang: string };

export type Post = {
  slug: string;
  kind: "Article" | "Essay";
  title: string;
  summary: string;
  /** YYYY-MM-DD */
  date: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "agents-or-workflows",
    kind: "Essay",
    title: "Most “AI agents” should be workflows",
    summary: "If you can draw the steps on paper, you don’t need a model to decide them.",
    date: "2026-12-26",
    body: [
      "An agent is a model in a loop: it looks at the goal, picks a tool, reads the result and decides what to do next. A workflow is a fixed set of steps, some of which may call a model. Both get sold as “agents”, and the difference matters when something breaks.",
      { h: "Who decides the next step?" },
      "In a workflow, you do. An email arrives, a model sorts it, a search finds the right product details, a model drafts a reply, and a person sends it. The model does the two jobs that need judgement about language. Everything else is ordinary code.",
      "In an agent, the model decides. That is useful when the path can’t be known in advance, such as tracking down a bug or researching an open question. It is a poor trade when the path is the same every time.",
      { h: "What you give up" },
      {
        list: [
          "Predictable cost. A loop can take three calls or thirty.",
          "Easy debugging. A failed workflow tells you which step failed. A failed agent gives you a long transcript to read.",
          "Simple testing. You can test each step of a workflow with fixed inputs. An agent can take a different route on every run.",
        ],
      },
      { h: "A simple test" },
      "Try drawing the process on paper. If you can draw it, build that drawing. A tool like n8n, or a plain queue and a few functions, will do the job. If you keep writing “it depends” in the boxes, and the answers can’t be listed, you may have a real case for an agent.",
      "Even then, keep the loop small. Give it a few tools, a limit on steps, and a person to approve anything that can’t be undone.",
    ],
  },
  {
    slug: "pgvector-or-chroma",
    kind: "Article",
    title: "pgvector or Chroma: where should your embeddings live?",
    summary: "Both store vectors and find the nearest ones. The better choice depends on the data around them.",
    date: "2026-12-26",
    body: [
      "Every retrieval system needs somewhere to keep its embeddings. Two common answers are pgvector, an extension that adds a vector type to PostgreSQL, and Chroma, a database made for embeddings. For small and medium projects, search quality is rarely what separates them. What matters is everything else you store.",
      { h: "Choose pgvector when you already run Postgres" },
      "Your documents have owners, teams, dates and permissions, and those already live in tables. With pgvector the embedding is one more column, so you can filter by those fields in the same query:",
      {
        lang: "sql",
        code: "SELECT id, body\nFROM chunks\nWHERE team_id = $1\nORDER BY embedding <=> $2\nLIMIT 5;",
      },
      "The <=> operator is cosine distance. Because it is ordinary SQL, a user can’t be shown a passage from another team as long as the WHERE clause is right. You also get one backup, one connection and one set of transactions. Delete a document and its chunks can go with it.",
      "One thing to watch: with an approximate index such as HNSW, a strict filter can return fewer rows than you asked for, because the filter runs after the index has picked its candidates. Newer pgvector versions can keep scanning until there are enough. Check your results with the filters you will really use.",
      { h: "Choose Chroma when you want to start quickly" },
      "Chroma runs inside a Python process, so you can go from a folder of documents to working search without setting up a database server. It stores the text and its metadata next to the vectors. That makes it a good fit for prototypes, local tools and experiments where you will rebuild the index many times.",
      "The cost comes later. If the main app uses Postgres, you now have two stores to keep in step. When a document changes, both must change, and your code has to handle one of them failing.",
      { h: "What I’d do" },
      "Prototype in whichever gets you to real questions fastest. For production, if there is already a Postgres database, start with pgvector and move only when you can measure a reason to. Put retrieval behind one function, so that changing your mind means changing one file.",
    ],
  },
  {
    slug: "vector-search-and-knowledge-graphs",
    kind: "Article",
    title: "When vector search isn’t enough",
    summary: "Embeddings find text that sounds like the question. Some questions are about how things connect.",
    date: "2026-12-26",
    body: [
      "The usual retrieval setup is simple. Split documents into chunks, turn each chunk into an embedding, and at question time fetch the closest chunks and hand them to a language model. It works well for questions with an answer written down in one place.",
      { h: "Where it struggles" },
      "Take the question “Which suppliers are affected if this part is discontinued?” One document says which products use the part. Another says who supplies those products. No single passage contains the answer, and the second document may never mention the part, so it doesn’t look similar to the question at all.",
      "Fetching more chunks sometimes helps. It also adds noise and makes each call slower and more expensive.",
      { h: "What a graph adds" },
      "A knowledge graph stores things and the links between them: this part is used in that product, that product comes from this supplier. A question about connections becomes a walk along the links. The path is also an explanation you can show to the user.",
      { h: "Using both" },
      {
        list: [
          "Use vector search to find where to start, since people rarely type the exact name of a thing.",
          "Follow links in the graph from there, one or two steps out.",
          "Collect the text attached to what you found, and give the model that text with its sources.",
        ],
      },
      { h: "The expensive part" },
      "Building the graph is harder than querying it. Something has to pull names and relationships out of the documents, and decide that “Acme Ltd” and “ACME Limited” are the same company. Models can help, but they make mistakes, and a wrong link gives a confident wrong answer.",
      "So write down twenty real questions first and try them with plain vector search. If most failures come from poor chunking, fix the chunking. If they come from facts spread across documents, a graph is worth the work.",
    ],
  },
  {
    slug: "you-still-own-the-code",
    kind: "Essay",
    title: "AI writes the first draft. You still own the code.",
    summary: "Writing code got faster. Knowing whether it is right did not.",
    date: "2026-12-26",
    body: [
      "Coding assistants can produce a working component, an API route or a set of tests in less time than it takes to describe them. That changes which part of the job is slow. Typing was never the hard part for long, and now it hardly counts.",
      { h: "Review is the work now" },
      "Generated code tends to look right. It has sensible names and tidy structure, so the usual signs of carelessness are missing. The mistakes are in what it assumed: that a list is never empty, that two people won’t buy the last item at the same moment, that the user is allowed to see the record they asked for.",
      "You only catch those if you know what the code is supposed to do. If you can’t say that before reading it, you are checking the grammar.",
      { h: "Habits that help" },
      {
        list: [
          "Decide the data model and the edges yourself. They are the hardest things to change later.",
          "Ask for small pieces. A change you can read in five minutes gets read. A change across thirty files gets skimmed.",
          "Run it. Passing a type check and doing the right thing are different claims.",
          "Don’t merge what you can’t explain. If it breaks at night, “the AI wrote it” won’t help anyone.",
        ],
      },
      { h: "What it is good for" },
      "None of this is a reason to avoid the tools. They are good at the parts that drain attention: boilerplate, unfamiliar syntax, a first set of tests, a second opinion on an approach. That leaves more time for talking to the people who will use the thing, and for deciding what shouldn’t be built.",
      "The name on the commit is still yours, so the judgement has to be too.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postDate = (p: Post) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(p.date));

/** Minutes to read at about 220 words a minute. */
export const readingTime = (p: Post) => {
  const text = p.body.map((b) => (typeof b === "string" ? b : "h" in b ? b.h : "list" in b ? b.list.join(" ") : b.code)).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
};
