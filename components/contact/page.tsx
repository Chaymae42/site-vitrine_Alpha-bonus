"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin,  Linkedin, Instagram, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="overflow-hidden">
      {/* Main Contact Section with Orange Background */}
      <div className="min-h-screen flex items-center" style={{ backgroundColor: "#E9550C" }}>
        <div className="max-w-7xl mx-auto w-full px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Form */}
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance" style={{ color: "#4E6182" }}>
                Diagnostic Gratuit
              </h2>
              <p className="text-gray-600 mb-8">
                Que vous ayez une question sur les primes étatiques, besoin d&apos;un accompagnement complet pour votre implantation ou souhaitiez optimiser votre organisation interne, nos experts sont à votre écoute.
                Contactez-nous dès aujourd&apos;hui pour un diagnostic personnalisé.

              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "#4E6182" }}>
                    Merci !
                  </h3>
                  <p className="text-gray-600">Nous vous contacterons prochainement pour discuter de votre projet.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                        Prénom *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="Ex. John"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition"
                        // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Ex. Doe"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition"
                        // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="example@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition"
                        // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition"
                        // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                      Sujet *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Enter subject here..."
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition"
                      // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2" style={{ color: "#4E6182" }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      placeholder="Enter here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E9550C] transition resize-none"
                      // Supprimez la ligne style={{ focusRingColor: "#E9550C" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-3 rounded-full text-white font-semibold hover:shadow-lg transition duration-300"
                    style={{ backgroundColor: "#E9550C" }}
                  >
                    DEMANDER UN DIAGNOSTIC GRATUIT
                  </button>
                </form>
              )}
            </div>

            {/* Right Side - Contact Info Directly on Orange Background */}
            <div className="text-white">
              {/* Address Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <p className="text-lg flex items-center gap-3 hover:text-[#4E6182]">
                  <MapPin size={28} className="text-white" />
                  17, rue des orangers, RDC
                  Bureau N° 03<br />
                  Ain Sebaa, Casablanca
                </p>
                </h3>
              </div>

              {/* Contact Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <p className="text-lg flex items-center gap-3 hover:text-[#4E6182]">
                    <Phone size={20} className="text-white" />
                    +212 622 859 593
                  </p>
                </h3>
                </div>

              {/* Contact Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Mail size={20} className="text-white" />
                  <a href="mailto:contact@abonus.ma" className="hover:underline hover:text-[#4E6182] text-white">
                      contact@abonus.ma
                  </a>
                </h3>
              </div>

              {/* Horaires Section
              <div className="mb-12">
                <h3 className="text-2xl font-bold mb-4">Horaires d&apos;Ouverture</h3>
                <div className="ml-0 space-y-2 text-lg">
                  <p>Lundi - Vendredi: 9:00 - 18:00</p>
                  <p>Samedi - Dimanche: Sur rendez-vous</p>
                </div>
              </div>
              */}

              {/* Social Links */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Nous Suivre</h3>
                <div className="flex gap-4">
                  <a href="https://wa.me/212622859593" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-200 p-3 rounded-full transition "  style={{ color: "#4E6182" }}>
                    <MessageCircle size={20} />
                  </a>
                  <a href="#" className="bg-white hover:bg-gray-200 p-3 rounded-full transition" style={{ color: "#4E6182" }}>
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="bg-white hover:bg-gray-200 p-3 rounded-full transition" style={{ color: "#4E6182" }}>
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section - Reduced height and made rectangular */}
<div className="w-full" style={{ height: "300px" }}>
  {/* Nouveau conteneur avec padding pour l'espace blanc */}
  <div className="p-4 sm:p-6 md:p-8 lg:p-10 h-full"> {/* Ajout de padding responsive et h-full */}
    <iframe
      width="100%"
      height="100%"
      frameBorder="0"
      // REMPLACER CE SRC PAR CELUI OBTENU À L'ÉTAPE 1 POUR TON ADRESSE EXACTE
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3322.7347120607923!2d-7.589540!3d33.573110!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sAlphaBonus%20Casablanca!2sCasablanca%2C%20Morocco!5e0!3m2!1sfr!2s!4v1234567890"
      allowFullScreen={true}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      // Les classes w-full et h-full sur l'iframe sont très importantes ici
      className="w-full h-full"
    ></iframe>
  </div>
</div>
</section>
  )
}

export default Contact