import React from 'react';
import { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 15,
    textAlign: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  contact: {
    fontSize: 10,
    color: '#333',
    marginBottom: 2,
  },
  links: {
    fontSize: 10,
    color: '#0000EE',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  section: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingBottom: 2,
    marginBottom: 5,
  },
  text: {
    fontSize: 10,
    lineHeight: 1.4,
  },
  bold: {
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemSubtitle: {
    fontSize: 10,
    fontStyle: 'italic',
  },
  itemDate: {
    fontSize: 10,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 2,
    paddingLeft: 10,
  },
  bullet: {
    width: 10,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 1.4,
  },
  skillsRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  skillsLabel: {
    width: 70,
    fontSize: 10,
    fontWeight: 'bold',
  },
  skillsText: {
    flex: 1,
    fontSize: 10,
  },
});

const BulletPoint = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.bulletPoint}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.bulletText}>{children}</Text>
  </View>
);

export const ResumePDF = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>PREM CHANDRAKANT PATIL</Text>
        <Text style={styles.contact}>+918055304117 | Mumbai, IND</Text>
        <View style={styles.links}>
          <Link src="mailto:prempatilworks@gmail.com">Mail</Link>
          <Text> | </Text>
          <Link src="https://github.com/pcp1604">GitHub</Link>
          <Text> | </Text>
          <Link src="https://www.linkedin.com/in/prem-patil-740014282/">LinkedIn</Link>
          <Text> | </Text>
          <Link src="https://ais-dev-pvvwoxyu2hfndoemkxfwi3-138468061163.asia-east1.run.app">Portfolio</Link>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>OBJECTIVE</Text>
        <Text style={styles.text}>
          Detail-oriented and strategic professional with a background in AI and Data Science, aspiring to build a career at the intersection of Management, Marketing, and Product Strategy. Skilled in market research, campaign planning, project execution, and cross-functional collaboration, with hands-on experience in SaaS implementation and product lifecycle management. Adept at leveraging data-driven insights and consumer behavior analysis to develop effective marketing strategies, enhance user experience, and strengthen brand positioning. Passionate about using technology and analytics to create user-centric solutions, improve customer engagement, and support business growth in competitive digital markets.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EDUCATION</Text>
        <View style={styles.row}>
          <Text style={styles.itemTitle}>Bachelor of Engineering in Artificial Intelligence And Data Science</Text>
          <Text style={styles.itemDate}>Graduated May 2025</Text>
        </View>
        <Text style={styles.text}>VPPCOE, Sion - Mumbai University</Text>
        <Text style={styles.text}>CGPA: 7.57</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SKILLS</Text>
        <View style={styles.skillsRow}>
          <Text style={styles.skillsLabel}>Basic Tools</Text>
          <Text style={styles.skillsText}>Notion, Google Workspace, MS Excel, JIRA, Confluence, Slack, Zoom</Text>
        </View>
        <View style={styles.skillsRow}>
          <Text style={styles.skillsLabel}>Tech Tools</Text>
          <Text style={styles.skillsText}>SQL, Power BI, Pandas, NumPy, IBM Watson Studio, VS Code, Tableau, GitHub, Google Colab</Text>
        </View>
        <View style={styles.skillsRow}>
          <Text style={styles.skillsLabel}>Soft Skills</Text>
          <Text style={styles.skillsText}>Problem Solving, Critical Thinking, Strategic Thinking, Attention to Detail, Adaptability</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXPERIENCE</Text>
        
        <View style={{ marginBottom: 8 }}>
          <View style={styles.row}>
            <Text style={styles.itemTitle}>Influencer Marketing Executive</Text>
            <Text style={styles.itemDate}>March 2026 – Present</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.itemSubtitle}>Hustling Collaborators (On-Site)</Text>
            <Text style={styles.itemSubtitle}>Mumbai, IND</Text>
          </View>
          <BulletPoint>Planned and executed influencer marketing campaigns by collaborating with creators across Instagram and digital platforms to increase brand awareness and engagement.</BulletPoint>
          <BulletPoint>Identified and onboarded relevant influencers and content creators based on audience insights, brand alignment, and engagement metrics.</BulletPoint>
          <BulletPoint>Managed end-to-end influencer partnerships including outreach, negotiation, campaign briefing, and performance tracking.</BulletPoint>
        </View>

        <View style={{ marginBottom: 8 }}>
          <View style={styles.row}>
            <Text style={styles.itemTitle}>Project Manager</Text>
            <Text style={styles.itemDate}>Sept 2025 – Jan 2026</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.itemSubtitle}>FynTune Solutions (On-Site)</Text>
            <Text style={styles.itemSubtitle}>Turbhe, Navi Mumbai, IND</Text>
          </View>
          <BulletPoint>Played a key role in the development of an AI-powered chatbot for the company's internal employee portal, streamlining support operations and enhancing user engagement.</BulletPoint>
          <BulletPoint>Manage SaaS implementation projects for enterprise clients like TATA, Tata AIG, Howden, and ACE, steering end-to-end delivery from project scoping and resource planning to successful execution and go-live.</BulletPoint>
          <BulletPoint>Drove 15% reduction in project delivery timelines by optimizing internal workflows and improving cross-team coordination.</BulletPoint>
        </View>

        <View style={{ marginBottom: 8 }}>
          <View style={styles.row}>
            <Text style={styles.itemTitle}>Associate Product Manager</Text>
            <Text style={styles.itemDate}>June 2024 - August 2025</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.itemSubtitle}>Silaaiwale (Hybrid)</Text>
            <Text style={styles.itemSubtitle}>Mumbai, IND</Text>
          </View>
          <BulletPoint>Planned and executed key platform features such as online booking, order tracking, and measurement management to improve operational efficiency and user satisfaction. Defined product requirements, created user stories, and prioritized features based on impact and feasibility.</BulletPoint>
          <BulletPoint>Led comprehensive user research by conducting interviews, surveys, & feedback sessions with both tailors and customers, and translated qualitative insights into actionable improvements by identifying key pain points.</BulletPoint>
          <BulletPoint>Collaborated closely with design and engineering teams to ensure timely feature delivery and alignment with the overall product vision, helping achieve a 90% on-time release rate.</BulletPoint>
        </View>
      </View>
    </Page>

    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PROJECTS</Text>
        
        <View style={{ marginBottom: 8 }}>
          <Text style={styles.itemTitle}>TripGenie :AI Travel Planner Bot</Text>
          <BulletPoint>Developed an AI-powered travel planning platform that generates personalized itineraries, hotel suggestions, and visa guidance using Gemini 2.5 and Google Maps integration.</BulletPoint>
          <BulletPoint>Implemented dynamic budget-based recommendations with real-time flight and hotel APIs, providing detailed day-by-day plans and estimated costs.</BulletPoint>
          <BulletPoint>Designed and deployed a responsive, Vercel-ready web app with Tailwind UI and chat-based itinerary generation for seamless trip customization. (Live Link)</BulletPoint>
        </View>

        <View style={{ marginBottom: 8 }}>
          <Text style={styles.itemTitle}>Netflix 2.0 – AI-Powered Discovery Engine</Text>
          <BulletPoint>Developed an AI-driven content discovery engine using Google Gemini 2.5 Flash, enabling semantic search, mood-based recommendations, and real-time sentiment analysis for movie and series suggestions.</BulletPoint>
          <BulletPoint>Built an interactive analytics dashboard with Recharts and React (TypeScript) to visualize genre distribution, ratings, and release trends, enhancing data-driven content insights.</BulletPoint>
          <BulletPoint>Designed and deployed a responsive web application on Vercel, featuring Tailwind CSS UI, YouTube trailer previews, and a conversational CinemAI Chatbot for personalized user engagement. (Live Link)</BulletPoint>
        </View>

        <View style={{ marginBottom: 8 }}>
          <Text style={styles.itemTitle}>LexAI – AI-Powered Legal Assistant</Text>
          <BulletPoint>Developed an AI-driven legal assistant for Indian law research and document interpretation using Google Gemini 2.5 Flash.</BulletPoint>
          <BulletPoint>Implemented multi-mode workflows for legal Q&A, document summarization, and multilingual translation with a responsive dark-mode UI.</BulletPoint>
          <BulletPoint>Deployed on Vercel with secure API integration, enabling instant contextual answers, key clause extraction, and regional language support for IPC and CrPC queries. (Live Link)</BulletPoint>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXTRA-CURRICULAR ACTIVITIES</Text>
        <BulletPoint><Text style={styles.bold}>National Service Scheme (NSS) Volunteer</Text> – Participated in community development activities such as blood donation drives, cleanliness campaigns, tree plantation, and health awareness programs. Demonstrated leadership, teamwork, and a strong commitment to social responsibility through active engagement in multiple outreach initiatives.</BulletPoint>
        <BulletPoint><Text style={styles.bold}>Public Speaker</Text> – Inter-college Debate & Elocution Represented college in multiple debate competitions and won 1st place at Debate 2023 for "AI Ethics in the Modern World".</BulletPoint>
        <BulletPoint><Text style={styles.bold}>Sports</Text> – National Level Softball Player, Inter-College Football, Volleyball & Chess Runner Up Represented department in annual sports tournaments. Promoted teamwork, strategy, and discipline through regular training and match participation.</BulletPoint>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>LEADERSHIP</Text>
        <BulletPoint><Text style={styles.bold}>Mentor : Junior Students (AI & DS)</Text> Guided 1st and 2nd year students with academic planning, project ideas, and career advice. Helped 10+ juniors build their portfolios and apply for internships.</BulletPoint>
        <BulletPoint><Text style={styles.bold}>Sports Leadership – Softball Captain :</Text> As the Softball Team Captain, I led the team through intercollegiate competitions by fostering a strong sense of teamwork, motivation, and strategic play. I coordinated training sessions, encouraged collaboration, and played a key role in enhancing team cohesion and overall performance.</BulletPoint>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>CERTIFICATION</Text>
        <BulletPoint>Diploma In Product Management - Alison Ireland (Online)</BulletPoint>
        <BulletPoint>Product Management Full Course - Pendo</BulletPoint>
        <BulletPoint>Business Analytics - Great Learning</BulletPoint>
        <BulletPoint>Corporate Analyst Development Program - JPMorgan Chase & Co</BulletPoint>
      </View>
    </Page>
  </Document>
);
