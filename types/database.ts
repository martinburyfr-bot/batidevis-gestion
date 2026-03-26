export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      chantier_contacts: {
        Row: {
          chantier_id: string | null
          created_at: string | null
          email: string | null
          id: string
          nom: string
          role: string | null
          telephone: string | null
        }
        Insert: {
          chantier_id?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          nom: string
          role?: string | null
          telephone?: string | null
        }
        Update: {
          chantier_id?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          nom?: string
          role?: string | null
          telephone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chantier_contacts_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
        ]
      }
      chantier_documents: {
        Row: {
          categorie_metier: string | null
          chantier_id: string | null
          created_at: string | null
          entreprise_id: string | null
          file_url: string
          id: string
          latitude: number | null
          longitude: number | null
          mime_type: string | null
          nom: string
          prise_le: string | null
          taille_octets: number | null
          type_document: string | null
          uploaded_by: string | null
        }
        Insert: {
          categorie_metier?: string | null
          chantier_id?: string | null
          created_at?: string | null
          entreprise_id?: string | null
          file_url: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          mime_type?: string | null
          nom: string
          prise_le?: string | null
          taille_octets?: number | null
          type_document?: string | null
          uploaded_by?: string | null
        }
        Update: {
          categorie_metier?: string | null
          chantier_id?: string | null
          created_at?: string | null
          entreprise_id?: string | null
          file_url?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          mime_type?: string | null
          nom?: string
          prise_le?: string | null
          taille_octets?: number | null
          type_document?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chantier_documents_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantier_documents_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantier_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      chantier_objectifs: {
        Row: {
          chantier_id: string | null
          created_at: string | null
          created_by: string | null
          date_jour: string
          description: string | null
          employe_id: string | null
          id: string
          statut: string | null
          titre: string
        }
        Insert: {
          chantier_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_jour: string
          description?: string | null
          employe_id?: string | null
          id?: string
          statut?: string | null
          titre: string
        }
        Update: {
          chantier_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_jour?: string
          description?: string | null
          employe_id?: string | null
          id?: string
          statut?: string | null
          titre?: string
        }
        Relationships: [
          {
            foreignKeyName: "chantier_objectifs_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantier_objectifs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantier_objectifs_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      chantiers: {
        Row: {
          adresse: string | null
          archived_at: string | null
          budget_estime: number | null
          client_id: string | null
          created_at: string | null
          created_by: string | null
          date_debut: string | null
          date_fin_prevue: string | null
          entreprise_id: string | null
          id: string
          nom: string
          notes: string | null
          statut: string | null
          updated_at: string | null
        }
        Insert: {
          adresse?: string | null
          archived_at?: string | null
          budget_estime?: number | null
          client_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_debut?: string | null
          date_fin_prevue?: string | null
          entreprise_id?: string | null
          id?: string
          nom: string
          notes?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          adresse?: string | null
          archived_at?: string | null
          budget_estime?: number | null
          client_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_debut?: string | null
          date_fin_prevue?: string | null
          entreprise_id?: string | null
          id?: string
          nom?: string
          notes?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chantiers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantiers_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chantiers_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          adresse: string | null
          archived_at: string | null
          created_at: string | null
          email: string | null
          entreprise_id: string | null
          id: string
          nom: string
          siret: string | null
          telephone: string | null
        }
        Insert: {
          adresse?: string | null
          archived_at?: string | null
          created_at?: string | null
          email?: string | null
          entreprise_id?: string | null
          id?: string
          nom: string
          siret?: string | null
          telephone?: string | null
        }
        Update: {
          adresse?: string | null
          archived_at?: string | null
          created_at?: string | null
          email?: string | null
          entreprise_id?: string | null
          id?: string
          nom?: string
          siret?: string | null
          telephone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      conges: {
        Row: {
          annule_le: string | null
          annule_par: string | null
          commentaire_refus: string | null
          created_at: string | null
          date_debut: string
          date_fin: string
          employe_id: string | null
          entreprise_id: string | null
          id: string
          motif: string | null
          nb_jours: number | null
          statut: string | null
          type: string
          valide_le: string | null
          valide_par: string | null
        }
        Insert: {
          annule_le?: string | null
          annule_par?: string | null
          commentaire_refus?: string | null
          created_at?: string | null
          date_debut: string
          date_fin: string
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          motif?: string | null
          nb_jours?: number | null
          statut?: string | null
          type: string
          valide_le?: string | null
          valide_par?: string | null
        }
        Update: {
          annule_le?: string | null
          annule_par?: string | null
          commentaire_refus?: string | null
          created_at?: string | null
          date_debut?: string
          date_fin?: string
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          motif?: string | null
          nb_jours?: number | null
          statut?: string | null
          type?: string
          valide_le?: string | null
          valide_par?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conges_annule_par_fkey"
            columns: ["annule_par"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conges_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conges_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conges_valide_par_fkey"
            columns: ["valide_par"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      conges_soldes: {
        Row: {
          annee: number
          employe_id: string | null
          entreprise_id: string | null
          id: string
          solde_cp: number | null
          solde_cp_initial: number | null
          solde_rtt: number | null
          solde_rtt_initial: number | null
          updated_at: string | null
        }
        Insert: {
          annee: number
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          solde_cp?: number | null
          solde_cp_initial?: number | null
          solde_rtt?: number | null
          solde_rtt_initial?: number | null
          updated_at?: string | null
        }
        Update: {
          annee?: number
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          solde_cp?: number | null
          solde_cp_initial?: number | null
          solde_rtt?: number | null
          solde_rtt_initial?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conges_soldes_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conges_soldes_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      devis: {
        Row: {
          archived_at: string | null
          audio_url: string | null
          chantier_id: string | null
          client_id: string | null
          created_at: string | null
          date_emission: string | null
          date_validite: string | null
          entreprise_id: string | null
          id: string
          montant_ht: number | null
          montant_ttc: number | null
          montant_tva: number | null
          notes: string | null
          numero: string
          objet: string | null
          pdf_url: string | null
          statut: string | null
          transcription_brute: string | null
          updated_at: string | null
          version_actuelle: number | null
        }
        Insert: {
          archived_at?: string | null
          audio_url?: string | null
          chantier_id?: string | null
          client_id?: string | null
          created_at?: string | null
          date_emission?: string | null
          date_validite?: string | null
          entreprise_id?: string | null
          id?: string
          montant_ht?: number | null
          montant_ttc?: number | null
          montant_tva?: number | null
          notes?: string | null
          numero: string
          objet?: string | null
          pdf_url?: string | null
          statut?: string | null
          transcription_brute?: string | null
          updated_at?: string | null
          version_actuelle?: number | null
        }
        Update: {
          archived_at?: string | null
          audio_url?: string | null
          chantier_id?: string | null
          client_id?: string | null
          created_at?: string | null
          date_emission?: string | null
          date_validite?: string | null
          entreprise_id?: string | null
          id?: string
          montant_ht?: number | null
          montant_ttc?: number | null
          montant_tva?: number | null
          notes?: string | null
          numero?: string
          objet?: string | null
          pdf_url?: string | null
          statut?: string | null
          transcription_brute?: string | null
          updated_at?: string | null
          version_actuelle?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "devis_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devis_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devis_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      devis_lignes: {
        Row: {
          description: string
          devis_id: string | null
          id: string
          montant_ht: number | null
          ordre: number | null
          prix_unitaire_ht: number
          quantite: number | null
          tva_taux: number | null
          unite: string | null
        }
        Insert: {
          description: string
          devis_id?: string | null
          id?: string
          montant_ht?: number | null
          ordre?: number | null
          prix_unitaire_ht: number
          quantite?: number | null
          tva_taux?: number | null
          unite?: string | null
        }
        Update: {
          description?: string
          devis_id?: string | null
          id?: string
          montant_ht?: number | null
          ordre?: number | null
          prix_unitaire_ht?: number
          quantite?: number | null
          tva_taux?: number | null
          unite?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "devis_lignes_devis_id_fkey"
            columns: ["devis_id"]
            isOneToOne: false
            referencedRelation: "devis"
            referencedColumns: ["id"]
          },
        ]
      }
      devis_versions: {
        Row: {
          created_at: string | null
          created_by: string | null
          devis_id: string | null
          id: string
          motif: string
          snapshot: Json
          version: number
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          devis_id?: string | null
          id?: string
          motif: string
          snapshot: Json
          version: number
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          devis_id?: string | null
          id?: string
          motif?: string
          snapshot?: Json
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "devis_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devis_versions_devis_id_fkey"
            columns: ["devis_id"]
            isOneToOne: false
            referencedRelation: "devis"
            referencedColumns: ["id"]
          },
        ]
      }
      employes: {
        Row: {
          actif: boolean | null
          competences: string[] | null
          created_at: string | null
          date_entree: string | null
          entreprise_id: string | null
          id: string
          poste: string | null
          scope_responsable: string | null
          utilisateur_id: string | null
        }
        Insert: {
          actif?: boolean | null
          competences?: string[] | null
          created_at?: string | null
          date_entree?: string | null
          entreprise_id?: string | null
          id?: string
          poste?: string | null
          scope_responsable?: string | null
          utilisateur_id?: string | null
        }
        Update: {
          actif?: boolean | null
          competences?: string[] | null
          created_at?: string | null
          date_entree?: string | null
          entreprise_id?: string | null
          id?: string
          poste?: string | null
          scope_responsable?: string | null
          utilisateur_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employes_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employes_utilisateur_id_fkey"
            columns: ["utilisateur_id"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      entreprises: {
        Row: {
          adresse: string | null
          archived_at: string | null
          created_at: string | null
          email_contact: string | null
          id: string
          logo_url: string | null
          nom: string
          siret: string | null
          telephone: string | null
          tva_numero: string | null
          tva_taux: number | null
        }
        Insert: {
          adresse?: string | null
          archived_at?: string | null
          created_at?: string | null
          email_contact?: string | null
          id?: string
          logo_url?: string | null
          nom: string
          siret?: string | null
          telephone?: string | null
          tva_numero?: string | null
          tva_taux?: number | null
        }
        Update: {
          adresse?: string | null
          archived_at?: string | null
          created_at?: string | null
          email_contact?: string | null
          id?: string
          logo_url?: string | null
          nom?: string
          siret?: string | null
          telephone?: string | null
          tva_numero?: string | null
          tva_taux?: number | null
        }
        Relationships: []
      }
      factures: {
        Row: {
          archived_at: string | null
          client_id: string | null
          created_at: string | null
          date_echeance: string | null
          date_emission: string | null
          devis_id: string | null
          entreprise_id: string | null
          id: string
          montant_ht: number | null
          montant_ttc: number | null
          montant_tva: number | null
          numero: string
          pdf_url: string | null
          statut: string | null
        }
        Insert: {
          archived_at?: string | null
          client_id?: string | null
          created_at?: string | null
          date_echeance?: string | null
          date_emission?: string | null
          devis_id?: string | null
          entreprise_id?: string | null
          id?: string
          montant_ht?: number | null
          montant_ttc?: number | null
          montant_tva?: number | null
          numero: string
          pdf_url?: string | null
          statut?: string | null
        }
        Update: {
          archived_at?: string | null
          client_id?: string | null
          created_at?: string | null
          date_echeance?: string | null
          date_emission?: string | null
          devis_id?: string | null
          entreprise_id?: string | null
          id?: string
          montant_ht?: number | null
          montant_ttc?: number | null
          montant_tva?: number | null
          numero?: string
          pdf_url?: string | null
          statut?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "factures_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "factures_devis_id_fkey"
            columns: ["devis_id"]
            isOneToOne: false
            referencedRelation: "devis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "factures_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_affectations: {
        Row: {
          chantier_id: string | null
          created_at: string | null
          date_jour: string
          employe_id: string | null
          heure_debut: string | null
          heure_fin: string | null
          id: string
          planning_id: string | null
          remplace_employe_id: string | null
          statut: string | null
          taches: string | null
        }
        Insert: {
          chantier_id?: string | null
          created_at?: string | null
          date_jour: string
          employe_id?: string | null
          heure_debut?: string | null
          heure_fin?: string | null
          id?: string
          planning_id?: string | null
          remplace_employe_id?: string | null
          statut?: string | null
          taches?: string | null
        }
        Update: {
          chantier_id?: string | null
          created_at?: string | null
          date_jour?: string
          employe_id?: string | null
          heure_debut?: string | null
          heure_fin?: string | null
          id?: string
          planning_id?: string | null
          remplace_employe_id?: string | null
          statut?: string | null
          taches?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_affectations_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_affectations_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_affectations_planning_id_fkey"
            columns: ["planning_id"]
            isOneToOne: false
            referencedRelation: "plannings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_affectations_remplace_employe_id_fkey"
            columns: ["remplace_employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      plannings: {
        Row: {
          created_at: string | null
          created_by: string | null
          entreprise_id: string | null
          id: string
          semaine_debut: string
          titre: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          entreprise_id?: string | null
          id?: string
          semaine_debut: string
          titre?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          entreprise_id?: string | null
          id?: string
          semaine_debut?: string
          titre?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plannings_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plannings_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      rapport_photos: {
        Row: {
          chantier_id: string | null
          created_at: string | null
          file_url: string
          id: string
          latitude: number | null
          longitude: number | null
          prise_le: string | null
          rapport_id: string | null
          uploaded_by: string | null
        }
        Insert: {
          chantier_id?: string | null
          created_at?: string | null
          file_url: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          prise_le?: string | null
          rapport_id?: string | null
          uploaded_by?: string | null
        }
        Update: {
          chantier_id?: string | null
          created_at?: string | null
          file_url?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          prise_le?: string | null
          rapport_id?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rapport_photos_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rapport_photos_rapport_id_fkey"
            columns: ["rapport_id"]
            isOneToOne: false
            referencedRelation: "rapports_journaliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rapport_photos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "utilisateurs"
            referencedColumns: ["id"]
          },
        ]
      }
      rapport_taches: {
        Row: {
          commentaire: string | null
          complete: boolean | null
          created_at: string | null
          description: string
          employe_id: string | null
          id: string
          objectif_id: string | null
          rapport_id: string | null
        }
        Insert: {
          commentaire?: string | null
          complete?: boolean | null
          created_at?: string | null
          description: string
          employe_id?: string | null
          id?: string
          objectif_id?: string | null
          rapport_id?: string | null
        }
        Update: {
          commentaire?: string | null
          complete?: boolean | null
          created_at?: string | null
          description?: string
          employe_id?: string | null
          id?: string
          objectif_id?: string | null
          rapport_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rapport_taches_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rapport_taches_objectif_id_fkey"
            columns: ["objectif_id"]
            isOneToOne: false
            referencedRelation: "chantier_objectifs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rapport_taches_rapport_id_fkey"
            columns: ["rapport_id"]
            isOneToOne: false
            referencedRelation: "rapports_journaliers"
            referencedColumns: ["id"]
          },
        ]
      }
      rapports_journaliers: {
        Row: {
          avancement_pct: number | null
          chantier_id: string | null
          created_at: string | null
          date_jour: string
          entreprise_id: string | null
          id: string
          incidents: string | null
          materiaux_utilises: string | null
          notes_employe: string | null
          notes_responsable: string | null
          updated_at: string | null
        }
        Insert: {
          avancement_pct?: number | null
          chantier_id?: string | null
          created_at?: string | null
          date_jour: string
          entreprise_id?: string | null
          id?: string
          incidents?: string | null
          materiaux_utilises?: string | null
          notes_employe?: string | null
          notes_responsable?: string | null
          updated_at?: string | null
        }
        Update: {
          avancement_pct?: number | null
          chantier_id?: string | null
          created_at?: string | null
          date_jour?: string
          entreprise_id?: string | null
          id?: string
          incidents?: string | null
          materiaux_utilises?: string | null
          notes_employe?: string | null
          notes_responsable?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rapports_journaliers_chantier_id_fkey"
            columns: ["chantier_id"]
            isOneToOne: false
            referencedRelation: "chantiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rapports_journaliers_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      responsable_permissions: {
        Row: {
          employe_id: string | null
          entreprise_id: string | null
          id: string
          peut_creer_chantiers: boolean | null
          peut_creer_devis: boolean | null
          peut_valider_conges: boolean | null
          updated_at: string | null
        }
        Insert: {
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          peut_creer_chantiers?: boolean | null
          peut_creer_devis?: boolean | null
          peut_valider_conges?: boolean | null
          updated_at?: string | null
        }
        Update: {
          employe_id?: string | null
          entreprise_id?: string | null
          id?: string
          peut_creer_chantiers?: boolean | null
          peut_creer_devis?: boolean | null
          peut_valider_conges?: boolean | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "responsable_permissions_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: true
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "responsable_permissions_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
      utilisateurs: {
        Row: {
          created_at: string | null
          email: string | null
          entreprise_id: string | null
          id: string
          nom: string | null
          prenom: string | null
          role: string | null
          telephone: string | null
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          entreprise_id?: string | null
          id: string
          nom?: string | null
          prenom?: string | null
          role?: string | null
          telephone?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          entreprise_id?: string | null
          id?: string
          nom?: string | null
          prenom?: string | null
          role?: string | null
          telephone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "utilisateurs_entreprise_id_fkey"
            columns: ["entreprise_id"]
            isOneToOne: false
            referencedRelation: "entreprises"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_employe_id: { Args: never; Returns: string }
      get_entreprise_id: { Args: never; Returns: string }
      get_role: { Args: never; Returns: string }
      trouver_remplacants: {
        Args: { p_competence?: string; p_date: string; p_entreprise_id: string }
        Returns: {
          competences: string[]
          employe_id: string
          nom: string
          poste: string
          prenom: string
          telephone: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
