import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImQuotesRight } from "react-icons/im";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { aboutContent as content } from "./content";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Macaws Infotech || About",
};

const principleIcons = ["mission", "vision", "values"];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-page-title">
        <div className="site-container">
          <div className={styles.heroContent}>
            <h1 id="about-page-title">{content.hero.title}</h1>
            <p>
              {content.hero.subtitle.map((line, index) => (
                <span key={line}>{index > 0 && <> <br /></>}{line}</span>
              ))}
            </p>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-hidden="true">{"//"}</li>
                <li aria-current="page">About Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section className={`${styles.story} section-spacing`} aria-labelledby="story-title">
        <div className={`site-container ${styles.storyGrid}`}>
          <div>
            <div className={styles.storyHeading}>
              <p className="section-tagline">{content.story.label}</p>
              <h2 className="section-title" id="story-title">{content.story.title}</h2>
            </div>
            <div className={styles.storyText}>
              {content.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <Reveal direction="right" className={styles.storyImage}>
            <div className={styles.imageFrame}>
              <Image src="/assets/images/resources/about.jpg" alt="The Macaws Story" width={425} height={500} sizes="(max-width: 991px) 100vw, 45vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.principles} id="guiding-principles" aria-labelledby="principles-title">
        <div className="site-container">
          <div className={`${styles.principlesHeading} centered`}>
            <p className="section-tagline">{content.principles.label}</p>
            <h2 className="section-title" id="principles-title">{content.principles.title}</h2>
          </div>
          <div className={styles.principlesGrid}>
            {content.principles.cards.map((card, index) => {
              const principleIcon = principleIcons[index];
              return (
                <Reveal key={card.title} direction={index === 0 ? "left" : index === 2 ? "right" : "up"}>
                  <article className={styles.principleCard}>
                    <span className={styles.principleIcon}>
                      <Image className={styles.principlePrimary} src={`/assets/images/icon/${principleIcon}.png`} alt="" width={35} height={35} />
                      <Image className={styles.principleHover} src={`/assets/images/icon/${principleIcon}1.png`} alt="" width={35} height={35} />
                    </span>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.founder} aria-labelledby="founder-title">
        <div className="site-container">
          <div className={styles.founderHeading}>
            <p className="section-tagline">{content.founder.label}</p>
            <h2 className="section-title" id="founder-title">{content.founder.title}</h2>
          </div>
          <div className={styles.founderCarousel} aria-label="Founder’s note" aria-roledescription="carousel">
            {/* The original has one item: Owl hides and disables its navigation. */}
            <div className={styles.founderControls} hidden>
              <button type="button" disabled aria-label="Previous founder message"><Icon name="left" /></button>
              <button type="button" disabled aria-label="Next founder message"><Icon name="right" /></button>
            </div>
            <article className={styles.founderSlide} aria-roledescription="slide" aria-label="1 of 1">
              <div className={styles.founderPortrait}>
                <Image src="/assets/images/testimonial/testimonial-1-1.jpg" alt="Manasi Saha" width={222} height={240} />
              </div>
              <div className={styles.founderMessage}>
                <ImQuotesRight className={styles.quote} size={52} aria-hidden="true" focusable="false" />
                <p className={styles.founderText}>
                  {content.founder.message.map((paragraph, index) => (
                    <span key={paragraph}>{index > 0 && <> <br /></>}{paragraph}</span>
                  ))}
                </p>
                <h3>{content.founder.name}</h3>
                <p className={styles.designation}>
                  {content.founder.designation.map((line, index) => (
                    <span key={line}>{index > 0 && <br />}{line}</span>
                  ))}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.team} id="the-team" aria-labelledby="team-title">
        <div className="site-container">
          <div className={`${styles.teamHeading} centered`}>
            <p className="section-tagline">{content.team.label}</p>
            <h2 className="section-title" id="team-title">{content.team.title}</h2>
            <p className={styles.teamDescription}>
              {content.team.description.map((line, index) => (
                <span key={line}>{index > 0 && <> <br /></>}{line}</span>
              ))}
            </p>
          </div>
          <div className={styles.teamGrid}>
            {content.team.cards.map((card, index) => (
              <Reveal key={card.title}>
                <article className={styles.teamCard}>
                  <div className={styles.imageFrame}>
                    <Image src={card.image} alt={`${card.title}`} width={600} height={438} sizes="(max-width: 991px) 100vw, 50vw" />
                  </div>
                  <div className={`${styles.teamCardContent} ${index < 2 ? styles.firstRowContent : ""}`}>
                    <h3>{card.title}</h3>
                    <ul>
                      {card.items.map((item) => (
                        <li key={item.label}><strong>{item.label}</strong> {item.text}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
