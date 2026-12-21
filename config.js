/* =====================================================================
   RÉGLAGES DE L'APPLI TÉLÉPHONE « Inventaire camions »
   Même inscription Microsoft que l'appli Recherche de fuite (voir INSTALLATION.md)
   ===================================================================== */
window.INV_CONFIG = {
  /* « ID d'application (client) » de l'inscription Microsoft Entra (celle de la Recherche de fuite) */
  clientId: "cfa180c1-8b95-4514-943b-19ab63beb42b",

  /* Locataire Microsoft 365 de MESSENT */
  tenant: "messent.fr",

  /* Site SharePoint */
  siteHost: "messent.sharepoint.com",
  sitePath: "/sites/MESSENT",

  /* Fichier préparé par l'appli centrale (PC) pour les téléphones (chemin dans « Documents partagés ») */
  referencePath: "RAVALEMENT/INFO OUVRIERS/INVENTAIRE/APPLICATION POUR INVENTAIRE/reference_telephone.json",

  /* Où les téléphones déposent les inventaires terminés (l'appli centrale les récupère) */
  depotPath: "RAVALEMENT/INFO OUVRIERS/INVENTAIRE/APPLICATION POUR INVENTAIRE/INVENTAIRES TELEPHONE",

  /* Où ranger les photos du permis : <année> - PERMIS DE CONDUIRE / <Prénom NOM> / */
  permisPath: "RAVALEMENT/INFO OUVRIERS/PERMIS DE CONDUIRE"
};
