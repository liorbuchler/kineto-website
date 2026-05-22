import React from "react";

import { createRoot } from "react-dom/client";

import { motion } from "framer-motion";

import {

  ArrowRight,

  Bot,

  PhoneCall,

  CalendarCheck,

  Megaphone,

  Globe2,

  CheckCircle2,

  Zap,

  Building2,

  MessageSquare

} from "lucide-react";

import "./style.css";

const services = [

  {

    icon: Globe2,

    title: "Contractor Websites",

    text: "Clean, mobile-friendly websites built to make your company look professional and turn visitors into quote requests."

  },

  {

    icon: Bot,

    title: "AI Chat Assistants",

    text: "Website chatbots that answer questions, collect job details, qualify leads, and send quote requests directly to your team."

  },

  {

    icon: PhoneCall,

    title: "AI Voice Receptionists",

    text: "When your team is on-site and can’t answer the phone, Kineto can collect customer details and help book the next step."

  },

  {

    icon: Megaphone,

    title: "Paid Ads",

    text: "Google, Facebook, and Instagram ad campaigns designed to bring more local quote requests into your lead system."

  }

];

const industries = ["HVAC", "Plumbing", "Electrical", "Interlock", "General Contracting"];

const steps = [

  {

    number: "01",

    title: "Customer reaches out",

    text: "A lead visits your website, clicks an ad, sends a message, or calls your business."

  },

  {

    number: "02",

    title: "Kineto responds instantly",

    text: "Your AI assistant answers questions, collects details, and checks what service they need."

  },

  {

    number: "03",

    title: "Quote request is captured",

    text: "Name, phone, location, project details, timeline, and urgency are organized for your team."

  },

  {

    number: "04",

    title: "More jobs get booked",

    text: "The lead is sent to you, follow-up happens, and customers are moved toward a booked quote."

  }

];

const packages = [

  {

    name: "Starter",

    subtitle: "For companies that need a better online presence.",

    features: [

      "Landing page or simple website",

      "Quote request form",

      "Basic AI chatbot",

      "Lead notifications",

      "Mobile-friendly design"

    ]

  },

  {

    name: "Growth",

    subtitle: "For companies ready to capture and follow up with more leads.",

    features: [

      "Full contractor website",

      "AI chatbot",

      "Automated follow-up",

      "Google Business Profile support",

      "Monthly lead report"

    ],

    highlighted: true

  },

  {

    name: "Premium",

    subtitle: "For companies that want the full lead system.",

    features: [

      "Website + AI chatbot",

      "AI voice receptionist",

      "Paid ads management",

      "Lead tracking dashboard",

      "Custom automation setup"

    ]

  }

];

function ChatBubble({ role, text }) {

  const isAssistant = role === "assistant";

  return (

    <div className={`chat-row ${isAssistant ? "left" : "right"}`}>

      <div className={`chat-bubble ${isAssistant ? "assistant" : "user"}`}>

        {text}

      </div>

    </div>

  );

}

function App() {

  return (

    <div className="page">

      <header className="header">

        <div className="nav">

          <div className="brand">

            <div className="logo">

              <Zap size={22} />

            </div>

            <div>

              <p className="brand-name">Kineto</p>

              <p className="brand-subtitle">AI lead systems for contractors</p>

            </div>

          </div>

          <nav className="nav-links">

            <a href="#services">Services</a>

            <a href="#industries">Industries</a>

            <a href="#process">How it works</a>

            <a href="#packages">Packages</a>

          </nav>

          <a href="#contact" className="nav-button">Book a Demo</a>

        </div>

      </header>

      <main>

        <section className="hero">

          <div className="glow"></div>

          <div className="hero-grid">

            <motion.div

              initial={{ opacity: 0, y: 24 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6 }}

            >

              <div className="pill">

                <Building2 size={16} />

                Built for HVAC, plumbing, electrical, interlock, and general contracting

              </div>

              <h1>More Calls Answered. More Jobs Booked.</h1>

              <p className="hero-text">

                Kineto helps local service companies capture more quote requests with professional websites, AI chat assistants, AI voice receptionists, automated follow-up, and paid ads.

              </p>

              <div className="hero-buttons">

                <a href="#contact" className="primary-button">

                  Get a Free Demo <ArrowRight size={18} />

                </a>

                <a href="#process" className="secondary-button">

                  See How It Works

                </a>

              </div>

            </motion.div>

            <motion.div

              initial={{ opacity: 0, scale: 0.96 }}

              animate={{ opacity: 1, scale: 1 }}

              transition={{ duration: 0.6, delay: 0.15 }}

              className="demo-card"

            >

              <div className="phone-card">

                <div className="demo-header">

                  <div>

                    <p className="demo-title">Kineto Assistant</p>

                    <p className="demo-subtitle">Quote request intake</p>

                  </div>

                  <span className="online">Online</span>

                </div>

                <div className="chat">

                  <ChatBubble

                    role="assistant"

                    text="Hi, the contractor is currently unavailable, but I can help collect your details and book you in for a quote."

                  />

                  <ChatBubble

                    role="user"

                    text="I need a quote for a bathroom renovation."

                  />

                  <ChatBubble

                    role="assistant"

                    text="No problem. What city are you located in, and when are you hoping to start?"

                  />

                  <ChatBubble

                    role="user"

                    text="Ottawa, ideally in the next month."

                  />

                  <div className="lead-card">

                    <div className="lead-title">

                      <CalendarCheck size={16} />

                      New Quote Lead Captured

                    </div>

                    <p><span>Service:</span> Bathroom renovation</p>

                    <p><span>Location:</span> Ottawa</p>

                    <p><span>Timeline:</span> Next month</p>

                    <p><span>Status:</span> Ready for follow-up</p>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </section>

        <section id="industries" className="section small-section">

          <div className="industry-grid">

            {industries.map((industry) => (

              <div key={industry} className="industry-card">

                {industry}

              </div>

            ))}

          </div>

        </section>

        <section id="services" className="section">

          <div className="section-heading">

            <p className="eyebrow">What Kineto provides</p>

            <h2>A complete lead system for local service companies.</h2>

            <p>

              Instead of only building a chatbot, Kineto connects the full customer journey: website, ads, AI response, lead capture, follow-up, and booking.

            </p>

          </div>

          <div className="service-grid">

            {services.map((service) => (

              <div key={service.title} className="service-card">

                <service.icon className="service-icon" />

                <h3>{service.title}</h3>

                <p>{service.text}</p>

              </div>

            ))}

          </div>

        </section>

        <section id="process" className="section process-section">

          <div className="section-heading">

            <p className="eyebrow">How it works</p>

            <h2>From first contact to booked quote.</h2>

          </div>

          <div className="steps-grid">

            {steps.map((step) => (

              <div key={step.number} className="step-card">

                <p className="step-number">{step.number}</p>

                <h3>{step.title}</h3>

                <p>{step.text}</p>

              </div>

            ))}

          </div>

        </section>

        <section className="section split-section">

          <div>

            <p className="eyebrow">Why it matters</p>

            <h2>Your best leads often call when you’re busy.</h2>

            <p>

              Contractors are usually working on-site, driving, quoting jobs, or managing crews. Kineto helps make sure new customers still get answered, organized, and followed up with.

            </p>

          </div>

          <div className="benefit-list">

            {[

              "Missed calls can become captured quote requests.",

              "Slow replies can become instant AI responses.",

              "Messy messages can become organized lead summaries.",

              "Website visitors can become booked estimates."

            ].map((item) => (

              <div key={item} className="benefit">

                <CheckCircle2 size={24} />

                <p>{item}</p>

              </div>

            ))}

          </div>

        </section>

        <section id="packages" className="section">

          <div className="section-heading">

            <p className="eyebrow">Packages</p>

            <h2>Start simple. Grow into the full system.</h2>

            <p>

              Choose the setup that matches where the company is now and what it needs next.

            </p>

          </div>

          <div className="package-grid">

            {packages.map((pkg) => (

              <div

                key={pkg.name}

                className={`package-card ${pkg.highlighted ? "highlighted" : ""}`}

              >

                {pkg.highlighted && <div className="popular">Most Popular</div>}

                <h3>{pkg.name}</h3>

                <p className="package-subtitle">{pkg.subtitle}</p>

                <div className="package-features">

                  {pkg.features.map((feature) => (

                    <div key={feature} className="feature">

                      <CheckCircle2 size={20} />

                      <span>{feature}</span>

                    </div>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </section>

        <section id="contact" className="section contact-section">

          <div className="contact-card">

            <div>

              <p className="eyebrow dark">Book a demo</p>

              <h2>See how Kineto could work for your company.</h2>

              <p>

                Tell us what type of company you run and what you need help with. We’ll show you how a website, AI assistant, receptionist system, and ads can work together.

              </p>

            </div>

            <form onSubmit={(e) => e.preventDefault()}>

              <input placeholder="Your name" />

              <input placeholder="Company name" />

              <input placeholder="Phone or email" />

              <select>

                <option>Company type</option>

                <option>HVAC</option>

                <option>Plumbing</option>

                <option>Electrical</option>

                <option>Interlock</option>

                <option>General Contracting</option>

              </select>

              <textarea placeholder="What do you need help with?" />

              <button>

                Request Demo <ArrowRight size={18} />

              </button>

              <p className="form-note">

                Demo form only — connect this to email, CRM, or a booking tool before launching.

              </p>

            </form>

          </div>

        </section>

      </main>

    </div>

  );

}

createRoot(document.getElementById("root")).render(<App />);
