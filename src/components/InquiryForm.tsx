import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle, Shield, MessageCircle, Mail } from 'lucide-react';
import { artistRoster, BRAND } from '../data';

interface InquiryFormProps {
  isOpen: boolean;
  type: 'contact' | 'join';
  onClose: () => void;
}

export default function InquiryForm({ isOpen, type, onClose }: InquiryFormProps) {
  const [formState, setFormState] = useState<'editing' | 'success'>('editing');
  const [lastMessage, setLastMessage] = useState('');

  // Form Fields - Contact
  const [contactName, setContactName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Booking');
  const [selectedArtist, setSelectedArtist] = useState('all');
  const [proposal, setProposal] = useState('');

  // Form Fields - Join Roster
  const [artistName, setArtistName] = useState('');
  const [domain, setDomain] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [aboutArt, setAboutArt] = useState('');

  const handleReset = () => {
    setFormState('editing');
    setContactName('');
    setBrandName('');
    setEmail('');
    setInquiryType('Booking');
    setSelectedArtist('all');
    setProposal('');

    setArtistName('');
    setDomain('');
    setPortfolioLink('');
    setAboutArt('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let message = '';
    if (type === 'contact') {
      const artistLabel = selectedArtist === 'all'
        ? 'Alliance générale'
        : artistRoster.find((a) => a.id === selectedArtist)?.name || selectedArtist;
      message = `Bonjour Nova Dimension,\n\nJe suis ${contactName}${brandName ? ` (${brandName})` : ''}.\nType de demande : ${inquiryType}\nArtiste concerné : ${artistLabel}\nEmail : ${email}\n\n${proposal}`;
    } else {
      message = `Bonjour Nova Dimension,\n\nJe souhaite rejoindre le roster en tant que ${artistName}.\nDomaine : ${domain}\nPortfolio : ${portfolioLink}\nEmail : ${email}\n\n${aboutArt}`;
    }

    setLastMessage(message);

    const whatsappUrl = `${BRAND.contact.whatsappCallLink}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setFormState('success');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end" id="drawer-overlay-wrapper">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
          id="drawer-backdrop"
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 220 }}
          className="relative w-full max-w-xl bg-black border-l border-white/10 h-full overflow-y-auto p-6 md:p-10 flex flex-col justify-between shadow-2xl z-10 rounded-none"
          id="drawer-container"
          data-lenis-prevent
        >
          <div className="flex items-center justify-between pb-6 border-b border-white/10" id="drawer-header">
            <div>
              <p className="font-mono-tech text-[10px] text-zinc-400 uppercase tracking-widest">
                {type === 'contact' ? '01 / CANAL DE SOUMISSION' : "01 / ADMISSION AU ROSTER"}
              </p>
              <h2 className="text-xl md:text-2xl uppercase text-white tracking-tight mt-1 font-sans font-black">
                {type === 'contact' ? 'Initier un Brief' : 'Soumettre un Portfolio'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-none bg-black border border-white/15 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
              id="drawer-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-grow py-8" id="drawer-body">

            {formState === 'editing' && (
              <form onSubmit={handleSubmit} className="space-y-6" id="drawer-form-editing">

                {type === 'contact' && (
                  <div className="space-y-5" id="contact-fields-group">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Votre Identité *</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Marque / Projet</label>
                      <input
                        type="text"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Nom de votre marque ou projet"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">E-mail de Contact *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="vous@exemple.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Type de demande</label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                      >
                        <option value="Booking" className="bg-black text-white">Réservation d'une Nova Face</option>
                        <option value="Campaign" className="bg-black text-white">Collaboration de marque</option>
                        <option value="Press" className="bg-black text-white">Presse & médias</option>
                        <option value="General" className="bg-black text-white">Autre demande</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Nova Face concernée</label>
                      <select
                        value={selectedArtist}
                        onChange={(e) => setSelectedArtist(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                      >
                        <option value="all" className="bg-black text-white">Aucune en particulier</option>
                        {artistRoster.map((artist) => (
                          <option key={artist.id} value={artist.id} className="bg-black text-white">{artist.name.toUpperCase()}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Détails de votre demande *</label>
                      <textarea
                        required
                        value={proposal}
                        onChange={(e) => setProposal(e.target.value)}
                        rows={4}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none p-4 text-xs text-white focus:outline-none focus:border-white transition-colors resize-none"
                        placeholder="Précisez le contexte, les délais et vos attentes..."
                      />
                    </div>
                  </div>
                )}

                {type === 'join' && (
                  <div className="space-y-5" id="join-fields-group">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Nom / Nom d'artiste *</label>
                      <input
                        type="text"
                        required
                        value={artistName}
                        onChange={(e) => setArtistName(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Domaine artistique *</label>
                      <input
                        type="text"
                        required
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Ex : mannequinat, chant, danse..."
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Portfolio / Réseaux</label>
                      <input
                        type="text"
                        value={portfolioLink}
                        onChange={(e) => setPortfolioLink(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Lien Instagram, TikTok, book photo..."
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">E-mail de Contact *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="vous@exemple.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono-tech uppercase tracking-widest text-zinc-500">Parlez-nous de vous *</label>
                      <textarea
                        required
                        value={aboutArt}
                        onChange={(e) => setAboutArt(e.target.value)}
                        rows={3}
                        className="w-full bg-zinc-950 border border-white/10 rounded-none p-4 text-xs text-white focus:outline-none focus:border-white transition-colors resize-none"
                        placeholder="Qu'est-ce qui anime votre vision artistique ? Pourquoi rejoindre Nova Dimension ?"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-white text-black font-mono-tech text-xs uppercase tracking-widest py-4 rounded-none flex items-center justify-center space-x-2.5 cursor-pointer hover:bg-zinc-200 transition-colors border border-white"
                  id="btn-submit-drawer"
                >
                  <span>Envoyer via WhatsApp</span>
                  <Send className="w-4 h-4 text-black" />
                </button>
              </form>
            )}

            {formState === 'success' && (
              <div className="h-full flex flex-col justify-center items-center py-12 space-y-6 text-center" id="drawer-form-success">
                <div className="w-20 h-20 rounded-none bg-white/[0.02] border border-white/20 flex items-center justify-center text-white" id="success-checkmark">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="space-y-3 max-w-sm">
                  <h3 className="text-xl uppercase text-white tracking-tight font-sans font-black">
                    WhatsApp ouvert
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Une fenêtre WhatsApp s'est ouverte avec votre message pré-rempli. Il ne reste qu'à l'envoyer à Nova Dimension. Si rien ne s'est ouvert, utilisez les liens ci-dessous.
                  </p>
                </div>

                <div className="w-full max-w-xs space-y-3">
                  <a
                    href={`${BRAND.contact.whatsappCallLink}?text=${encodeURIComponent(lastMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-white text-black font-mono-tech text-xs uppercase tracking-widest py-3.5 hover:bg-zinc-200 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Ouvrir WhatsApp
                  </a>
                  <a
                    href={`mailto:${BRAND.contact.email}?subject=${encodeURIComponent('Contact Nova Dimension')}&body=${encodeURIComponent(lastMessage)}`}
                    className="w-full flex items-center justify-center gap-2 bg-black border border-white/15 text-white font-mono-tech text-xs uppercase tracking-widest py-3.5 hover:bg-white hover:text-black transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Envoyer par e-mail
                  </a>
                </div>

                <div className="pt-4 w-full max-w-xs" id="success-done-btn-wrap">
                  <button
                    onClick={handleReset}
                    className="w-full bg-[#111111] hover:bg-white text-zinc-300 hover:text-black border border-white/10 hover:border-white font-mono-tech text-xs uppercase tracking-widest py-3.5 rounded-none transition-colors cursor-pointer"
                    id="btn-done-form"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              </div>
            )}

          </div>

          <div className="pt-6 border-t border-white/10 flex items-center space-x-3 text-[9px] text-zinc-500 font-mono-tech uppercase" id="drawer-footer">
            <Shield className="w-4 h-4 text-white" />
            <span>NOVA DIMENSION // {BRAND.contact.email}</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
