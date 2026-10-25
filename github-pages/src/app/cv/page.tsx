import type { Metadata } from "next";
import { ProfileLayout } from "@/components/profile-layout";
import profile from "@/lib/profile.json";

export const metadata: Metadata = { title: "CV | Charles Kipchumba Rotich", description: "Research-focused CV of Charles Kipchumba Rotich: computational materials and condensed matter, DFT, molecular dynamics, oxide surfaces and current research at Cantabria." };

export default function CV() {
  return <ProfileLayout active="/cv"><h1>Curriculum vitae</h1>
    <h2>{profile.name}</h2><p className="profile-role">{profile.headline}</p>
    <p>{profile.summary}</p>
    <p><a className="profile-download" href="/Charles_Rotich_Academic_CV.pdf" download>Download my research CV (PDF)</a></p>
    <div className="profile-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={"mailto:" + profile.email}>Email</a></div>
    <h2>Education</h2>{profile.education.map(item => <div className="profile-record" key={item.title}><div className="profile-record-date">{item.date}</div><div><h3>{item.title}</h3><p className="profile-record-institution">{item.institution}</p><p>{item.details}</p></div></div>)}
    <h2>Selected research projects</h2>{profile.projects.map(project => <div className="profile-record" key={project.id}><div className="profile-record-date">{project.date}</div><div><h3>{project.title}</h3><p className="profile-status">{project.status}</p><ul>{project.bullets.map(text => <li key={text}>{text}</li>)}</ul><a href={"/projects/" + project.id}>Project figures, workflow and results</a></div></div>)}
    <h2>Current research exchange</h2><div className="profile-record"><div className="profile-record-date">{profile.exchange.date}</div><div><h3>{profile.exchange.title}</h3><p className="profile-record-institution">{profile.exchange.institution}</p><ul>{profile.exchange.bullets.map(text => <li key={text}>{text}</li>)}</ul><a href="/research#cantabria">Current research overview</a></div></div>
    <h2>Research and technical experience</h2>{profile.experience.map(item => <div className="profile-record" key={item.title}><div className="profile-record-date">{item.date}</div><div><h3>{item.title}</h3><p className="profile-record-institution">{item.institution}</p><ul>{item.bullets.map(text => <li key={text}>{text}</li>)}</ul></div></div>)}
    <h2>Methods and technical skills</h2><dl className="profile-description-list">{profile.skills.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl>
    <h2>Advanced schools and training</h2>{profile.training.map(item => <p key={item.title}><strong>{item.title}</strong><br />{item.detail}</p>)}
    <h2>Research interests</h2><p>{profile.interests}</p>
    <h2>Research and teaching resources</h2><ul>{profile.resources.map(item => <li key={item.href}><a href={item.href}>{item.title}</a></li>)}</ul>
    <p>Referees available on request. <a href="/contact">Contact me</a> for further information.</p>
  </ProfileLayout>;
}
