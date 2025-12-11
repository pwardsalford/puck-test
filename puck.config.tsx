import type { Config } from "@measured/puck";

type Props = {
  Hero: {
    title: string;
    description: string;
    ctaText: string;
    ctaLink: string;
  };
  Stats: {
    items: { number: string; label: string }[];
  };
  ProgramList: {
    title: string;
    programs: { title: string; description: string }[];
  };
  Footer: {
    text: string;
  };
};

export const config: Config<Props> = {
  components: {
    Hero: {
      fields: {
        title: { type: "text" },
        description: { type: "textarea" },
        ctaText: { type: "text" },
        ctaLink: { type: "text" },
      },
      defaultProps: {
        title: "Welcome to Puck University",
        description: "Shaping the future through excellence in education, research, and innovation.",
        ctaText: "Apply Now",
        ctaLink: "/apply",
      },
      render: ({ title, description, ctaText, ctaLink }) => (
        <section className="university-hero">
          <h1 className="university-hero__title">{title}</h1>
          <p className="university-hero__description">{description}</p>
          <a href={ctaLink} className="university-hero__cta">{ctaText}</a>
        </section>
      ),
    },
    Stats: {
      fields: {
        items: {
          type: "array",
          arrayFields: {
            number: { type: "text" },
            label: { type: "text" },
          },
        },
      },
      defaultProps: {
        items: [
          { number: "15k+", label: "Students" },
          { number: "120+", label: "Programs" },
          { number: "95%", label: "Employment Rate" },
        ],
      },
      render: ({ items }) => (
        <section className="university-stats">
          {items.map((item, i) => (
            <div key={i} className="university-stats__item">
              <div className="university-stats__number">{item.number}</div>
              <div className="university-stats__label">{item.label}</div>
            </div>
          ))}
        </section>
      ),
    },
    ProgramList: {
      fields: {
        title: { type: "text" },
        programs: {
          type: "array",
          arrayFields: {
            title: { type: "text" },
            description: { type: "textarea" },
          },
        },
      },
      defaultProps: {
        title: "Our Programs",
        programs: [
          { title: "Computer Science", description: "Master the technology of tomorrow with our cutting-edge curriculum." },
          { title: "Business Administration", description: "Develop leadership skills and strategic thinking for the global market." },
          { title: "Fine Arts", description: "Explore your creativity in a supportive and inspiring environment." },
        ],
      },
      render: ({ title, programs }) => (
        <section className="university-programs">
          <h2 className="university-programs__title">{title}</h2>
          <div className="university-programs__grid">
            {programs.map((prog, i) => (
              <div key={i} className="university-program-card">
                <h3 className="university-program-card__title">{prog.title}</h3>
                <p className="university-program-card__description">{prog.description}</p>
              </div>
            ))}
          </div>
        </section>
      ),
    },
    Footer: {
      fields: {
        text: { type: "text" },
      },
      defaultProps: {
        text: "© 2025 Puck University. All rights reserved.",
      },
      render: ({ text }) => (
        <footer className="university-footer">
          <p>{text}</p>
        </footer>
      ),
    },
  },
};

export default config;
