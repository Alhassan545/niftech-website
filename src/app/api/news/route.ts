import { NextResponse } from "next/server";

const NEWSAPI_KEY = process.env.NEWSAPI_KEY || "";
const NEWSAPI_URL = "https://newsapi.org/v2/top-headlines";

export interface NewsArticle {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  source: { name: string };
  publishedAt: string;
}

// Fallback articles when API key is not configured or API fails
const fallbackArticles: NewsArticle[] = [
  {
    title: "The Rise of AI-Powered Cybersecurity: What Organizations Need to Know",
    description: "Artificial intelligence is transforming how organizations detect, prevent, and respond to cyber threats. Learn about the latest developments in AI-driven security.",
    url: "https://www.wired.com/tag/cybersecurity/",
    urlToImage: null,
    source: { name: "Tech News" },
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Zero-Trust Architecture: The New Standard for Enterprise Security",
    description: "Organizations worldwide are adopting zero-trust frameworks to protect against increasingly sophisticated cyber attacks targeting remote and hybrid workforces.",
    url: "https://www.techradar.com/best/best-cybersecurity-solutions",
    urlToImage: null,
    source: { name: "Security Weekly" },
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Cloud Security Best Practices for Small and Medium Businesses",
    description: "SMEs are rapidly adopting cloud services but many lack the security expertise to protect their data. Here are essential cloud security practices every business should follow.",
    url: "https://www.csoonline.com/",
    urlToImage: null,
    source: { name: "CSO Online" },
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Africa's Digital Transformation: Opportunities and Security Challenges",
    description: "As African nations accelerate digital transformation, cybersecurity experts warn that investment in security infrastructure must keep pace with technological adoption.",
    url: "https://www.itweb.africa/",
    urlToImage: null,
    source: { name: "IT Web Africa" },
    publishedAt: new Date().toISOString(),
  },
];

export async function GET() {
  try {
    if (!NEWSAPI_KEY) {
      return NextResponse.json({ articles: fallbackArticles });
    }

    const res = await fetch(
      `${NEWSAPI_URL}?category=technology&language=en&pageSize=6&apiKey=${NEWSAPI_KEY}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return NextResponse.json({ articles: fallbackArticles });
    }

    const data = await res.json();
    const articles: NewsArticle[] = (data.articles || [])
      .filter((a: NewsArticle) => a.title && a.title !== "[Removed]")
      .slice(0, 6)
      .map((a: NewsArticle) => ({
        title: a.title,
        description: a.description,
        url: a.url,
        urlToImage: a.urlToImage,
        source: a.source,
        publishedAt: a.publishedAt,
      }));

    return NextResponse.json({ articles: articles.length > 0 ? articles : fallbackArticles });
  } catch {
    return NextResponse.json({ articles: fallbackArticles });
  }
}
