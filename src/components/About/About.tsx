import {SectionHeader} from "../common";
import "./About.scss";

const About = () => (
    <div id="about">
        <div className="about-content">
            <SectionHeader text="ABOUT ME" />

            <div className="about-content-body">
                <p className="about-content-paragraph">
                    <strong>Just who is this Devin Sit guy anyways?</strong> Well, I like to think
                    that I’m primarily a <strong>problem solver</strong>. But it would also be fair
                    to say that I’m a <strong>fast learner</strong> and a{" "}
                    <strong>pragmatist</strong> — someone who can quickly pick up new technologies
                    and apply them effectively in a logical and methodical manner.
                </p>

                <p className="about-content-paragraph">
                    But <em>you</em> probably care most that I’m a{" "}
                    <span className="about-highlight">Classically Trained Developer</span>. I
                    learned my craft the old-fashioned way — fundamentals first, code written by
                    hand (#vimforever), and systems understood from the inside out — so I know what{" "}
                    <strong>solid engineering</strong> actually looks like. That grounding also
                    makes me better at using AI, not just another prompt-and-pray developer: I have
                    experience with it in many forms, from LLM-powered tools and coding assistants
                    to machine learning models in real products, and I know when it genuinely helps
                    versus when it&apos;s just generating <em>slop</em>.
                </p>
            </div>
        </div>
    </div>
);

export default About;
