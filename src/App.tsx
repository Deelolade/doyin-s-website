import React, { useEffect, useRef } from 'react'
import './index.css'

interface SectionProps {
  question: string;
  answer: string | React.ReactNode;
  image?: string;
  isLight?: boolean;
  showScroll?: boolean;
}

const Section = ({ question, answer, image, isLight, showScroll }: SectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          contentRef.current?.classList.add('visible');
        } else {
          contentRef.current?.classList.remove('visible');
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={isLight ? 'light-layout' : ''}>
      {image && <img src={image} alt="" className="background-image" />}
      <div ref={contentRef} className="content">
        <h2 className="question">{question}</h2>
        <p className="answer">{answer}</p>
      </div>
      {showScroll && <div className="scroll-indicator">Scroll to begin</div>}
    </section>
  );
};

const PhotoStrip = () => {
  const images = [
    "/images/imageOne.PNG",
    "/images/imageTwo.PNG",
    "/images/imageThree.PNG",
    "/images/loyalty.png",
    "/images/imageFour.PNG",
    "/images/imageFive.PNG",
    "/images/imageSix.PNG",
    "/images/imageSeven.PNG",
  ];

  return (
    <div className="photo-strip">
      <div className="photo-strip-inner">
        {[...images, ...images].map((img, i) => (
          <img key={i} src={img} alt="" />
        ))}
      </div>
    </div>
  );
};

function App() {
  return (
    <main>
      <Section 
        question="Who is this story about?" 
        answer="A traveller at heart, shaped by places, moments, and quiet passions."
        image="/images/hero.png"
        showScroll
      />

      <Section 
        question="What does travel mean to you?" 
        answer="It’s not about the destination, but the way each journey changes how I see the world."
        image="/images/travel_meaning.png"
      />

      <Section 
        question="Which place changed you the most?" 
        answer="One city taught me how to slow down and listen to myself."
        image="/images/defining_place.png"
      />

      <Section 
        question="How far have you gone?" 
        answer="More than a number — each place left a mark."
        image="/images/exploration_count.png"
      />

      <Section 
        question="What’s one thing you’ve stayed loyal to?" 
        answer={<span><span className="accent">Arsenal</span>. Through the highs, the lows, and everything in between.</span>}
        image="/images/loyalty.png"
      />

      <Section 
        question="Which moments do you wish you could relive?" 
        answer="The ones that felt small then, but mean everything now."
        image="/images/moments.png"
      />

      <Section 
        question="What’s next?" 
        answer="More stories waiting to be lived."
        image="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&q=80&w=2070" 
      />

      <section className="light-layout">
        <PhotoStrip />
        <div className="content visible">
          <h2 className="question" style={{ color: "white"}}>Why does this story matter today?</h2>
          <p className="answer" style={{ color: "white"}}>Because today is a reminder of how far the journey has come. <span style={{ color: "var(--accent-color)", fontWeight: "600"}}>Happy Birthday.</span></p>
        </div>
      </section>
      <footer className="site-footer">
        <p>made with reciprocating love. <span className="accent">Doyin</span></p>
        <div className="author-credit">
          crafted by <a href="https://deelolade.com.ng" target="_blank" rel="noopener noreferrer">deelolade</a>
        </div>
      </footer>
    </main>
  )
}

export default App
