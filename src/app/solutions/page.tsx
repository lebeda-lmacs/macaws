import type { Metadata } from "next";
import { PageShell, PatternSection } from "@/components/remaining/page-shell";
import { pageAsset } from "@/lib/remaining/assets";
import portfolio from "@/lib/remaining/portfolio.json";
import { PortfolioCard } from "./portfolio-card";
import styles from "@/components/remaining/pages.module.css";

export const metadata: Metadata = { title: "Macaws Infotech || Solutions" };

export default function SolutionsPage() {
  return <PageShell title="Solutions">{[0, 1, 2, 3].map((group) => {
    const content = <div className="site-container">
      <div className={`${styles.portfolioHeading} centered`}><h2 className="section-tagline">Solution Portfolio</h2></div>
      <div className={styles.portfolioGrid}>{portfolio.slice(group * 3, group * 3 + 3).map((solution, index) => <PortfolioCard key={solution.title} solution={{
        title: solution.title, description: solution.description,
        background: pageAsset(solution.background, "").src,
        icon: pageAsset(solution.icon, `${solution.title} icon`),
        href: group === 0 && index === 0 ? "/network-security" : undefined,
      }} />)}</div>
    </div>;
    return group % 2 ? <PatternSection key={group} tinted className={styles.portfolioSection}>{content}</PatternSection> : <section key={group} className={`${styles.section} ${styles.portfolioSection}`}>{content}</section>;
  })}</PageShell>;
}
