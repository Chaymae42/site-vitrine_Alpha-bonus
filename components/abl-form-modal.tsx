"use client";

import type React from "react";

import { useState } from "react";
import Modal from "./modal";

interface ABLFormModalProps {
  Open: boolean;
  onClose: () => void;
}

const ABLFormModal = ({ Open, onClose }: ABLFormModalProps) => {
  const [formData, setFormData] = useState({
    // Section 1 - Personal info
    fullName: "",
    email: "",
    phone: "",
    city: "",
    // Section 2 - Project
    projectName: "",
    projectStatus: "",
    sector: "",
    projectDescription: "",
    objectives: "",
    // Section 3 - Support needs
    supportNeeds: [] as string[],
    economicPole: "",
    // Section 4 - Motivation
    motivation: "",
    source: "",
    sourceOther: "",
    // Section 5 - Documents
    document: null as File | null,
    // Section 6 - Consent
    confirmInfo: false,
    acceptContact: false,
    acceptPrivacy: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (name === "supportNeeds") {
      const value = e.currentTarget.value;
      setFormData((prev) => ({
        ...prev,
        supportNeeds: checked
          ? [...prev.supportNeeds, value]
          : prev.supportNeeds.filter((item) => item !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      document: e.target.files?.[0] || null,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.projectName ||
      !formData.confirmInfo
    ) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        city: "",
        projectName: "",
        projectStatus: "",
        sector: "",
        projectDescription: "",
        objectives: "",
        supportNeeds: [],
        economicPole: "",
        motivation: "",
        source: "",
        sourceOther: "",
        document: null,
        confirmInfo: false,
        acceptContact: false,
        acceptPrivacy: false,
      });
      onClose();
    }, 3000);
  };

  return (
    <Modal isOpen={Open} onClose={onClose} title="Rejoindre ALPHABONUS LAB">
      Rejoignez ALPHABONUS LAB, l’incubateur et accélérateur d’entreprises
      innovantes. Que vous ayez une idée, un prototype ou déjà une entreprise,
      nous vous accompagnons dans le développement, l’accélération et la mise en
      réseau au sein de nos pôles économiques.
      {submitted ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">✓</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Merci pour votre inscription!
          </h3>
          <p className="text-gray-600">
            L&apos;équipe d&apos;ALPHABONUS LAB vous contactera prochainement
            pour un premier échange.
          </p>
          <p className="text-gray-600 mt-4 font-semibold text-orange-500">
            Ensemble, transformons vos idées en réussite
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1 - Personal Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Vos coordonnées
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nom et prénom *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ville / Pays
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2 - Project */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Votre projet ou entreprise
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nom du projet / entreprise *
                </label>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Statut du projet
                </label>
                <select
                  name="projectStatus"
                  value={formData.projectStatus}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Sélectionnez une option</option>
                  <option value="idea">Idée de projet</option>
                  <option value="prototype">Prototype / MVP</option>
                  <option value="launching">En phase de lancement</option>
                  <option value="registered">
                    Entreprise déjà enregistrée
                  </option>
                </select>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Secteur d&apos;activité
              </label>
              <input
                type="text"
                name="sector"
                value={formData.sector}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Ex: FinTech, SaaS, E-commerce..."
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Brève description du projet
              </label>
              <textarea
                name="projectDescription"
                value={formData.projectDescription}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Objectifs pour les 12 prochains mois
              </label>
              <textarea
                name="objectives"
                value={formData.objectives}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          {/* Section 3 - Support Needs */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Vos besoins
            </h3>
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              Quels types d&apos;accompagnement recherchez-vous?
            </label>
            <div className="space-y-3">
              {[
                {
                  value: "creation",
                  label: "Accompagnement à la création d'entreprise",
                },
                {
                  value: "acceleration",
                  label: "Accélération / levée de fonds",
                },
                { value: "domiciliation", label: "Domiciliation d'entreprise" },
                { value: "networking", label: "Mise en réseau / partenariats" },
                { value: "training", label: "Formations et mentorat" },
                {
                  value: "pole",
                  label: "Intégration à un pôle économique spécifique",
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name="supportNeeds"
                    value={option.value}
                    checked={formData.supportNeeds.includes(option.value)}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                  <span className="text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
            {formData.supportNeeds.includes("pole") && (
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Précisez le pôle économique
                </label>
                <input
                  type="text"
                  name="economicPole"
                  value={formData.economicPole}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            )}
          </div>

          {/* Section 4 - Motivation */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Pourquoi ALPHABONUS LAB?
            </h3>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pourquoi souhaitez-vous rejoindre?
              </label>
              <textarea
                name="motivation"
                value={formData.motivation}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Comment avez-vous connu ALPHABONUS LAB?
              </label>
              <div className="space-y-3">
                {[
                  { value: "social", label: "Réseaux sociaux" },
                  { value: "recommendation", label: "Recommandation" },
                  { value: "event", label: "Événement" },
                  { value: "website", label: "Site web" },
                  { value: "other", label: "Autre" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="source"
                      value={option.value}
                      checked={formData.source === option.value}
                      onChange={handleInputChange}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
              {formData.source === "other" && (
                <div className="mt-3">
                  <input
                    type="text"
                    name="sourceOther"
                    value={formData.sourceOther}
                    onChange={handleInputChange}
                    placeholder="Précisez..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 5 - Documents */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Ajoutez vos documents si disponibles
            </h3>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Souhaitez-vous partager un document de présentation, pitch deck ou
              business plan ?
            </label>
            <input
              type="file"
              name="document"
              onChange={handleFileChange}
              accept=".pdf,.ppt,.pptx,.doc,.docx"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              Formats autorisés: PDF, PPT, DOC (max 10 Mo)
            </p>
          </div>

          {/* Section 6 - Consent */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b-2 border-orange-500">
              Validation de votre candidature
            </h3>
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Engagement et consentement *
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="confirmInfo"
                  checked={formData.confirmInfo}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 mt-1 cursor-pointer"
                  required
                />
                <span className="text-gray-700">
                  Je confirme que les informations fournies sont exactes{" "}
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptContact"
                  checked={formData.acceptContact}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 mt-1 cursor-pointer"
                />
                <span className="text-gray-700">
                  J&apos;accepte d&apos;être contacté(e) par l&apos;équipe
                  d&apos;ALPHABONUS LAB
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptPrivacy"
                  checked={formData.acceptPrivacy}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 mt-1 cursor-pointer"
                />
                <span className="text-gray-700">
                  J&apos;accepte la politique de confidentialité
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "#E9550C" }}
          >
            Soumettre mon inscription
          </button>
        </form>
      )}
    </Modal>
  );
};

export default ABLFormModal;
