-- BâtiDevis — schéma SQL complet (PostgreSQL / Supabase)
--
-- Remplace ce fichier par ton export complet, par exemple :
--   PowerShell : Copy-Item -LiteralPath "C:\chemin\vers\ton\sql.txt" -Destination ".\docs\schema.sql"
--   (équivalent Unix : cp /chemin/vers/ton/sql.txt docs/schema.sql)
--
-- Ou après liaison du projet : npx supabase link puis
--   npx supabase db dump --linked --schema public
-- (rediriger la sortie vers ce fichier si besoin.)
--
-- ---------------------------------------------------------------------------
-- Coller le SQL ci-dessous :
-- ---------------------------------------------------------------------------

-- ============================================================
-- BâtiDevis — Schéma Supabase complet (V1 + V2 + extensions)
-- ============================================================

-- ── EXTENSIONS ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- TABLES PRINCIPALES
-- ============================================================

CREATE TABLE entreprises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT NOT NULL,
  adresse TEXT,
  siret TEXT,
  tva_numero TEXT,
  tva_taux NUMERIC DEFAULT 20,
  logo_url TEXT,
  email_contact TEXT,
  telephone TEXT,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE utilisateurs (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  nom TEXT,
  prenom TEXT,
  email TEXT,
  telephone TEXT,
  role TEXT CHECK (role IN (
    'super_admin', 'chef_entreprise', 'responsable', 'employé'
  )) DEFAULT 'employé',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE employes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id UUID REFERENCES utilisateurs(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  poste TEXT,
  competences TEXT[],
  date_entree DATE,
  actif BOOLEAN DEFAULT true,
  scope_responsable TEXT CHECK (
    scope_responsable IN ('général', 'chantier')
  ) DEFAULT 'général',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE responsable_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employe_id UUID REFERENCES employes(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  peut_creer_devis BOOLEAN DEFAULT false,
  peut_creer_chantiers BOOLEAN DEFAULT false,
  peut_valider_conges BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(employe_id)
);

CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entreprise_id UUID REFERENCES entreprises(id),
  nom TEXT NOT NULL,
  adresse TEXT,
  email TEXT,
  telephone TEXT,
  siret TEXT,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE chantiers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entreprise_id UUID REFERENCES entreprises(id),
  client_id UUID REFERENCES clients(id),
  created_by UUID REFERENCES utilisateurs(id),
  nom TEXT NOT NULL,
  adresse TEXT,
  date_debut DATE,
  date_fin_prevue DATE,
  statut TEXT CHECK (statut IN (
    'planifié', 'en_cours', 'en_pause', 'terminé', 'annulé'
  )) DEFAULT 'planifié',
  budget_estime NUMERIC,
  notes TEXT,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE chantier_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chantier_id UUID REFERENCES chantiers(id) ON DELETE CASCADE,
  nom TEXT NOT NULL,
  role TEXT,
  telephone TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE chantier_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chantier_id UUID REFERENCES chantiers(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  uploaded_by UUID REFERENCES utilisateurs(id),
  nom TEXT NOT NULL,
  type_document TEXT CHECK (type_document IN (
    'photo', 'plan', 'contrat', 'rapport', 'autre'
  )),
  categorie_metier TEXT,
  file_url TEXT NOT NULL,
  mime_type TEXT,
  taille_octets BIGINT,
  prise_le TIMESTAMPTZ,
  latitude NUMERIC,
  longitude NUMERIC,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE chantier_objectifs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chantier_id UUID REFERENCES chantiers(id) ON DELETE CASCADE,
  employe_id UUID REFERENCES employes(id),
  date_jour DATE NOT NULL,
  titre TEXT NOT NULL,
  description TEXT,
  statut TEXT CHECK (statut IN (
    'à_faire', 'en_cours', 'fait', 'non_fait'
  )) DEFAULT 'à_faire',
  created_by UUID REFERENCES utilisateurs(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE devis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entreprise_id UUID REFERENCES entreprises(id),
  client_id UUID REFERENCES clients(id),
  chantier_id UUID REFERENCES chantiers(id),
  numero TEXT NOT NULL,
  version_actuelle INTEGER DEFAULT 1,
  statut TEXT CHECK (statut IN (
    'brouillon', 'envoyé', 'accepté', 'refusé', 'expiré'
  )) DEFAULT 'brouillon',
  date_emission DATE DEFAULT CURRENT_DATE,
  date_validite DATE,
  objet TEXT,
  notes TEXT,
  audio_url TEXT,
  transcription_brute TEXT,
  montant_ht NUMERIC DEFAULT 0,
  montant_tva NUMERIC DEFAULT 0,
  montant_ttc NUMERIC DEFAULT 0,
  pdf_url TEXT,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE devis_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  devis_id UUID REFERENCES devis(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  motif TEXT NOT NULL CHECK (char_length(motif) >= 10),
  snapshot JSONB NOT NULL,
  created_by UUID REFERENCES utilisateurs(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE devis_lignes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  devis_id UUID REFERENCES devis(id) ON DELETE CASCADE,
  ordre INTEGER DEFAULT 0,
  description TEXT NOT NULL,
  unite TEXT DEFAULT 'forfait',
  quantite NUMERIC DEFAULT 1,
  prix_unitaire_ht NUMERIC NOT NULL,
  tva_taux NUMERIC DEFAULT 20,
  montant_ht NUMERIC GENERATED ALWAYS AS (quantite * prix_unitaire_ht) STORED
);

CREATE TABLE factures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entreprise_id UUID REFERENCES entreprises(id),
  devis_id UUID REFERENCES devis(id),
  client_id UUID REFERENCES clients(id),
  numero TEXT NOT NULL,
  statut TEXT CHECK (statut IN (
    'émise', 'envoyée', 'payée', 'en_retard', 'annulée'
  )) DEFAULT 'émise',
  date_emission DATE DEFAULT CURRENT_DATE,
  date_echeance DATE,
  montant_ht NUMERIC,
  montant_tva NUMERIC,
  montant_ttc NUMERIC,
  pdf_url TEXT,
  archived_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE plannings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entreprise_id UUID REFERENCES entreprises(id),
  created_by UUID REFERENCES utilisateurs(id),
  semaine_debut DATE NOT NULL,
  titre TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE planning_affectations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  planning_id UUID REFERENCES plannings(id) ON DELETE CASCADE,
  employe_id UUID REFERENCES employes(id),
  chantier_id UUID REFERENCES chantiers(id),
  remplace_employe_id UUID REFERENCES employes(id),
  date_jour DATE NOT NULL,
  heure_debut TIME,
  heure_fin TIME,
  taches TEXT,
  statut TEXT CHECK (statut IN (
    'planifié', 'confirmé', 'absent', 'remplacé'
  )) DEFAULT 'planifié',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE rapports_journaliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chantier_id UUID REFERENCES chantiers(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  date_jour DATE NOT NULL,
  avancement_pct INTEGER CHECK (avancement_pct BETWEEN 0 AND 100),
  incidents TEXT,
  materiaux_utilises TEXT,
  notes_responsable TEXT,
  notes_employe TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(chantier_id, date_jour)
);

CREATE TABLE rapport_taches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rapport_id UUID REFERENCES rapports_journaliers(id) ON DELETE CASCADE,
  objectif_id UUID REFERENCES chantier_objectifs(id),
  employe_id UUID REFERENCES employes(id),
  description TEXT NOT NULL,
  complete BOOLEAN DEFAULT false,
  commentaire TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE rapport_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rapport_id UUID REFERENCES rapports_journaliers(id) ON DELETE CASCADE,
  chantier_id UUID REFERENCES chantiers(id),
  uploaded_by UUID REFERENCES utilisateurs(id),
  file_url TEXT NOT NULL,
  prise_le TIMESTAMPTZ DEFAULT now(),
  latitude NUMERIC,
  longitude NUMERIC,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employe_id UUID REFERENCES employes(id),
  entreprise_id UUID REFERENCES entreprises(id),
  valide_par UUID REFERENCES utilisateurs(id),
  type TEXT CHECK (type IN (
    'cp', 'rtt', 'maladie', 'sans_solde'
  )) NOT NULL,
  date_debut DATE NOT NULL,
  date_fin DATE NOT NULL,
  nb_jours NUMERIC,
  motif TEXT,
  statut TEXT CHECK (statut IN (
    'en_attente', 'validé', 'refusé'
  )) DEFAULT 'en_attente',
  valide_le TIMESTAMPTZ,
  commentaire_refus TEXT,
  annule_le TIMESTAMPTZ,
  annule_par UUID REFERENCES utilisateurs(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE conges_soldes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employe_id UUID REFERENCES employes(id) ON DELETE CASCADE,
  entreprise_id UUID REFERENCES entreprises(id),
  annee INTEGER NOT NULL,
  solde_cp NUMERIC DEFAULT 0,
  solde_rtt NUMERIC DEFAULT 0,
  solde_cp_initial NUMERIC DEFAULT 0,
  solde_rtt_initial NUMERIC DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(employe_id, annee)
);

-- ============================================================
-- FONCTIONS HELPERS
-- ============================================================

CREATE OR REPLACE FUNCTION get_entreprise_id()
RETURNS UUID AS $$
  SELECT entreprise_id FROM utilisateurs WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION get_role()
RETURNS TEXT AS $$
  SELECT role FROM utilisateurs WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION get_employe_id()
RETURNS UUID AS $$
  SELECT id FROM employes WHERE utilisateur_id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================================
-- RLS
-- ============================================================

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE chantiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE chantier_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE chantier_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE chantier_objectifs ENABLE ROW LEVEL SECURITY;
ALTER TABLE devis ENABLE ROW LEVEL SECURITY;
ALTER TABLE devis_lignes ENABLE ROW LEVEL SECURITY;
ALTER TABLE devis_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE factures ENABLE ROW LEVEL SECURITY;
ALTER TABLE plannings ENABLE ROW LEVEL SECURITY;
ALTER TABLE planning_affectations ENABLE ROW LEVEL SECURITY;
ALTER TABLE rapports_journaliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE rapport_taches ENABLE ROW LEVEL SECURITY;
ALTER TABLE rapport_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE conges ENABLE ROW LEVEL SECURITY;
ALTER TABLE conges_soldes ENABLE ROW LEVEL SECURITY;
ALTER TABLE responsable_permissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "isolation" ON clients
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON chantiers
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON chantier_contacts
  USING (chantier_id IN (
    SELECT id FROM chantiers WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON chantier_documents
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON chantier_objectifs
  USING (chantier_id IN (
    SELECT id FROM chantiers WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON devis
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON devis_lignes
  USING (devis_id IN (
    SELECT id FROM devis WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON devis_versions
  USING (devis_id IN (
    SELECT id FROM devis WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON factures
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON plannings
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON rapports_journaliers
  USING (entreprise_id = get_entreprise_id());
CREATE POLICY "isolation" ON rapport_taches
  USING (rapport_id IN (
    SELECT id FROM rapports_journaliers WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON rapport_photos
  USING (chantier_id IN (
    SELECT id FROM chantiers WHERE entreprise_id = get_entreprise_id()
  ));
CREATE POLICY "isolation" ON responsable_permissions
  USING (entreprise_id = get_entreprise_id());

CREATE POLICY "acces_planning" ON planning_affectations
  USING (
    get_role() IN ('super_admin', 'chef_entreprise', 'responsable')
    OR employe_id = get_employe_id()
  );

CREATE POLICY "acces_conges" ON conges
  USING (
    get_role() IN ('super_admin', 'chef_entreprise', 'responsable')
    OR employe_id = get_employe_id()
  );

CREATE POLICY "acces_soldes" ON conges_soldes
  USING (
    get_role() IN ('super_admin', 'chef_entreprise', 'responsable')
    OR employe_id = get_employe_id()
  );

-- ============================================================
-- FONCTION RECHERCHE REMPLAÇANT
-- ============================================================

CREATE OR REPLACE FUNCTION trouver_remplacants(
  p_entreprise_id UUID,
  p_date DATE,
  p_competence TEXT DEFAULT NULL
)
RETURNS TABLE (
  employe_id UUID,
  nom TEXT,
  prenom TEXT,
  telephone TEXT,
  poste TEXT,
  competences TEXT[]
) AS $$
  SELECT e.id, u.nom, u.prenom, u.telephone, e.poste, e.competences
  FROM employes e
  JOIN utilisateurs u ON u.id = e.utilisateur_id
  WHERE e.entreprise_id = p_entreprise_id
    AND e.actif = true
    AND (p_competence IS NULL OR p_competence = ANY(e.competences))
    AND e.id NOT IN (
      SELECT employe_id FROM planning_affectations
      WHERE date_jour = p_date AND statut != 'absent'
    )
    AND e.id NOT IN (
      SELECT employe_id FROM conges
      WHERE statut = 'validé'
      AND p_date BETWEEN date_debut AND date_fin
    )
  ORDER BY u.nom;
$$ LANGUAGE sql SECURITY DEFINER STABLE;
```

### 2.4 — Créer les buckets Storage
Dans Supabase → Storage → New bucket, crée ces 5 buckets (tous privés) :
```
logos
audio
pdfs
chantier-documents
rapport-photos