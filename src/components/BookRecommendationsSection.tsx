import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CheckCircle2, Clock, Bookmark } from "lucide-react";


type Book = {
  title: string;
  author: string;
  cover: string;
  link: string;
  status: "Read" | "Reading" | "To Read";
  category: string;
};

const books: Book[] = [
  // Read
  {
    title: "Accelerate",
    author: "Nicole Forsgren, Jez Humble, Gene Kim",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F8df4235c-2d27-4cbe-826f-3fe2267e97aa%2F61fmo4MdcgL._SL1500_.jpg?id=9ad7aeee-10aa-44b0-bde2-b25652dc515a&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Accelerate-Software-Performing-Technology-Organizations/dp/1942788339",
    status: "Read",
    category: "DevOps",
  },
  {
    title: "Building Mobile Apps at Scale",
    author: "Gergely Orosz",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F08ab6b5a-c15b-48e9-b3cb-6e1eeffc9a93%2F61WvFfFptDL._SY522_.jpg?id=b033eef2-e1b2-400e-8d54-ec25038a46cb&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Building-Mobile-Apps-Scale-Engineering/dp/1638778868",
    status: "Read",
    category: "Engineering",
  },
  {
    title: "Clean Architecture",
    author: "Robert C. Martin",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F1c9294e3-aac3-4886-8464-fdd6fb1bfc4c%2F61r4tYVsRVL._SY522_.jpg?id=200d286d-1c41-4fcb-9474-19bdcbf065e0&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Clean-Architecture-Craftsmans-Software-Structure/dp/0134494164",
    status: "Read",
    category: "Architecture",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2Fbc176a4f-3a2b-42c5-b508-b7e06228ce5d%2F51E2055ZGUL._SY522_.jpg?id=6ccd9b9c-093a-4a63-9ce0-721abb294648&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882",
    status: "Read",
    category: "Engineering",
  },
  {
    title: "Cracking the Coding Interview",
    author: "Gayle Laakmann McDowell",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F2c22a4a2-bd02-414e-8ed4-fada6c7d213f%2F61mIq2iJUXL._SY522_.jpg?id=5bd5fe78-8cb2-43f7-8d85-cebb39cfd33c&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Cracking-Coding-Interview-Programming-Questions/dp/0984782850",
    status: "Read",
    category: "Engineering",
  },
  {
    title: "Grokking Algorithms",
    author: "Aditya Bhargava",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F17b81125-f4ff-41e5-ab6a-f25c4158c05c%2F81HwgKQ39lS._SY522_.jpg?id=8895b756-dc11-4e2f-adeb-fa7442bf7f7f&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Grokking-Algorithms-illustrated-programmers-curious/dp/1617292230",
    status: "Read",
    category: "Engineering",
  },
  {
    title: "System Design Interview",
    author: "Alex Xu",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F3bf197be-f207-49fb-a7a5-8139cd8459bd%2F51dicdpovNL._SY522_.jpg?id=20ff386d-c4b7-42e1-92ae-459f8b9d71e7&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF",
    status: "Read",
    category: "Architecture",
  },
  {
    title: "Team Topologies",
    author: "Matthew Skelton, Manuel Pais",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2Fb7aec6f1-d1a5-4697-bef3-f1170061d8cc%2F61qXx8aHDL._SY522_.jpg?id=d3f23da7-fc00-4ee7-9709-80a393b5ae62&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Team-Topologies-Organizing-Business-Technology/dp/1942788819",
    status: "Read",
    category: "Leadership",
  },
  // Reading
  {
    title: "An Elegant Puzzle",
    author: "Will Larson",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2Fb285b3be-ff8f-4c5f-85e1-4e91adc05306%2F71gCONZS6wL._SY522_.jpg?id=72b6974a-6ea3-49bd-8774-ac17aa40b806&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Elegant-Puzzle-Systems-Engineering-Management/dp/1732265186",
    status: "Reading",
    category: "Leadership",
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F8d032d3a-34ed-4ef2-9ec8-59fa74ee634a%2F91YfNb49PLL._SY522_.jpg?id=3c6200c6-d6e4-4e75-8c9a-b0aac07d720b&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1449373321",
    status: "Reading",
    category: "Architecture",
  },
  {
    title: "Fundamentals of Software Architecture",
    author: "Mark Richards, Neal Ford",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F397a3c46-e0ec-4193-b46b-9abe0a5b08f0%2F9193iMIxVTL._SY522_.jpg?id=3f063765-cfae-4815-b875-0e8e8a05ba15&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Fundamentals-Software-Architecture-Comprehensive-Characteristics/dp/1492043451",
    status: "Reading",
    category: "Architecture",
  },
  {
    title: "The Making of a Manager",
    author: "Julie Zhuo",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F5c89fe97-e3a2-425c-91a3-2582a2a5364f%2F71NmNSBW1PL._SY522_.jpg?id=8cd4a138-ca53-4bcd-97e8-57f70f653368&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Making-Manager-What-Everyone-Looks/dp/0735219567",
    status: "Reading",
    category: "Leadership",
  },
  {
    title: "The Manager's Path",
    author: "Camille Fournier",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F42cb4d91-e108-4fb5-8621-3e7a3345c3c5%2F718A08ZLseL._SY522_.jpg?id=7c8e57b1-e589-465a-b104-e820097ae324&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Managers-Path-Leaders-Navigating-Growth/dp/1491973897",
    status: "Reading",
    category: "Leadership",
  },
  // To Read
  {
    title: "Learn AWS Serverless Computing",
    author: "Scott Patterson",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F68c45837-aa5b-4cdc-bb42-325307b6d743%2F61NFjV15yWL._SY522_.jpg?id=02b65407-2c1d-4b29-b809-2d22f9495393&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Learn-AWS-Serverless-Computing-Beginner/dp/1789958350",
    status: "To Read",
    category: "Cloud",
  },
  {
    title: "Software Architecture: The Hard Parts",
    author: "Neal Ford, Mark Richards, Pramod J. Sadalage, Zhamak Dehghani",
    cover: "https://moataznabil.notion.site/image/https%3A%2F%2Fprod-files-secure.s3.us-west-2.amazonaws.com%2Faa977c5f-1fab-4fe3-87b4-0507d84bc23f%2F9bc5862f-9450-4797-9bcf-537a4ebe165c%2F51oVT2PQgPL._SY445_SX342_.jpg?id=9d3c015a-ede1-4dcf-aab6-d45b1e6172ae&table=block&spaceId=aa977c5f-1fab-4fe3-87b4-0507d84bc23f&width=660&userId=&cache=v2",
    link: "https://www.amazon.com/Software-Architecture-Trade-Off-Distributed-Architectures/dp/1492086894",
    status: "To Read",
    category: "Architecture",
  },
  {
    title: "Effective Platform Engineering",
    author: "Rahul Chankramath",
    cover: "https://images.manning.com/264/352/resize/book/f/9811186-37c5-499b-a75a-c43c0387043c/Chankramath-HI.png",
    link: "https://www.manning.com/books/effective-platform-engineering",
    status: "To Read",
    category: "Platform",
  },
];

const STATUS_FILTERS = ["All", "Read", "Reading", "To Read"] as const;

const statusConfig = {
  Read: { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
  Reading: { icon: Clock, color: "text-accent", bg: "bg-accent/10" },
  "To Read": { icon: Bookmark, color: "text-muted-foreground", bg: "bg-muted" },
};

const INITIAL_COUNT = 6;

export default function BookRecommendationsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showAll, setShowAll] = useState(false);

  const filteredBooks =
    activeFilter === "All"
      ? books
      : books.filter((b) => b.status === activeFilter);

  const visibleBooks = showAll ? filteredBooks : filteredBooks.slice(0, INITIAL_COUNT);

  const counts = {
    All: books.length,
    Read: books.filter((b) => b.status === "Read").length,
    Reading: books.filter((b) => b.status === "Reading").length,
    "To Read": books.filter((b) => b.status === "To Read").length,
  };

  return (
    <section id="books" className="py-24 md:py-32 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Book Shelf
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Book Recommendations
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-10 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          A curated list of books that shaped my thinking on engineering leadership, software architecture, and team building.
        </p>

        {/* Filters */}
        <div
          className={`flex flex-wrap gap-2 mb-10 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setShowAll(false);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
              }`}
            >
              {filter}
              <span className="ml-1.5 text-xs opacity-70">{counts[filter as keyof typeof counts]}</span>
            </button>
          ))}
        </div>

        {/* Book Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {visibleBooks.map((book, i) => {
            const config = statusConfig[book.status];
            const StatusIcon = config.icon;
            return (
              <a
                key={book.title}
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 ${
                  isVisible ? "animate-fade-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.25 + i * 0.05}s` }}
              >
                {/* Cover */}
                <div className="aspect-[2/3] overflow-hidden bg-muted">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div className="p-3.5">
                  <h3 className="text-sm font-semibold text-foreground leading-snug mb-1 line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                    {book.author}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}
                    >
                      <StatusIcon size={12} />
                      {book.status}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">
                      {book.category}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {!showAll && filteredBooks.length > INITIAL_COUNT && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Show all {filteredBooks.length} books
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
