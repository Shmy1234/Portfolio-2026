'use client';
import {useState} from 'react';
import {ArrowUpRight,Copy,Github,Linkedin,Mail,Download} from 'lucide-react';
import {profile} from '@/data/portfolio';
export function ContactSection() {
 const [copyStatus,setCopyStatus]=useState('');
 async function copyEmail() {
  setCopyStatus('');
  try {
   if(!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
   await navigator.clipboard.writeText(profile.email);
   setCopyStatus("Email address copied.");
  } catch {setCopyStatus("Copy is unavailable. Select the email address below, or use the email link.");}
 }
 return <section id="contact" aria-labelledby="contact-heading" tabIndex={-1} className="studio-section contact-section">
  <div className="studio-container correspondence">
   <div className="contact-title"><span className="atelier-kicker">05 / KEEP IN TOUCH</span><h2 id="contact-heading">Good things start<br/><em>with a conversation.</em></h2><p>{profile.availability}</p></div>
   <div className="contact-letter"><span className="letter-seal" aria-hidden="true">SR</span><p className="letter-heading">To the next idea,</p>
    <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
    <div className="contact-actions"><a href={`mailto:${profile.email}`} className="atelier-button atelier-button-primary"><Mail size={16} aria-hidden="true"/>Email Sahil<ArrowUpRight size={16} aria-hidden="true"/></a><button type="button" onClick={copyEmail} className="atelier-button"><Copy size={16} aria-hidden="true"/>Copy email</button></div>
    <div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true"/>LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true"/>GitHub</a><a href={profile.resume} download><Download size={16} aria-hidden="true"/>SWE résumé</a><a href="/resume/Sahil-Regonda-AI.pdf" download><Download size={16} aria-hidden="true"/>AI résumé</a></div>
    <p className="contact-disclaimer">The email link opens your mail app. No message is sent by this website.</p>
    <p className="copy-status" role="status" aria-live="polite" aria-atomic="true">{copyStatus}</p>
   </div>
  </div>
  <footer className="studio-container studio-footer"><a href="#intro">SR. <span>{profile.name}</span></a><span>Built with curiosity. Refined with care. / 2026</span><a href={profile.github} target="_blank" rel="noopener noreferrer">Open the sketchbook <ArrowUpRight size={14} aria-hidden="true"/></a></footer>
 </section>;
}
