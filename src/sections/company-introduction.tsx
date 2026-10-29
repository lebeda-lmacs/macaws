import { assets } from "@/lib/site-content";
import { Reveal } from "@/components/reveal";
import { Statistics } from "./statistics";

export function CompanyIntroduction() {
  return <section className="company-section" id="about" aria-labelledby="company-title">
    <div className="site-container introduction-grid">
      <Reveal direction="left">
        <h2 className="section-tagline" id="company-title">MacawS in a nutshell</h2>
        <p>Since our inception in 1998, Macaws Infotech has been a leader in delivering innovative technology solutions across Eastern India. We safeguard the data and business reputations of 200+ clients by delivering innovative IT, IoT, and OT Security and networking solutions focusing on technical excellence. Macaws is a trusted partner in technology solutions across India and beyond.</p>
        <h3>MISSION</h3>
        <p>Our company assists Small, Medium and Enterprise customers to surge and spur to new heights and expand their business globally.</p>
        <h3>VISION</h3>
        <p>The company’s vision is to deliver premium quality services to the punitive clients and their complete satisfaction in accomplishing their goals.</p>
      </Reveal>
      <Reveal className="company-video" direction="right"><video src={assets.video} poster={assets.videoPoster} controls playsInline preload="metadata" aria-label="Macaws Infotech corporate video placeholder" /></Reveal>
    </div>
    <Statistics />
  </section>;
}
