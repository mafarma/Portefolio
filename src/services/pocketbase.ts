import PocketBase from 'pocketbase';

const pbUrl = import.meta.env.VITE_POCKETBASE_URL;
export const pb = new PocketBase(pbUrl);

// Flag pour vérifier si PB est configuré (évite les erreurs au chargement si l'URL est vide)
export const isPocketBaseConfigured = !!pbUrl && pbUrl !== 'https://pb.razakgansore.tech';

/**
 * Fonction helper pour enregistrer un log d'interaction (simulé ou réel)
 */
export const trackInteraction = async (type: string, details: any) => {
  if (!isPocketBaseConfigured) {
    console.log(`[SIMULATED PB LOG] Interaction: ${type}`, details);
    return;
  }

  try {
    await pb.collection('interactions').create({
      type,
      details,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('PocketBase Track Error:', err);
  }
};
